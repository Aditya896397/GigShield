import { deliveryZonesForCity, getExplicitZones } from "../data/deliveryZones";

const PHOTON = "https://photon.komoot.io/api/";
const OVERPASS = "https://overpass-api.de/api/interpreter";

function nominatimBase(): string {
  return import.meta.env.DEV ? "/api/nominatim" : "https://nominatim.openstreetmap.org";
}

type PhotonFeature = {
  geometry?: { coordinates?: [number, number] };
  properties?: {
    name?: string;
    type?: string;
    osm_value?: string;
    countrycode?: string;
  };
};

type NominatimResult = {
  name?: string;
  display_name?: string;
  addresstype?: string;
  type?: string;
  address?: Record<string, string>;
};

function normalizeName(s: string): string {
  return s.replace(/\s+/g, " ").trim();
}

/** Resolve city center (lon, lat) from Photon for India searches */
async function getCityCenterLonLat(city: string, state: string): Promise<{ lon: number; lat: number } | null> {
  const q = `${city} ${state} India`;
  const url = `${PHOTON}?q=${encodeURIComponent(q)}&limit=8&lang=en`;
  let res: Response;
  try {
    res = await fetch(url);
  } catch {
    return null;
  }
  if (!res.ok) return null;
  const data = (await res.json()) as { features?: PhotonFeature[] };
  const features = data.features ?? [];
  const cityLower = city.trim().toLowerCase();

  for (const f of features) {
    const coords = f.geometry?.coordinates;
    if (!coords) continue;
    const [lon, lat] = coords;
    const name = (f.properties?.name ?? "").toLowerCase();
    const t = (f.properties?.type ?? f.properties?.osm_value ?? "").toLowerCase();
    if (name === cityLower || t === "city" || t === "town" || t === "administrative") {
      return { lon, lat };
    }
  }

  const first = features[0];
  if (first?.geometry?.coordinates) {
    const [lon, lat] = first.geometry.coordinates;
    return { lon, lat };
  }
  return null;
}

/** Nominatim search — works in dev via Vite proxy; may be CORS-limited in prod */
async function nominatimNames(city: string, state: string): Promise<string[]> {
  const cityLower = city.trim().toLowerCase();
  const stateLower = state.trim().toLowerCase();
  const skip = new Set(["india", stateLower, cityLower, "andhra pradesh", "telangana", "karnataka", "tamil nadu"]);

  const url = `${nominatimBase()}/search?format=json&q=${encodeURIComponent(`${city}, ${state}, India`)}&limit=50&addressdetails=1&countrycodes=in`;
  try {
    const res = await fetch(url, { headers: { "Accept-Language": "en" } });
    if (!res.ok) return [];
    const rows = (await res.json()) as NominatimResult[];
    const out = new Set<string>();

    for (const r of rows) {
      const at = (r.addresstype ?? r.type ?? "").toLowerCase();
      if (
        ["suburb", "neighbourhood", "village", "hamlet", "quarter", "city_district", "district", "town"].includes(at) &&
        r.name
      ) {
        const n = normalizeName(r.name);
        if (n.toLowerCase() !== cityLower && n.length >= 2) out.add(n);
      }

      const addr = r.address;
      if (addr) {
        for (const key of ["suburb", "neighbourhood", "village", "hamlet", "quarter", "city_district", "town"]) {
          const v = addr[key];
          if (typeof v !== "string" || v.length < 2) continue;
          const nl = v.toLowerCase();
          if (nl === cityLower || skip.has(nl)) continue;
          out.add(normalizeName(v));
        }
      }
    }
    return [...out];
  } catch {
    return [];
  }
}

/** OSM places around a point */
async function overpassPlaceNames(lat: number, lon: number, radiusM: number): Promise<string[]> {
  const q = `
[out:json][timeout:25];
(
  node["place"="suburb"](around:${radiusM},${lat},${lon});
  node["place"="neighbourhood"](around:${radiusM},${lat},${lon});
  node["place"="quarter"](around:${radiusM},${lat},${lon});
  node["place"="locality"](around:${radiusM},${lat},${lon});
  node["place"="village"](around:${radiusM},${lat},${lon});
  node["place"="hamlet"](around:${radiusM},${lat},${lon});
  way["place"="suburb"](around:${radiusM},${lat},${lon});
  way["place"="neighbourhood"](around:${radiusM},${lat},${lon});
);
out tags;
`;
  try {
    const res = await fetch(OVERPASS, {
      method: "POST",
      body: `data=${encodeURIComponent(q)}`,
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { elements?: { tags?: Record<string, string> }[] };
    const out = new Set<string>();
    for (const el of data.elements ?? []) {
      const n = el.tags?.name;
      if (n && n.length >= 2) out.add(normalizeName(n));
    }
    return [...out];
  } catch {
    return [];
  }
}

/** Photon searches biased near center */
async function photonBiasedNames(lat: number, lon: number, city: string): Promise<string[]> {
  const terms = ["colony", "nagar", "layout", "pet", "palem"];
  const found = new Set<string>();
  const cityLower = city.trim().toLowerCase();

  for (const term of terms) {
    const url = `${PHOTON}?q=${encodeURIComponent(term)}&lat=${lat}&lon=${lon}&radius=30&limit=35&lang=en`;
    try {
      const res = await fetch(url);
      if (!res.ok) continue;
      const data = (await res.json()) as { features?: PhotonFeature[] };
      for (const f of data.features ?? []) {
        const name = f.properties?.name;
        if (!name || name.trim().length < 2) continue;
        if (name.toLowerCase() === cityLower) continue;
        found.add(normalizeName(name));
      }
    } catch {
      /* ignore */
    }
  }
  return [...found];
}

const MAX_TOTAL_ZONES = 80;
/** OSM returns hundreds of micro-localities; never sort+slice in a way that drops curated names */
const MAX_EXTRAS_NO_EXPLICIT = 56;

/**
 * Live + curated area suggestions. Curated lists (when present) are always shown first in full;
 * OSM/Photon/Nominatim extras are appended (sorted), never replacing or truncating curated pins.
 */
export async function fetchLiveDeliveryZones(city: string, state: string): Promise<string[]> {
  const explicit = getExplicitZones(city);
  const fallback = deliveryZonesForCity(city);

  if (!city?.trim() || !state?.trim()) return fallback;

  const cityLower = city.trim().toLowerCase();

  try {
    const center = await getCityCenterLonLat(city, state);
    const [nomNames, overNames, photonNames] = await Promise.all([
      nominatimNames(city, state),
      center ? overpassPlaceNames(center.lat, center.lon, 40_000) : Promise.resolve([] as string[]),
      center ? photonBiasedNames(center.lat, center.lon, city) : Promise.resolve([] as string[]),
    ]);

    const explicitList = explicit?.length ? [...explicit] : [];
    const explicitLower = new Set(explicitList.map((z) => z.toLowerCase()));

    const liveSet = new Set<string>();
    for (const n of [...nomNames, ...overNames, ...photonNames]) {
      if (n.toLowerCase() === cityLower) continue;
      if (explicitLower.has(n.toLowerCase())) continue;
      liveSet.add(n);
    }

    let extras = [...liveSet].filter((n) => n.length >= 2 && n.length <= 80);
    extras.sort((a, b) => a.localeCompare(b));

    if (explicitList.length > 0) {
      const room = Math.max(0, MAX_TOTAL_ZONES - explicitList.length);
      return [...explicitList, ...extras.slice(0, room)];
    }

    let list = extras;
    if (list.length < 4) {
      const combined = [...new Set([...list, ...fallback])];
      combined.sort((a, b) => a.localeCompare(b));
      list = combined;
    }
    if (list.length > MAX_EXTRAS_NO_EXPLICIT) list = list.slice(0, MAX_EXTRAS_NO_EXPLICIT);
    return list;
  } catch {
    return fallback;
  }
}
