import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Home, Zap, Wallet, Shield, Lock, User,
  LogOut, MapPin, AlertTriangle, TrendingUp,
  Clock, CheckCircle, ChevronRight, Bell, Search,
  ArrowRight, FileText, Minus, AlertCircle
} from "lucide-react";
import { Particles } from "./components/ui/particles";
import SpotlightCard from "./components/SpotlightCard";
import InteractiveHoverButton from "./components/InteractiveHoverButton";
import Dock, { DockIcon } from "./components/Dock";

const IMG_A = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800";
const IMG_B = "https://images.unsplash.com/photo-1571003123771-bd6a099e9c56?w=800";
const IMG_C = "https://images.unsplash.com/photo-1604156425963-9be03f86a428?w=800";
const IMG_D = "https://images.unsplash.com/photo-1531219572328-a0171b4448a3?w=800";
const IMG_E = "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=800";

// ── CUSTOM HOOKS ──

const useCountUp = (end: number, duration = 1500) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);
  return count;
};

// ── COMPONENTS ──

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  active: boolean;
  onClick: () => void;
  index: number;
}

const SidebarItem = ({ icon: Icon, label, active, onClick, index }: SidebarItemProps) => (
  <motion.div
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.05 }}
    onClick={onClick}
    style={{
      margin: "4px 16px",
      padding: "12px 16px",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      cursor: "pointer",
      borderRadius: "8px",
      color: active ? "#ffffff" : "rgba(255,255,255,0.5)",
      background: active ? "#E8180A" : "transparent",
      fontSize: "14px",
      fontWeight: 600,
      transition: "all 0.2s",
    }}
    onMouseEnter={(e) => {
      if (!active) e.currentTarget.style.background = "rgba(255,255,255,0.08)";
    }}
    onMouseLeave={(e) => {
      if (!active) e.currentTarget.style.background = "transparent";
    }}
  >
    <Icon size={16} />
    <span style={{ fontFamily: "'Barlow', sans-serif" }}>{label}</span>
  </motion.div>
);

const Badge = ({ children, type }: { children: string; type: "processing" | "paid" | "active" }) => {
  const styles = {
    processing: { bg: "#FFF3CD", text: "#92400E" },
    paid: { bg: "#D1FAE5", text: "#065F46" },
    active: { bg: "#D1FAE5", text: "#065F46" }
  };
  return (
    <span style={{
      background: styles[type].bg,
      color: styles[type].text,
      padding: "4px 12px",
      borderRadius: "99px",
      fontSize: "11px",
      fontWeight: 700,
      textTransform: "uppercase",
      letterSpacing: "0.05em"
    }}>
      {children}
    </span>
  );
};

const Toggle = ({ checked, onChange }: { checked: boolean, onChange: (v: boolean) => void }) => (
  <label style={{ cursor: "pointer", position: "relative", display: "inline-block" }}>
    <input type="checkbox" hidden checked={checked} onChange={(e) => onChange(e.target.checked)} />
    <div style={{
      width: "44px",
      height: "24px",
      borderRadius: "99px",
      background: checked ? "#E8180A" : "#ddd",
      transition: "background 0.3s",
      position: "relative"
    }}>
      <div style={{
        position: "absolute",
        top: "3px",
        left: checked ? "23px" : "3px",
        width: "18px",
        height: "18px",
        background: "white",
        borderRadius: "50%",
        transition: "left 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
      }} />
    </div>
  </label>
);

interface DashboardProps {
  onLogout: () => void;
}

export default function Dashboard({ onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState("Home");
  const totalPayouts = useCountUp(1340);
  const claimsCount = useCountUp(4);
  const payoutCount300 = useCountUp(500);
  const trustScoreCount = useCountUp(91);

  // Profile preferences state
  const [notificationSms, setNotificationSms] = useState(true);
  const [notificationApp, setNotificationApp] = useState(true);
  const [notificationWeekly, setNotificationWeekly] = useState(false);

  const cardStyle: React.CSSProperties = {
    background: "white",
    borderRadius: "16px",
    padding: "28px",
    border: "1px solid #EEEEEE",
    boxShadow: "0 2px 8px rgba(0,0,0,0.04)"
  };

  const renderContent = () => {
    switch (activeTab) {
      case "Home":
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            {/* Alert Banner */}
            <div
              style={{
                background: "#ffffff",
                borderLeft: "4px solid #E8180A",
                padding: "20px 24px",
                borderRadius: "8px",
                marginBottom: "24px",
                boxShadow: "0 2px 10px rgba(0,0,0,0.04)",
                display: "flex",
                alignItems: "center",
                gap: "16px",
                position: "relative",
                overflow: "hidden"
              }}
            >
              <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes borderPulse {
                  0% { opacity: 1; }
                  50% { opacity: 0.4; }
                  100% { opacity: 1; }
                }
              `}} />
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "4px", background: "#E8180A", animation: "borderPulse 2s infinite" }} />
              <AlertTriangle size={18} color="#E8180A" />
              <span style={{ fontSize: "14px", fontWeight: 600, color: "#1A1A2E" }}>
                ACTIVE: Heavy Rainfall · Koramangala, Bengaluru · 42mm/hr detected · Payout of ₹{payoutCount300} processing · Response &lt; 2 min avg · 7 active triggers watched
              </span>
            </div>

            {/* Bento Grid Layout */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gridTemplateRows: "repeat(3, auto)",
              gap: "20px"
            }}>
              {/* Card 1 - Coverage Status */}
              <div style={{ ...cardStyle, gridColumn: "1", gridRow: "1" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                  <div style={{ background: "#f5f6fa", padding: "8px", borderRadius: "8px" }}><Shield size={18} /></div>
                  <span style={{ fontSize: "11px", fontWeight: 800, color: "#6B7280", letterSpacing: "1px" }}>ACTIVE COVERAGE</span>
                </div>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "#1A1A2E", marginBottom: "12px" }}>Standard Plan — ₹89/week</div>
                <Badge type="active">Active</Badge>
              </div>

              {/* Card 2 - Coverage limit */}
              <div style={{ ...cardStyle, gridColumn: "2", gridRow: "1" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                  <div style={{ background: "#f5f6fa", padding: "8px", borderRadius: "8px" }}><Wallet size={18} /></div>
                  <span style={{ fontSize: "11px", fontWeight: 800, color: "#6B7280", letterSpacing: "1px" }}>COVERAGE LIMIT</span>
                </div>
                <div style={{ fontSize: "28px", fontWeight: 900, fontFamily: "'Barlow Condensed'", color: "#FFB800" }}>₹500 / day</div>
                <div style={{ fontSize: "12px", color: "#6B7280", fontWeight: 500, marginTop: "4px" }}>Standard plan cap</div>
              </div>

              {/* Card 3 - Total Payouts (WIDE) */}
              <div style={{ ...cardStyle, gridColumn: "1 / span 2", gridRow: "2" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                  <div style={{ background: "#f5f6fa", padding: "8px", borderRadius: "8px" }}><TrendingUp size={18} /></div>
                  <span style={{ fontSize: "11px", fontWeight: 800, color: "#6B7280", letterSpacing: "1px" }}>PAYOUTS THIS MONTH</span>
                </div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: "32px" }}>
                  <div style={{ fontSize: "48px", fontWeight: 900, fontFamily: "'Barlow Condensed'", color: "#00D084" }}>₹{totalPayouts.toLocaleString()}</div>
                  <div style={{ display: "flex", gap: "6px", height: "50px", alignItems: "flex-end", paddingBottom: "4px" }}>
                    {[30, 60, 45, 80, 55, 70, 40].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 0.5 + (i * 0.05) }}
                        style={{ width: "8px", background: "#00D084", borderRadius: "2px", opacity: 0.4 + (i * 0.1) }}
                      />
                    ))}
                  </div>
                </div>
                <div style={{ fontSize: "13px", color: "#6B7280", marginTop: "8px", fontWeight: 500 }}>
                  Days covered: 23 of 28 · Response time &lt; 2 min avg · Triggers watched: 7 active
                </div>
              </div>

              {/* Card 4 - Your Zone (TALL) */}
              <div style={{ ...cardStyle, gridColumn: "3", gridRow: "1 / span 3", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                    <div style={{ background: "#f5f6fa", padding: "8px", borderRadius: "8px" }}><MapPin size={18} /></div>
                    <span style={{ fontSize: "11px", fontWeight: 800, color: "#6B7280", letterSpacing: "1px" }}>LIVE ZONE</span>
                  </div>
                  <div style={{ fontSize: "15px", fontWeight: 700, color: "#1A1A2E" }}>Koramangala, Bengaluru</div>
                  <div style={{ fontSize: "12px", color: "#6B7280", fontWeight: 500, marginTop: "4px", marginBottom: "16px" }}>560034 · Real-time location sync enabled</div>
                </div>

                <iframe
                  src="https://www.openstreetmap.org/export/embed.html?bbox=77.6200,12.9300,77.6400,12.9500&layer=mapnik&marker=12.9352,77.6245"
                  style={{ width: "100%", height: "280px", borderRadius: "12px", border: "none" }}
                  title="Koramangala Zone Map"
                />

                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "auto" }}>
                  <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#E8180A" }}>
                    <motion.div
                      animate={{ scale: [1, 2.5], opacity: [0.6, 0] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                      style={{ width: "100%", height: "100%", borderRadius: "50%", background: "#E8180A" }}
                    />
                  </div>
                  <span style={{ fontSize: "12px", color: "#E8180A", fontWeight: 700, letterSpacing: "0.05em" }}>LIVE TRACKING</span>
                </div>
              </div>

              {/* Card 5 - Next Premium Due */}
              <div style={{ ...cardStyle, gridColumn: "1 / span 2", gridRow: "3", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontSize: "16px", fontWeight: 700, color: "#1A1A2E", marginBottom: "4px" }}>Next billing (Standard)</div>
                  <div style={{ fontSize: "32px", fontWeight: 900, fontFamily: "'Barlow Condensed'", color: "#FFB800" }}>₹89</div>
                  <div style={{ fontSize: "12px", color: "#6B7280", fontWeight: 500 }}>05 Apr 2026 · Auto-renew ON</div>
                </div>
                <InteractiveHoverButton style={{ background: "#E8180A", color: "#fff", border: "none" }}>
                  Pay Now via UPI
                </InteractiveHoverButton>
              </div>
            </div>
          </motion.div>
        );
      case "Triggers":
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "20px",
              marginBottom: "32px"
            }}>
              {[
                { name: "Rainfall", val: "42mm/hr", icon: Zap, color: "#E8180A" },
                { name: "AQI", val: "142", icon: Clock, color: "#FFB800" },
                { name: "Temp", val: "31°C", icon: TrendingUp, color: "#1A1A2E" },
                { name: "Civic", val: "CLEAR", icon: Shield, color: "#00D084" }
              ].map((s, i) => (
                <SpotlightCard key={i} spotlightColor="rgba(232, 24, 10, 0.08)" style={{ padding: "20px", borderRadius: "12px", border: "1px solid #EEEEEE" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                    <s.icon size={14} color="#6B7280" />
                    <span style={{ fontSize: "10px", fontWeight: 800, color: "#6B7280", letterSpacing: "1px" }}>{s.name.toUpperCase()}</span>
                  </div>
                  <div style={{ fontSize: "24px", fontWeight: 900, fontFamily: "'Barlow Condensed'", color: s.color }}>{s.val}</div>
                </SpotlightCard>
              ))}
            </div>

            <SpotlightCard style={{ padding: "0", borderRadius: "12px", border: "1px solid #EEEEEE", overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", color: "#1A1A2E", textAlign: "left" }}>
                <thead>
                  <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #EEEEEE", fontSize: "11px", color: "#6B7280", textTransform: "uppercase", fontWeight: 800 }}>
                    <th style={{ padding: "16px 24px" }}>Event</th>
                    <th style={{ padding: "16px 24px" }}>Date</th>
                    <th style={{ padding: "16px 24px" }}>Threshold</th>
                    <th style={{ padding: "16px 24px" }}>Payout</th>
                    <th style={{ padding: "16px 24px" }}>Status</th>
                  </tr>
                </thead>
                <tbody style={{ fontSize: "14px" }}>
                  <tr style={{ borderBottom: "1px solid #F5F5F5" }}>
                    <th style={{ padding: "18px 24px", fontWeight: 700, display: "flex", alignItems: "center", gap: "8px" }}>
                      <Zap size={16} color="#E8180A" /> Heavy Rainfall
                    </th>
                    <td style={{ padding: "18px 24px", color: "#6B7280" }}>28 Mar 2026</td>
                    <td style={{ padding: "18px 24px", color: "#6B7280" }}>{">35mm/hr"}</td>
                    <td style={{ padding: "18px 24px", fontWeight: 700 }}>₹500</td>
                    <td style={{ padding: "18px 24px" }}><Badge type="paid">Paid ✓</Badge></td>
                  </tr>
                  {[
                    { name: "Bandh / Curfew", date: "21 Mar 2026", th: "Verified (news API)", amt: "₹600" },
                    { name: "Dense Fog", date: "14 Mar 2026", th: "visibility <50m", amt: "₹250" },
                    { name: "Severe Pollution", date: "06 Mar 2026", th: "AQI >400", amt: "₹320" },
                  ].map((row, i) => (
                    <tr key={i} style={{ borderBottom: "1px solid #F5F5F5" }}>
                      <th style={{ padding: "18px 24px", fontWeight: 700, display: "flex", alignItems: "center", gap: "8px" }}>
                        <Clock size={16} color="#6B7280" /> {row.name}
                      </th>
                      <td style={{ padding: "18px 24px", color: "#6B7280" }}>{row.date}</td>
                      <td style={{ padding: "18px 24px", color: "#6B7280" }}>{row.th}</td>
                      <td style={{ padding: "18px 24px", fontWeight: 700 }}>{row.amt}</td>
                      <td style={{ padding: "18px 24px" }}><Badge type="paid">Paid ✓</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </SpotlightCard>
          </motion.div>
        );
      case "Payouts":
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px", marginBottom: "32px" }}>
              <SpotlightCard style={{ padding: "24px", borderRadius: "12px", border: "1px solid #EEEEEE" }}>
                <div style={{ fontSize: "11px", fontWeight: 800, color: "#6B7280", letterSpacing: "1px", marginBottom: "8px" }}>TOTAL EARNED</div>
                <div style={{ fontSize: "32px", fontWeight: 900, fontFamily: "'Barlow Condensed'", color: "#00D084" }}>₹{totalPayouts.toLocaleString()}</div>
              </SpotlightCard>
              <SpotlightCard style={{ padding: "24px", borderRadius: "12px", border: "1px solid #EEEEEE" }}>
                <div style={{ fontSize: "11px", fontWeight: 800, color: "#6B7280", letterSpacing: "1px", marginBottom: "8px" }}>CLAIMS MET</div>
                <div style={{ fontSize: "32px", fontWeight: 900, fontFamily: "'Barlow Condensed'", color: "#1A1A2E" }}>{claimsCount}</div>
              </SpotlightCard>
              <SpotlightCard style={{ padding: "24px", borderRadius: "12px", border: "1px solid #EEEEEE" }}>
                <div style={{ fontSize: "11px", fontWeight: 800, color: "#6B7280", letterSpacing: "1px", marginBottom: "8px" }}>AVG. PAYOUT</div>
                <div style={{ fontSize: "32px", fontWeight: 900, fontFamily: "'Barlow Condensed'", color: "#FFB800" }}>₹335</div>
              </SpotlightCard>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
              {[
                { event: "Heavy Rainfall", date: "28 Mar 2026", amount: "₹500", status: "paid", img: IMG_A },
                { event: "Bandh / Curfew", date: "21 Mar 2026", amount: "₹600", status: "paid", img: IMG_B },
                { event: "Dense Fog", date: "14 Mar 2026", amount: "₹250", status: "paid", img: IMG_D },
                { event: "Severe Pollution", date: "06 Mar 2026", amount: "₹320", status: "paid", img: IMG_E },
              ].map((row, i) => (
                <SpotlightCard
                  key={i}
                  spotlightColor="rgba(0,0,0,0.05)"
                  style={{ padding: "0", borderRadius: "16px", border: "1px solid #EEEEEE", overflow: "hidden" }}
                >
                  <div style={{
                    height: "140px",
                    backgroundImage: `url(${row.img})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    position: "relative"
                  }}>
                    <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.3)" }} />
                  </div>
                  <div style={{ padding: "20px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div>
                        <div style={{ fontSize: "16px", fontWeight: 800, color: "#1A1A2E" }}>{row.event}</div>
                        <div style={{ fontSize: "12px", color: "#6B7280", marginTop: "2px" }}>{row.date}</div>
                      </div>
                      <div style={{ fontSize: "20px", fontWeight: 900, color: "#00D084" }}>{row.amount}</div>
                    </div>
                    <div style={{ marginTop: "16px", display: "flex", gap: "10px" }}>
                      <button style={{ flex: 1, background: "#1A1A2E", color: "white", border: "none", padding: "8px", borderRadius: "6px", fontSize: "12px", fontWeight: 700, cursor: "pointer" }}>View Details</button>
                      <button style={{ flex: 1, background: "transparent", color: "#1A1A2E", border: "1px solid #ddd", padding: "8px", borderRadius: "6px", fontSize: "12px", fontWeight: 700, cursor: "pointer" }}>Receipt</button>
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </motion.div>
        );
      case "Trust Score":
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <SpotlightCard style={{
              padding: "64px",
              borderRadius: "24px",
              border: "1px solid #EEEEEE",
              position: "relative",
              overflow: "hidden",
              textAlign: "center"
            }}>
              <Particles quantity={60} color="#E8180A" size={0.6} />

              <div style={{ position: "relative", zIndex: 1 }}>
                <div style={{ fontSize: "12px", color: "#6B7280", letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: "16px", fontWeight: 800 }}>Worker Trust Signal</div>
                <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "140px", fontWeight: 900, color: "#1A1A2E", lineHeight: 1 }}>
                  0.{trustScoreCount}
                </h1>
                <Badge type="active">AUTO-APPROVED PAYOUTS</Badge>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px", maxWidth: "800px", margin: "64px auto 0", textAlign: "left" }}>
                  {[
                    { label: "GPS SIGNAL", score: 0.90 },
                    { label: "CELL TOWER", score: 0.95 },
                    { label: "MOTION SENSOR", score: 0.88 },
                    { label: "PLATFORM SYNC", score: 0.92 },
                    { label: "ZONE PRESENCE", score: 1.00 },
                    { label: "CLUSTER CHECK", score: 1.00 },
                  ].map((item, i) => (
                    <div key={i}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                        <span style={{ fontSize: "11px", color: "#6B7280", fontWeight: 800, letterSpacing: "0.05em" }}>{item.label}</span>
                        <span style={{ fontSize: "12px", color: "#1A1A2E", fontWeight: 900 }}>{(item.score * 100).toFixed(0)}%</span>
                      </div>
                      <div style={{ height: "6px", background: "#F3F4F6", borderRadius: "99px", overflow: "hidden" }}>
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${item.score * 100}%` }}
                          transition={{ duration: 1, delay: i * 0.1 }}
                          style={{ height: "100%", background: "#00D084" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightCard>

            {/* Step 2 — New Score Explainer Section */}
            <div style={{ marginTop: "40px" }}>
              <h2 style={{ fontWeight: 800, fontSize: "20px", marginBottom: "20px", color: "#1A1A2E" }}>What Does My Score Mean?</h2>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                {[
                  {
                    range: "0.75 – 1.0",
                    color: "#00D084",
                    status: "Auto-Approved",
                    desc: "Payout sent immediately",
                    img: IMG_A
                  },
                  {
                    range: "0.50 – 0.74",
                    color: "#FFB800",
                    status: "Soft Review",
                    desc: "Payout after 3-hour hold",
                    img: "https://images.unsplash.com/photo-1604156425963-9be03f86a428?w=800"
                  },
                  {
                    range: "0.25 – 0.49",
                    color: "#E8180A",
                    status: "Manual Review",
                    desc: "Human review within 24h · appeal available",
                    img: IMG_D
                  },
                  {
                    range: "0.00 – 0.24",
                    color: "#6B7280",
                    status: "Blocked",
                    desc: "Claim rejected · account flagged",
                    img: IMG_E
                  },
                ].map((c, i) => (
                  <div key={i} style={{
                    background: "white",
                    borderRadius: "12px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column"
                  }}>
                    <div style={{
                      height: "140px",
                      backgroundImage: `url(${c.img})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      position: "relative"
                    }}>
                      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.35)" }} />
                      <div style={{
                        position: "absolute",
                        bottom: "16px",
                        left: "16px",
                        fontSize: "22px",
                        fontWeight: 900,
                        color: c.color,
                        fontFamily: "'Barlow Condensed', sans-serif"
                      }}>
                        {c.range}
                      </div>
                    </div>
                    <div style={{ padding: "20px" }}>
                      <div style={{ fontSize: "16px", fontWeight: 700, color: "#1A1A2E", marginBottom: "4px" }}>{c.status}</div>
                      <div style={{ fontSize: "13px", color: "#6B7280" }}>{c.desc}</div>
                      <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
                        <button style={{
                          flex: 1,
                          background: "#1A1A2E",
                          color: "white",
                          border: "none",
                          padding: "8px 16px",
                          borderRadius: "6px",
                          fontSize: "12px",
                          fontWeight: 700,
                          cursor: "pointer"
                        }}>
                          Learn More
                        </button>
                        <button style={{
                          flex: 1,
                          background: "transparent",
                          color: "#1A1A2E",
                          border: "1px solid #1A1A2E",
                          padding: "8px 16px",
                          borderRadius: "6px",
                          fontSize: "12px",
                          fontWeight: 700,
                          cursor: "pointer"
                        }}>
                          See Example
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{
                marginTop: "24px",
                background: "rgba(0,208,132,0.1)",
                border: "1px solid rgba(0,208,132,0.2)",
                borderRadius: "10px",
                padding: "16px",
                color: "#00D084",
                fontSize: "14px",
                display: "flex",
                alignItems: "center",
                gap: "8px"
              }}>
                <CheckCircle size={16} />
                <span>You are verified ✓ — Your account has a strong trust history. GPS, cell tower, and motion data consistently match during your claimed shifts. No flags in 8 weeks.</span>
              </div>
            </div>
          </motion.div>
        );
      case "Profile":
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <SpotlightCard style={{ maxWidth: "700px", padding: "40px", borderRadius: "16px", border: "1px solid #EEEEEE" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "32px" }}>
                {[
                  { label: "Full Name", val: "Ravi Kumar", icon: User },
                  { icon: Wallet, label: "UPI ID", val: "••••••@upi" },
                  { icon: MapPin, label: "City", val: "Bengaluru" },
                  { icon: MapPin, label: "Zone/Pin Code", val: "560034" },
                ].map((field, i) => (
                  <div key={i}>
                    <label style={{ display: "block", fontSize: "11px", color: "#6B7280", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "8px", fontWeight: 800 }}>{field.label}</label>
                    <div style={{ position: "relative" }}>
                      <input
                        type="text"
                        defaultValue={field.val}
                        style={{
                          width: "100%",
                          background: "#F9FAFB",
                          border: "1px solid #E5E7EB",
                          padding: "14px 14px 14px 40px",
                          color: "#1A1A2E",
                          fontSize: "15px",
                          borderRadius: "8px",
                          outline: "none"
                        }}
                      />
                      <field.icon size={16} color="#6B7280" style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }} />
                    </div>
                  </div>
                ))}
              </div>
              <InteractiveHoverButton
                style={{ background: "#E8180A", color: "#fff", border: "none" }}
              >
                Save Changes
              </InteractiveHoverButton>
            </SpotlightCard>

            {/* Step 3 — Notification Preferences */}
            <div>
              <h2 style={{ fontWeight: 800, fontSize: "18px", marginTop: "32px", marginBottom: "16px", color: "#1A1A2E" }}>Notification Preferences</h2>
              <div style={{ maxWidth: "700px", background: "white", borderRadius: "16px", border: "1px solid #EEEEEE", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                {[
                  { title: "SMS Notifications", desc: "Receive payout & trigger alerts via SMS", state: notificationSms, set: setNotificationSms },
                  { title: "App Notifications", desc: "Push alerts when coverage events occur", state: notificationApp, set: setNotificationApp },
                  { title: "Weekly Summary", desc: "SMS summary every Sunday of your week's coverage", state: notificationWeekly, set: setNotificationWeekly }
                ].map((row, i, arr) => (
                  <div key={i} style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "24px",
                    borderBottom: i === arr.length - 1 ? "none" : "1px solid #EEEEEE"
                  }}>
                    <div>
                      <div style={{ fontSize: "15px", fontWeight: 700, color: "#1A1A2E" }}>{row.title}</div>
                      <div style={{ fontSize: "13px", color: "#6B7280" }}>{row.desc}</div>
                    </div>
                    <Toggle checked={row.state} onChange={row.set} />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        );
      case "Coverage":
        return (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "32px" }}>
              <SpotlightCard style={{ padding: "28px", borderRadius: "16px", border: "1px solid #EEEEEE" }}>
                <h3 style={{ fontSize: "12px", color: "#6B7280", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "24px", fontWeight: 800 }}>Premium Breakdown</h3>
                {[
                  { label: "Standard plan (weather + AQI + bandh)", value: "₹89" },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: "18px", fontSize: "15px" }}>
                    <span style={{ color: "#6B7280", fontWeight: 500 }}>{item.label}</span>
                    <span style={{ color: "#1A1A2E", fontWeight: 700 }}>{item.value}</span>
                  </div>
                ))}
                <div style={{ height: "1px", background: "#EEEEEE", margin: "20px 0" }} />
                <div style={{ display: "flex", justifyContent: "space-between", color: "#E8180A", fontWeight: 900, fontSize: "18px" }}>
                  <span>Total Weekly Premium</span>
                  <span>₹89</span>
                </div>
              </SpotlightCard>
              <SpotlightCard style={{ padding: "28px", borderRadius: "16px", border: "1px solid #EEEEEE" }}>
                <h3 style={{ fontSize: "12px", color: "#6B7280", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "24px", fontWeight: 800 }}>Coverage Limits</h3>
                {[
                  { label: "Max daily payout (Standard)", value: "₹500 / day" },
                  { label: "Rain Trigger (Min)", value: "35mm/hr" },
                  { label: "AQI Trigger (Min)", value: "400 AQI" },
                ].map((item, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", marginBottom: "18px", fontSize: "15px" }}>
                    <span style={{ color: "#6B7280", fontWeight: 500 }}>{item.label}</span>
                    <span style={{ color: "#1A1A2E", fontWeight: 700 }}>{item.value}</span>
                  </div>
                ))}
              </SpotlightCard>
            </div>
          </motion.div>
        );
      default:
        return <div style={{ color: "#6B7280", textAlign: "center", paddingTop: "100px" }}>Section under construction</div>;
    }
  };

  return (
    <div style={{ display: "flex", height: "100vh", background: "#F5F6FA", color: "#1A1A2E", overflow: "hidden" }}>
      {/* Sidebar — Modern Dark Aesthetic */}
      <div
        style={{
          width: "260px",
          background: "#080808",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          zIndex: 20
        }}
      >
        <div style={{ padding: "32px 24px" }}>
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "22px", letterSpacing: "2px", textTransform: "uppercase", color: "#ffffff" }}>
              GIG SHIELD
            </span>
            <div style={{ width: "14px", height: "14px", background: "#E8180A", clipPath: "polygon(0 0, 100% 50%, 0 100%)" }} />
          </div>
        </div>

        <div style={{ flex: 1, paddingTop: "8px" }}>
          <SidebarItem index={0} icon={Home} label="Home" active={activeTab === "Home"} onClick={() => setActiveTab("Home")} />
          <SidebarItem index={1} icon={Zap} label="Triggers" active={activeTab === "Triggers"} onClick={() => setActiveTab("Triggers")} />
          <SidebarItem index={2} icon={Wallet} label="Payouts" active={activeTab === "Payouts"} onClick={() => setActiveTab("Payouts")} />
          <SidebarItem index={3} icon={Shield} label="Coverage" active={activeTab === "Coverage"} onClick={() => setActiveTab("Coverage")} />
          <SidebarItem index={4} icon={Lock} label="Trust Score" active={activeTab === "Trust Score"} onClick={() => setActiveTab("Trust Score")} />
          <SidebarItem index={5} icon={User} label="Profile" active={activeTab === "Profile"} onClick={() => setActiveTab("Profile")} />
        </div>

        {/* Dock QUICK ACTIONS */}
        <div style={{ padding: "16px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <Dock direction="middle">
            <DockIcon onClick={() => setActiveTab("Home")}>
              <Home size={16} color="white" />
            </DockIcon>
            <DockIcon onClick={() => setActiveTab("Triggers")}>
              <Zap size={16} color="white" />
            </DockIcon>
            <DockIcon onClick={() => setActiveTab("Payouts")}>
              <Wallet size={16} color="white" />
            </DockIcon>
          </Dock>
        </div>

        {/* User Info & Logout at Bottom */}
        <div style={{ padding: "24px", borderTop: "1px solid rgba(255,255,255,0.08)", background: "#0a0a0a" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <div style={{
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              background: "#1a1a1a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "18px",
              border: "1px solid rgba(255,255,255,0.05)",
              color: "#fff"
            }}>
              <User size={20} />
            </div>
            <div>
              <div style={{ fontSize: "14px", fontWeight: 800, color: "#ffffff" }}>Ravi Kumar</div>
              <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", fontWeight: 600 }}>Blinkit · Koramangala, Bengaluru</div>
            </div>
          </div>

          <button
            onClick={onLogout}
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "transparent",
              fontSize: "13px",
              color: "#ffffff",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              fontWeight: 700,
              transition: "all 0.2s"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#E8180A";
              e.currentTarget.style.borderColor = "#E8180A";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
            }}
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>
        {/* Header Bar */}
        <header
          style={{
            height: "64px",
            background: "#ffffff",
            borderBottom: "1px solid #EEEEEE",
            padding: "0 56px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            sticky: "top",
            zIndex: 10,
            flexShrink: 0
          }}
        >
          <div style={{ fontSize: "20px", fontWeight: 900, fontFamily: "'Barlow Condensed'", color: "#1A1A2E", textTransform: "uppercase", letterSpacing: "1px" }}>
            {activeTab}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            <div style={{ position: "relative", cursor: "pointer" }}>
              <Bell size={20} color="#6B7280" />
              <div style={{ position: "absolute", top: "-2px", right: "-2px", width: "10px", height: "10px", borderRadius: "50%", background: "#E8180A", border: "2px solid #fff" }} />
            </div>

            <InteractiveHoverButton
              style={{ background: "#E8180A", color: "#fff", border: "none" }}
            >
              Renew Coverage
            </InteractiveHoverButton>
          </div>
        </header>

        <main style={{ flex: 1, padding: "32px 56px", overflowY: "auto" }}>
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
