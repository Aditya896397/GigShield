/**
 * Delivery zone pills per city (canonical names from indiaLocations).
 * Cities not listed fall back to generic sectors.
 */
const DEFAULT_ZONES = [
  "City center / CBD",
  "North",
  "South",
  "East",
  "West",
  "Outskirts",
] as const;

/** Explicit zones for high-volume gig corridors */
const DELIVERY_ZONES_BY_CITY: Record<string, string[]> = {
  Bengaluru: [
    "Koramangala",
    "K.R. Puram",
    "Indiranagar",
    "HSR Layout",
    "BTM Layout",
    "Whitefield",
    "Electronic City",
    "Marathahalli",
    "Jayanagar",
    "Rajajinagar",
    "Mahadevapura",
    "Bellandur",
    "Hebbal",
    "Domlur",
    "Ulsoor",
    "Basavanagudi",
    "Yelahanka",
    "Yeshwanthpur",
    "Peenya",
    "Nagawara",
    "Hennur",
    "Sarjapur Road",
  ],
  Hyderabad: [
    "Banjara Hills",
    "Jubilee Hills",
    "Gachibowli",
    "Hitech City",
    "Secunderabad",
    "Kondapur",
    "Madhapur",
    "Kukatpally",
    "Uppal",
    "LB Nagar",
  ],
  Mumbai: [
    "Andheri",
    "Powai",
    "Bandra",
    "Borivali",
    "Thane",
    "Navi Mumbai",
    "Goregaon",
    "Malad",
    "Kurla",
    "Worli",
  ],
  Chennai: [
    "OMR / Sholinganallur",
    "Velachery",
    "Tambaram",
    "Anna Nagar",
    "T. Nagar",
    "Porur",
    "Ambattur",
    "Chromepet",
    "Adyar",
    "Mylapore",
  ],
  "New Delhi": [
    "Connaught Place",
    "Dwarka",
    "Rohini",
    "Pitampura",
    "Lajpat Nagar",
    "Vasant Kunj",
    "Mayur Vihar",
    "Karol Bagh",
  ],
  Pune: ["Hinjewadi", "Kothrud", "Viman Nagar", "Kharadi", "Baner", "Wakad", "Hadapsar", "Aundh"],
  Kolkata: ["Salt Lake", "Park Street", "Howrah", "New Town", "Garia", "Behala", "Jadavpur"],
  Kochi: ["Kakkanad", "Edappally", "Fort Kochi", "Aluva", "Tripunithura"],
  Thiruvananthapuram: ["Kazhakootam", "Kovalam", "Pattom", "Vellayambalam"],
  Ahmedabad: ["Satellite", "Vastrapur", "Maninagar", "Bopal", "Gota"],
  Surat: ["Adajan", "Varachha", "Katargam", "Vesu"],
  Jaipur: ["Malviya Nagar", "Vaishali Nagar", "Raja Park", "Mansarovar"],
  Lucknow: ["Gomti Nagar", "Hazratganj", "Alambagh", "Indira Nagar"],
  Indore: ["Vijay Nagar", "Rajwada", "Scheme 54", "Palasia"],
  Nagpur: ["Sitabuldi", "Dharampeth", "Wadi"],
  Visakhapatnam: ["MVP Colony", "Gajuwaka", "Dwaraka Nagar"],
  Coimbatore: ["RS Puram", "Peelamedu", "Gandhipuram", "Saravanampatti"],
  /** Tier-2 / OSM-sparse cities: curated localities + live OSM merge in app */
  Chittoor: [
    "Greamspet",
    "Chittoor Bazar",
    "Chittoor North",
    "Balaji Nagar",
    "Industrial Estate",
    "Mittoor",
    "Kattamanchi",
    "Murakambattu",
    "Kr Palli",
    "Jyothi Reddy Nagar",
    "Devalampet",
    "Gangadhara Nellore",
    "Santhapeta",
    "CTR Market",
    "Renigunta Road belt",
    "Palamaner Road belt",
    "Kanipakam corridor",
  ],
};

/** Curated list only (undefined if city uses generic default) */
export function getExplicitZones(city: string | null | undefined): string[] | undefined {
  if (!city?.trim()) return undefined;
  const zones = DELIVERY_ZONES_BY_CITY[city];
  return zones?.length ? [...zones] : undefined;
}

export function deliveryZonesForCity(city: string | null | undefined): string[] {
  if (!city?.trim()) return [...DEFAULT_ZONES];
  const zones = DELIVERY_ZONES_BY_CITY[city];
  if (zones?.length) return [...zones];
  return [...DEFAULT_ZONES];
}
