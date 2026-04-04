import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { INDIAN_STATES_AND_UTS, citiesForState } from "./data/indiaLocations";
import { fetchLiveDeliveryZones } from "./lib/fetchLiveDeliveryZones";

const PHONE_REGEX = /^[6-9]\d{9}$/;
const UPI_REGEX = /^[^\s@]+@[^\s@]+$/;

function resolveCanonicalState(query: string): string | null {
  const q = query.trim().toLowerCase();
  if (!q) return null;
  return INDIAN_STATES_AND_UTS.find((s) => s.toLowerCase() === q) ?? null;
}

function resolveCanonicalCity(regionState: string, query: string): string | null {
  const list = citiesForState(regionState);
  const q = query.trim().toLowerCase();
  if (!q) return null;
  return list.find((c) => c.toLowerCase() === q) ?? null;
}

interface RegisterProps {
  onSuccess: () => void;
  onBack: () => void;
}

const PLATFORMS = ["Blinkit", "Zepto", "Swiggy Instamart", "Dunzo", "Other"] as const;
const HOURS = ["4h", "6h", "8h", "10h+"] as const;
const VEHICLES = ["Bicycle", "Motorcycle", "E-Scooter"] as const;

export default function Register({ onSuccess, onBack }: RegisterProps) {
  const [step, setStep] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [stateQuery, setStateQuery] = useState("");
  const [stateOpen, setStateOpen] = useState(false);
  const stateComboRef = useRef<HTMLDivElement>(null);

  const [cityQuery, setCityQuery] = useState("");
  const [cityOpen, setCityOpen] = useState(false);
  const cityComboRef = useRef<HTMLDivElement>(null);

  const [platform, setPlatform] = useState<string>("Blinkit");
  const [hours, setHours] = useState<string>("8h");
  const [vehicle, setVehicle] = useState<string>("Motorcycle");

  const [selectedZones, setSelectedZones] = useState<string[]>([]);
  const [liveZones, setLiveZones] = useState<string[]>([]);
  const [zonesLoading, setZonesLoading] = useState(false);

  const [plan, setPlan] = useState<"basic" | "standard" | "pro">("standard");

  const [upiId, setUpiId] = useState("");
  const [agreed, setAgreed] = useState(false);

  const toggleZone = (z: string) => {
    setSelectedZones((prev) =>
      prev.includes(z) ? prev.filter((x) => x !== z) : [...prev, z]
    );
  };

  const committedState = useMemo(() => resolveCanonicalState(stateQuery), [stateQuery]);

  const prevCommittedState = useRef<string | null>(null);
  useEffect(() => {
    const prev = prevCommittedState.current;
    if (prev !== null && prev !== committedState) {
      setCityQuery("");
      setCityOpen(false);
    }
    prevCommittedState.current = committedState;
  }, [committedState]);

  useEffect(() => {
    if (!stateOpen && !cityOpen) return;
    const onDoc = (e: MouseEvent) => {
      const t = e.target as Node;
      if (stateOpen && stateComboRef.current && !stateComboRef.current.contains(t)) setStateOpen(false);
      if (cityOpen && cityComboRef.current && !cityComboRef.current.contains(t)) setCityOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [stateOpen, cityOpen]);

  const filteredStates = useMemo(() => {
    const q = stateQuery.trim().toLowerCase();
    if (!q) return INDIAN_STATES_AND_UTS;
    return INDIAN_STATES_AND_UTS.filter((s) => s.toLowerCase().includes(q));
  }, [stateQuery]);

  const filteredCities = useMemo(() => {
    if (!committedState) return [];
    const all = citiesForState(committedState);
    const q = cityQuery.trim().toLowerCase();
    if (!q) return all;
    return all.filter((c) => c.toLowerCase().includes(q));
  }, [committedState, cityQuery]);

  const pickState = (s: string) => {
    setStateQuery(s);
    setStateOpen(false);
  };

  const pickCity = (c: string) => {
    setCityQuery(c);
    setCityOpen(false);
  };

  const selectedCity = useMemo(() => {
    const rs = resolveCanonicalState(stateQuery);
    if (!rs) return null;
    return resolveCanonicalCity(rs, cityQuery);
  }, [stateQuery, cityQuery]);

  useEffect(() => {
    if (!selectedCity || !committedState) {
      setLiveZones([]);
      setZonesLoading(false);
      return;
    }
    const cacheKey = `gigshield:dz:v5:${committedState}:${selectedCity}`;
    try {
      const raw = sessionStorage.getItem(cacheKey);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed) && parsed.length > 0 && parsed.every((x) => typeof x === "string")) {
          setLiveZones(parsed);
          setZonesLoading(false);
          return;
        }
      }
    } catch {
      /* ignore */
    }

    let cancelled = false;
    setZonesLoading(true);
    fetchLiveDeliveryZones(selectedCity, committedState)
      .then((zones) => {
        if (cancelled) return;
        setLiveZones(zones);
        try {
          sessionStorage.setItem(cacheKey, JSON.stringify(zones));
        } catch {
          /* ignore */
        }
      })
      .finally(() => {
        if (!cancelled) setZonesLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedCity, committedState]);

  useEffect(() => {
    setSelectedZones((prev) => prev.filter((z) => liveZones.includes(z)));
  }, [liveZones]);

  const validateStep = (): boolean => {
    setError("");
    if (step === 1) {
      if (fullName.trim().length < 2) {
        setError("Full name must be at least 2 characters.");
        return false;
      }
      if (!PHONE_REGEX.test(phone.replace(/\D/g, ""))) {
        setError("Enter a valid 10-digit Indian mobile number.");
        return false;
      }
      const resolvedState = resolveCanonicalState(stateQuery);
      if (!resolvedState) {
        setError("Search or select a valid state from the list.");
        return false;
      }
      const resolvedCity = resolveCanonicalCity(resolvedState, cityQuery);
      if (!resolvedCity) {
        setError("Choose a city from the list for your state (search or pick from suggestions).");
        return false;
      }
    }
    if (step === 3) {
      if (selectedZones.length < 1) {
        setError("Select at least one delivery zone.");
        return false;
      }
    }
    if (step === 5) {
      if (!UPI_REGEX.test(upiId.trim())) {
        setError("Enter a valid UPI ID (e.g. 9876543210@upi).");
        return false;
      }
      if (!agreed) {
        setError("You must agree to the Terms & Privacy Policy.");
        return false;
      }
    }
    return true;
  };

  const next = () => {
    if (!validateStep()) return;
    if (step < 5) setStep(step + 1);
  };

  const backStep = () => {
    setError("");
    if (step > 1) setStep(step - 1);
  };

  const activate = () => {
    if (!validateStep()) return;
    setLoading(true);
    window.setTimeout(() => {
      try {
        sessionStorage.setItem("gigshield_onboarding", "complete");
      } catch {
        /* ignore */
      }
      onSuccess();
    }, 1500);
  };

  const fillDemoStep1 = () => {
    setFullName("Ravi Kumar");
    setPhone("9876543210");
    setStateQuery("Karnataka");
    setCityQuery("Bengaluru");
    setError("");
  };

  const phoneDigits = phone.replace(/\D/g, "").slice(0, 10);

  const StepProgressBar = () => (
    <div style={{ marginBottom: "36px", maxWidth: "440px", width: "100%" }}>
      <div style={{ display: "flex", gap: "6px", height: "4px" }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              flex: 1,
              borderRadius: "2px",
              background: step >= i + 1 ? "#E8180A" : "#e8e8e8",
            }}
          />
        ))}
      </div>
      <div style={{ fontSize: "11px", color: "#999", marginTop: "8px", textAlign: "right" }}>
        Step {step} of 5
      </div>
    </div>
  );

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div key="s1" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}>
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#999", letterSpacing: "0.1em", marginBottom: "8px", textTransform: "uppercase" }}>Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your full name"
                style={{ width: "100%", border: "none", borderBottom: "1.5px solid #e0e0e0", padding: "12px 0", fontSize: "16px", outline: "none" }}
              />
            </div>
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#999", letterSpacing: "0.1em", marginBottom: "8px", textTransform: "uppercase" }}>Mobile</label>
              <div style={{ display: "flex", alignItems: "center", borderBottom: "1.5px solid #e0e0e0", paddingBottom: "12px" }}>
                <span
                  style={{
                    fontSize: "16px",
                    fontWeight: 600,
                    color: "#080808",
                    paddingRight: "12px",
                    borderRight: "1px solid #ddd",
                    marginRight: "12px",
                    fontFamily: "'Barlow', sans-serif",
                  }}
                >
                  +91
                </span>
                <input
                  type="tel"
                  value={phoneDigits}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  placeholder="9876543210"
                  style={{
                    border: "none",
                    outline: "none",
                    fontSize: "16px",
                    width: "100%",
                    color: "#080808",
                    background: "transparent",
                    fontFamily: "'Barlow', sans-serif",
                  }}
                />
              </div>
            </div>
            <div ref={stateComboRef} style={{ marginBottom: "20px", position: "relative" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#999", letterSpacing: "0.1em", marginBottom: "8px", textTransform: "uppercase" }}>
                State
              </label>
              <input
                type="text"
                role="combobox"
                aria-expanded={stateOpen}
                aria-autocomplete="list"
                value={stateQuery}
                onChange={(e) => {
                  setStateQuery(e.target.value);
                  setStateOpen(true);
                }}
                onFocus={() => setStateOpen(true)}
                placeholder="Search or select a state"
                autoComplete="off"
                style={{
                  width: "100%",
                  border: "none",
                  borderBottom: "1.5px solid #e0e0e0",
                  padding: "12px 0",
                  fontSize: "16px",
                  outline: "none",
                  cursor: "text",
                  fontFamily: "'Barlow', sans-serif",
                }}
              />
              {stateOpen && (
                <ul
                  role="listbox"
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: "100%",
                    margin: "4px 0 0 0",
                    padding: "6px 0",
                    maxHeight: "220px",
                    overflowY: "auto",
                    listStyle: "none",
                    background: "#fff",
                    border: "1px solid #e5e5e5",
                    borderRadius: "8px",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                    zIndex: 30,
                  }}
                >
                  {filteredStates.length === 0 ? (
                    <li style={{ padding: "12px 14px", color: "#666", fontSize: "14px", fontFamily: "'Barlow', sans-serif" }}>
                      No states match. Adjust your search.
                    </li>
                  ) : (
                    filteredStates.map((s) => (
                      <li key={s}>
                        <button
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            pickState(s);
                          }}
                          style={{
                            display: "block",
                            width: "100%",
                            textAlign: "left",
                            padding: "10px 14px",
                            border: "none",
                            background: "none",
                            fontSize: "15px",
                            color: "#080808",
                            cursor: "pointer",
                            fontFamily: "'Barlow', sans-serif",
                          }}
                        >
                          {s}
                        </button>
                      </li>
                    ))
                  )}
                </ul>
              )}
            </div>
            <div ref={cityComboRef} style={{ marginBottom: "28px", position: "relative" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#999", letterSpacing: "0.1em", marginBottom: "8px", textTransform: "uppercase" }}>
                City
              </label>
              <input
                type="text"
                role="combobox"
                aria-expanded={cityOpen}
                aria-autocomplete="list"
                disabled={!committedState}
                value={cityQuery}
                onChange={(e) => {
                  setCityQuery(e.target.value);
                  if (committedState) setCityOpen(true);
                }}
                onFocus={() => committedState && setCityOpen(true)}
                placeholder={committedState ? "Search or select a city" : "Enter or pick a state first"}
                autoComplete="off"
                style={{
                  width: "100%",
                  border: "none",
                  borderBottom: "1.5px solid #e0e0e0",
                  padding: "12px 0",
                  fontSize: "16px",
                  outline: "none",
                  opacity: committedState ? 1 : 0.5,
                  cursor: committedState ? "text" : "not-allowed",
                  fontFamily: "'Barlow', sans-serif",
                }}
              />
              {cityOpen && committedState && (
                <ul
                  role="listbox"
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: "100%",
                    margin: "4px 0 0 0",
                    padding: "6px 0",
                    maxHeight: "220px",
                    overflowY: "auto",
                    listStyle: "none",
                    background: "#fff",
                    border: "1px solid #e5e5e5",
                    borderRadius: "8px",
                    boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                    zIndex: 20,
                  }}
                >
                  {filteredCities.length === 0 ? (
                    <li style={{ padding: "12px 14px", color: "#999", fontSize: "14px", fontFamily: "'Barlow', sans-serif" }}>
                      No cities match. Adjust your search.
                    </li>
                  ) : (
                    filteredCities.map((c) => (
                      <li key={c}>
                        <button
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            pickCity(c);
                          }}
                          style={{
                            display: "block",
                            width: "100%",
                            textAlign: "left",
                            padding: "10px 14px",
                            border: "none",
                            background: "none",
                            fontSize: "15px",
                            color: "#080808",
                            cursor: "pointer",
                            fontFamily: "'Barlow', sans-serif",
                          }}
                        >
                          {c}
                        </button>
                      </li>
                    ))
                  )}
                </ul>
              )}
            </div>
            <button type="button" onClick={next} style={{ width: "100%", background: "#080808", color: "#fff", padding: "16px", fontWeight: 900, textTransform: "uppercase", fontSize: "15px", letterSpacing: "1px", cursor: "pointer", border: "none" }}>
              Continue →
            </button>
            <button
              type="button"
              onClick={fillDemoStep1}
              style={{
                width: "100%",
                marginTop: "12px",
                background: "none",
                border: "none",
                color: "#E8180A",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                textDecoration: "underline",
                textUnderlineOffset: "3px",
              }}
            >
              Use demo details (fills sample name, phone, city)
            </button>
          </motion.div>
        );
      case 2:
        return (
          <motion.div key="s2" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}>
            <p style={{ fontSize: "13px", color: "#666", marginBottom: "20px" }}>Primary platform &amp; shift pattern</p>
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#999", marginBottom: "12px", textTransform: "uppercase" }}>Primary platform</label>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {PLATFORMS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPlatform(p)}
                    style={{
                      padding: "10px 14px",
                      border: platform === p ? "2px solid #E8180A" : "1.5px solid #e0e0e0",
                      background: platform === p ? "rgba(232,24,10,0.08)" : "transparent",
                      color: "#080808",
                      fontSize: "13px",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#999", marginBottom: "10px", textTransform: "uppercase" }}>Hours worked per day</label>
              <select
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                style={{ width: "100%", padding: "12px", border: "1px solid #e0e0e0", fontSize: "15px", borderRadius: "4px" }}
              >
                {HOURS.map((h) => (
                  <option key={h} value={h}>{h}</option>
                ))}
              </select>
            </div>
            <div style={{ marginBottom: "24px" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#999", marginBottom: "12px", textTransform: "uppercase" }}>Vehicle type</label>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {VEHICLES.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVehicle(v)}
                    style={{
                      padding: "10px 16px",
                      border: vehicle === v ? "2px solid #080808" : "1.5px solid #e0e0e0",
                      background: vehicle === v ? "#080808" : "transparent",
                      color: vehicle === v ? "#fff" : "#666",
                      fontSize: "13px",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
            <button type="button" onClick={next} style={{ width: "100%", background: "#080808", color: "#fff", padding: "16px", fontWeight: 900, textTransform: "uppercase", fontSize: "15px", cursor: "pointer", border: "none" }}>
              Continue →
            </button>
            <button type="button" onClick={backStep} style={{ width: "100%", background: "none", color: "#666", padding: "12px", border: "none", marginTop: "8px", cursor: "pointer", fontSize: "13px" }}>
              Back
            </button>
          </motion.div>
        );
      case 3:
        return (
          <motion.div key="s3" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}>
            <p style={{ fontSize: "15px", fontWeight: 700, color: "#080808", marginBottom: "8px" }}>Select your primary delivery zone</p>
            <p style={{ fontSize: "13px", color: "#666", marginBottom: "20px" }}>
              You can pick more than one.
              {selectedCity ? (
                <span style={{ display: "block", marginTop: "8px", color: "#080808", fontWeight: 600 }}>
                  Areas near {selectedCity}
                </span>
              ) : null}
            </p>
            {zonesLoading && liveZones.length === 0 ? (
              <p style={{ fontSize: "14px", color: "#666", marginBottom: "24px" }}>Loading local areas…</p>
            ) : null}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "24px" }}>
              {liveZones.map((z) => {
                const on = selectedZones.includes(z);
                return (
                  <button
                    key={z}
                    type="button"
                    onClick={() => toggleZone(z)}
                    style={{
                      padding: "10px 14px",
                      borderRadius: "999px",
                      border: on ? "2px solid #E8180A" : "1px solid #ddd",
                      background: on ? "#E8180A" : "#fff",
                      color: on ? "#fff" : "#444",
                      fontSize: "13px",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {z}
                  </button>
                );
              })}
            </div>
            <button type="button" onClick={next} style={{ width: "100%", background: "#080808", color: "#fff", padding: "16px", fontWeight: 900, textTransform: "uppercase", fontSize: "15px", cursor: "pointer", border: "none" }}>
              Continue →
            </button>
            <button type="button" onClick={backStep} style={{ width: "100%", background: "none", color: "#666", padding: "12px", border: "none", marginTop: "8px", cursor: "pointer", fontSize: "13px" }}>
              Back
            </button>
          </motion.div>
        );
      case 4:
        return (
          <motion.div key="s4" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}>
            <div style={{ display: "grid", gap: "16px", marginBottom: "24px" }}>
              {[
                { id: "basic" as const, title: "Basic", price: "₹49/week", line: "Weather triggers only", cap: "up to ₹300/day" },
                { id: "standard" as const, title: "Standard", price: "₹89/week", line: "Weather + AQI + Bandh", cap: "up to ₹500/day", popular: true },
                { id: "pro" as const, title: "Pro", price: "₹149/week", line: "All triggers", cap: "up to ₹600/day" },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPlan(p.id)}
                  style={{
                    textAlign: "left",
                    padding: "20px",
                    borderRadius: "12px",
                    border: plan === p.id ? "2px solid #E8180A" : "1px solid #e5e5e5",
                    background: "#fff",
                    cursor: "pointer",
                    position: "relative",
                  }}
                >
                  {p.popular && (
                    <span style={{ position: "absolute", top: "12px", right: "12px", fontSize: "10px", fontWeight: 800, color: "#fff", background: "#E8180A", padding: "4px 8px", borderRadius: "4px" }}>
                      POPULAR
                    </span>
                  )}
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "22px", fontWeight: 900, color: "#080808" }}>{p.title}</div>
                  <div style={{ fontSize: "18px", fontWeight: 800, color: "#E8180A", marginTop: "4px" }}>{p.price}</div>
                  <div style={{ fontSize: "13px", color: "#666", marginTop: "8px" }}>{p.line}</div>
                  <div style={{ fontSize: "12px", color: "#999", marginTop: "4px" }}>{p.cap}</div>
                </button>
              ))}
            </div>
            <button type="button" onClick={next} style={{ width: "100%", background: "#080808", color: "#fff", padding: "16px", fontWeight: 900, textTransform: "uppercase", fontSize: "15px", cursor: "pointer", border: "none" }}>
              Continue →
            </button>
            <button type="button" onClick={backStep} style={{ width: "100%", background: "none", color: "#666", padding: "12px", border: "none", marginTop: "8px", cursor: "pointer", fontSize: "13px" }}>
              Back
            </button>
          </motion.div>
        );
      case 5:
        return (
          <motion.div key="s5" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}>
            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "11px", color: "#999", marginBottom: "8px", textTransform: "uppercase" }}>UPI ID</label>
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="9876543210@upi"
                style={{ width: "100%", border: "none", borderBottom: "1.5px solid #e0e0e0", padding: "12px 0", fontSize: "16px", outline: "none" }}
              />
            </div>
            <label style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "14px", color: "#444", marginBottom: "24px", cursor: "pointer" }}>
              <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} style={{ marginTop: "3px" }} />
              <span>I agree to GigShield Terms &amp; Privacy Policy</span>
            </label>
            {loading && (
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }}
                  style={{
                    width: "24px",
                    height: "24px",
                    border: "3px solid #eee",
                    borderTopColor: "#E8180A",
                    borderRadius: "50%",
                  }}
                />
                <span style={{ color: "#666" }}>Activating your shield…</span>
              </div>
            )}
            <button
              type="button"
              onClick={activate}
              disabled={loading}
              style={{
                width: "100%",
                background: loading ? "#ccc" : "#E8180A",
                color: "#fff",
                padding: "16px",
                fontWeight: 900,
                fontSize: "15px",
                cursor: loading ? "default" : "pointer",
                border: "none",
              }}
            >
              Activate My Shield 🛡
            </button>
            <button type="button" onClick={backStep} disabled={loading} style={{ width: "100%", background: "none", color: "#666", padding: "12px", border: "none", marginTop: "8px", cursor: "pointer", fontSize: "13px" }}>
              Back
            </button>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw", overflow: "hidden" }}>
      <div
        className="gs-register-light"
        style={{
          width: "48%",
          background: "#fff",
          display: "flex",
          flexDirection: "column",
          padding: "40px 56px",
          position: "relative",
          fontFamily: "'Barlow', sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "20px", color: "#080808", letterSpacing: "3px" }}>
            GIG SHIELD
          </span>
          <div style={{ width: "12px", height: "12px", background: "#E8180A", clipPath: "polygon(0 0, 100% 50%, 0 100%)" }} />
        </div>

        <button
          onClick={onBack}
          style={{
            background: "none",
            border: "none",
            color: "#999",
            fontSize: "13px",
            cursor: "pointer",
            padding: "0",
            marginTop: "16px",
            textAlign: "left",
            fontFamily: "'Barlow', sans-serif",
          }}
        >
          ← Back to home
        </button>

        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "flex-start",
            overflowY: "auto",
            overflowX: "hidden",
            WebkitOverflowScrolling: "touch",
            paddingBottom: "24px",
          }}
        >
          <motion.div initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={{ width: "100%", maxWidth: "440px" }}>
            <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "48px", color: "#080808", textTransform: "uppercase", lineHeight: 1, margin: "0 0 10px 0" }}>
              Get Covered.
            </h1>
            <p style={{ fontSize: "15px", color: "#666", marginBottom: "28px" }}>Protect your income in under 2 minutes.</p>

            <StepProgressBar />

            {error && (
              <p style={{ color: "#E8180A", fontSize: "13px", marginBottom: "16px" }}>{error}</p>
            )}

            <AnimatePresence mode="wait">{renderStep()}</AnimatePresence>
          </motion.div>
        </div>
      </div>

      <div
        style={{
          width: "52%",
          position: "relative",
          overflow: "hidden",
          minHeight: "100vh",
          background: "linear-gradient(145deg, #1a0a0a 0%, #080808 45%, #111 100%)",
        }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{ width: "100%", height: "100%", objectFit: "cover", position: "absolute", top: 0, left: 0, zIndex: 1 }}
        >
          <source src="/PRELOADER.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
