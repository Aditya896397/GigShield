import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import type { LucideIcon } from "lucide-react";
import {
  CloudRain,
  Waves,
  Wind,
  Eye,
  Zap,
  AlertTriangle,
  MapPin,
  Shield,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";
import AboutUs from "./AboutUs";
import HelpCentre from "./HelpCentre";
import PrivacyPolicy from "./PrivacyPolicy";
import LoadingScreen from "./components/LoadingScreen";
import LineWaves from "./components/LineWaves";
import { GradientCard } from "./components/ui/gradient-card";
import { openWhatsAppContact } from "./config/contact";

const IMG_RAIN_RIDER = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800";
const IMG_BIKE_CITY = "https://images.unsplash.com/photo-1571003123771-bd6a099e9c56?w=800";
const IMG_UPI = "https://images.unsplash.com/photo-1604156425963-9be03f86a428?w=800";
const IMG_RAIN_STREET = "https://images.unsplash.com/photo-1531219572328-a0171b4448a3?w=800";
const IMG_PORTRAIT = "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=800";

const PARAMETRIC_TRIGGERS: {
  name: string;
  threshold: string;
  payout: string;
  Icon: LucideIcon;
}[] = [
  { name: "Heavy Rainfall", threshold: ">35mm/hr", payout: "up to ₹500", Icon: CloudRain },
  { name: "Flood Alert", threshold: "IMD Orange/Red", payout: "full shift", Icon: Waves },
  { name: "Severe Pollution", threshold: "AQI >400", payout: "proportional", Icon: Wind },
  { name: "Dense Fog", threshold: "visibility <50m", payout: "50% payout", Icon: Eye },
  { name: "Cyclone/Storm", threshold: "wind >60 km/h", payout: "full shift", Icon: Zap },
  { name: "Bandh/Curfew", threshold: "verified via news API", payout: "up to ₹600", Icon: AlertTriangle },
  { name: "Major Event Blockage", threshold: "road closure >4hrs", payout: "50%", Icon: MapPin },
];

const reviews = [
  { name: "Ravi K.", handle: "Blinkit · Bengaluru", 
    body: "Got ₹300 in 90 minutes after the Koramangala flood. I didn't do anything — it just paid me.", 
    color: "#3B82F6" },
  { name: "Mohammed A.", handle: "Zepto · Delhi", 
    body: "Delhi AQI hit 450 and I got a payout the same day. Never thought insurance could work like this.", 
    color: "#F59E0B" },
  { name: "Priya S.", handle: "Swiggy Instamart · Pune", 
    body: "Sunday bandh wiped my best earning day. GigShield paid ₹464 before I even knew what happened.", 
    color: "#10B981" },
  { name: "Arjun M.", handle: "Blinkit · Mumbai", 
    body: "₹74 a week and I've already got back ₹600. Best money I've ever spent.", 
    color: "#8B5CF6" },
  { name: "Deepak R.", handle: "Zepto · Hyderabad", 
    body: "Heavy rain cancelled my entire evening shift. GigShield detected it automatically. Impressed.", 
    color: "#E8180A" },
  { name: "Sunita P.", handle: "Swiggy Instamart · Chennai", 
    body: "I was skeptical at first. Now I tell every delivery partner I know to sign up.", 
    color: "#EC4899" },
];

const ReviewCard = ({ name, handle, body, color }: any) => {
  return (
    <div style={{
       background: "white",
       borderRadius: "16px",
       padding: "20px",
       border: "1px solid #EEEEEE",
       boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
       width: "280px",
       flexShrink: 0
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          background: color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontSize: "16px",
          fontWeight: 800
        }}>
          {name[0]}
        </div>
        <div>
          <div style={{ fontSize: "15px", fontWeight: "bold", color: "black" }}>{name}</div>
          <div style={{ fontSize: "12px", color: "#6B7280" }}>{handle}</div>
        </div>
      </div>
      <div style={{ fontSize: "14px", color: "#444", lineHeight: 1.7, marginTop: "12px" }}>
        {body}
      </div>
    </div>
  );
};

function scrollToSection(id: string) {
  window.requestAnimationFrame(() => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

export default function App() {
  const [page, setPage] = useState<"home" | "login" | "register" | "dashboard" | "about" | "help" | "privacy">("home");
  const [isLoading, setIsLoading] = useState(true);

  if (page === "login")
    return (
      <Login
        onSuccess={() => setPage("dashboard")}
        onBack={() => setPage("home")}
        onRegister={() => setPage("register")}
      />
    );

  if (page === "register")
    return (
      <Register
        onSuccess={() => setPage("dashboard")}
        onBack={() => setPage("home")}
      />
    );

  if (page === "dashboard")
    return <Dashboard onLogout={() => setPage("home")} />;

  if (page === "about")
    return <AboutUs onBack={() => setPage("home")} onGetStarted={() => setPage("register")} />;

  if (page === "help") return <HelpCentre onBack={() => setPage("home")} />;

  if (page === "privacy") return <PrivacyPolicy onBack={() => setPage("home")} />;

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Do not hide this with opacity:0 while loading — LoadingScreen is a fixed overlay. Opacity 0 + failed overlay = blank page in some embedded browsers. */}
      <div style={{ minHeight: "100vh" }}>
        <div
          className="bg-white font-sans selection:bg-[#E8180A] selection:text-white"
          style={{ minHeight: "100vh" }}
        >
          {/* ── SECTION 1: HERO ── */}
          <section
            className="bg-[#080808] w-full flex flex-row items-center"
            style={{
              position: "relative",
              margin: "0 16px 16px 16px",
              borderRadius: "0 0 24px 24px",
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.1)",
              height: "96vh",
              width: "calc(100% - 32px)",
            }}
          >
            {/* LineWaves Background */}
            <div style={{
              position: "absolute",
              inset: 0,
              zIndex: 0,
              opacity: 0.15,
              pointerEvents: "none"
            }}>
              <LineWaves
                speed={0.3}
                color1="#E8180A"
                color2="#ffffff"
                color3="#E8180A"
                brightness={0.4}
                warpIntensity={0.8}
                innerLineCount={28}
                outerLineCount={32}
                rotation={-30}
                colorCycleSpeed={0.5}
                enableMouseInteraction={false}
              />
            </div>

            {/* Navbar — inside the hero box */}
            <nav
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "52px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                paddingLeft: "32px",
                paddingRight: "32px",
                background: "transparent",
                zIndex: 10,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span
                  style={{
                    color: "white",
                    fontFamily: "'Barlow Condensed', sans-serif",
                    fontWeight: 900,
                    fontSize: "22px",
                    letterSpacing: "3px",
                    textTransform: "uppercase",
                  }}
                >
                  GIG SHIELD
                </span>
                <div
                  style={{
                    width: "14px",
                    height: "14px",
                    background: "#E8180A",
                    clipPath: "polygon(0 0, 100% 50%, 0 100%)",
                    flexShrink: 0,
                  }}
                />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "40px", flexWrap: "wrap" }}>
                {(
                  [
                    { label: "About Us", onClick: () => setPage("about") },
                    { label: "How it Works?", onClick: () => scrollToSection("how-it-works") },
                    { label: "Triggers", onClick: () => scrollToSection("parametric-triggers") },
                    { label: "Pricing", onClick: () => scrollToSection("pricing") },
                    { label: "Log In", onClick: () => setPage("login") },
                    { label: "Contact Us", onClick: () => openWhatsAppContact() },
                  ] as const
                ).map((link) => (
                  <a
                    key={link.label}
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      link.onClick();
                    }}
                    style={{ color: "white", fontSize: "14px", fontWeight: 400, opacity: 0.85, cursor: "pointer" }}
                    className="hover:opacity-100 transition-opacity"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </nav>
            {/* Giant White Arrow — flush left, no gap */}
            <motion.div
              initial={{ x: -160, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              style={{
                flexShrink: 0,
                width: "38vw",
                height: "52vh",
                background: "white",
                clipPath: "polygon(0 15%, 70% 15%, 70% 0%, 100% 50%, 70% 100%, 70% 85%, 0 85%)",
                position: "relative",
                zIndex: 1
              }}
            />

            {/* Text block */}
            <motion.div
              initial={{ x: 60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{ paddingLeft: "2.5rem", flex: 1, position: "relative", zIndex: 1 }}
              className="flex flex-col"
            >
              <h1
                className="font-condensed font-black uppercase text-white"
                style={{
                  fontSize: "7.5vw",
                  lineHeight: 0.88,
                  letterSpacing: "-0.02em",
                }}
              >
                <span style={{ display: "block" }}>SHIFT</span>
                <span style={{ display: "block" }}>GOT WIPED?</span>
                <span style={{ display: "block" }}>
                  GET PAID ANYWAY<span style={{ color: "#E8180A" }}>.</span>
                </span>
              </h1>

              {/* CTA Buttons */}
              <motion.div
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.55 }}
                className="flex gap-3"
                style={{ marginTop: "2rem" }}
              >
                <button
                  onClick={() => setPage("login")}
                  className="text-white font-medium hover:opacity-80 transition-opacity"
                  style={{
                    background: "#E8180A",
                    fontSize: "13px",
                    padding: "10px 22px",
                    letterSpacing: "0.04em",
                  }}
                >
                  Log In
                </button>
                <button
                  onClick={() => setPage("register")}
                  className="text-white font-medium hover:opacity-80 transition-opacity"
                  style={{
                    background: "#E8180A",
                    fontSize: "13px",
                    padding: "10px 22px",
                    letterSpacing: "0.04em",
                  }}
                >
                  Get Covered →
                </button>
              </motion.div>
            </motion.div>

            {/* Descriptor — absolute top-right inside the box */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="font-light leading-[1.7] text-right"
              style={{
                position: "absolute",
                top: "50%",
                right: "48px",
                transform: "translateY(-80%)",
                fontSize: "13px",
                color: "rgba(255,255,255,0.6)",
                maxWidth: "180px",
                zIndex: 10,
                lineHeight: 1.7,
                fontWeight: 300,
                textAlign: "left",
              }}
            >

            </motion.p>
          </section>

          {/* ── MARQUEE STRIP (duplicated row + marquee-strip keyframes = seamless infinite scroll) ── */}
          <div
            style={{
              background: "#E8180A",
              overflow: "hidden",
              width: "100%",
              padding: "18px 0",
            }}
          >
            <div
              style={{
                display: "flex",
                width: "max-content",
                animation: "marquee-strip 45s linear infinite",
                willChange: "transform",
              }}
            >
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  style={{
                    display: "flex",
                    flexShrink: 0,
                    whiteSpace: "nowrap",
                    paddingRight: "64px",
                  }}
                  aria-hidden={dup === 1}
                >
                  <span
                    style={{
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 900,
                      fontSize: "28px",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "white",
                    }}
                  >
                    NO CLAIMS ✦ NO PAPERWORK ✦ INSTANT UPI PAYOUTS ✦ PROTECT YOUR INCOME ✦ BLINKIT · ZEPTO ·
                    SWIGGY INSTAMART ✦&nbsp;
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── SECTION 2: ABOUT ── */}
          <section
            className="w-full bg-white flex flex-row"
            style={{ minHeight: "100vh", padding: "80px 64px", position: "relative", alignItems: "center" }}
          >
            {/* Left — copy */}
            <motion.div
              initial={{ y: 16, opacity: 1 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7 }}
              style={{ flex: "0 0 52%", paddingRight: "64px" }}
            >
              <h2
                className="font-condensed font-black uppercase text-black"
                style={{ fontSize: "42px", lineHeight: 1.05, letterSpacing: "-0.01em", maxWidth: "480px" }}
              >
                GIGSHIELD IS INDIA'S FIRST PARAMETRIC INCOME INSURANCE PLATFORM
              </h2>

              <p
                style={{
                  fontFamily: "'Barlow', sans-serif",
                  fontWeight: 400,
                  fontSize: "20px",
                  color: "#222",
                  lineHeight: 1.5,
                  maxWidth: "460px",
                  marginTop: "20px",
                }}
              >
                The app that protects you with automatic payouts for disrupted delivery shifts
              </p>

              {/* Divider */}
              <div style={{ width: "420px", height: "1px", background: "#ddd", margin: "28px 0" }} />

              {/* Two-column small text */}
              <div style={{ display: "flex", gap: "32px", maxWidth: "460px" }}>
                <p
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontWeight: 400,
                    fontSize: "13px",
                    color: "#666",
                    lineHeight: 1.7,
                    flex: 1,
                  }}
                >
                  Automatic and environmentally smart, GigShield monitors your zone 24x7 and triggers payouts without you lifting a finger.
                </p>
                <p
                  style={{
                    fontFamily: "'Barlow', sans-serif",
                    fontWeight: 400,
                    fontSize: "13px",
                    color: "#666",
                    lineHeight: 1.7,
                    flex: 1,
                  }}
                >
                  You can now protect every shift automatically — rain, fog, AQI, bandh — GigShield has you covered wherever you deliver.
                </p>
              </div>

              <button
                onClick={() => setPage("register")}
                className="text-white font-medium hover:opacity-80 transition-opacity"
                style={{
                  background: "#E8180A",
                  fontSize: "13px",
                  padding: "11px 26px",
                  letterSpacing: "0.04em",
                  marginTop: "36px",
                }}
              >
                Discover More
              </button>
            </motion.div>

            {/* Right — phone mockups + red triangle accent */}
            <motion.div
              initial={{ x: 16, opacity: 1 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{
                flex: "0 0 48%",
                position: "relative",
                height: "540px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Red triangle accent — bottom right */}
              <div style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                width: "220px",
                height: "420px",
                background: "#E8180A",
                clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
                zIndex: 0,
              }} />

              {/* Back phone — with screen image */}
              <div style={{
                width: "210px",
                height: "420px",
                background: "#111",
                borderRadius: "32px",
                position: "absolute",
                right: "180px",
                bottom: "40px",
                zIndex: 1,
                transform: "rotate(-5deg)",
                boxShadow: "0 24px 60px rgba(0,0,0,0.18)",
                overflow: "hidden",
                border: "6px solid #222",
              }}>
                <img
                  src={IMG_RAIN_STREET}
                  alt="app screen"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    opacity: 0.85,
                  }}
                />
                {/* Screen overlay UI */}
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 100%)",
                }} />
                <div style={{
                  position: "absolute",
                  bottom: "20px",
                  left: "14px",
                  right: "14px",
                  background: "rgba(255,255,255,0.12)",
                  backdropFilter: "blur(8px)",
                  borderRadius: "10px",
                  padding: "10px 12px",
                }}>
                  <div style={{ fontSize: "9px", color: "rgba(255,255,255,0.7)", marginBottom: "4px" }}>COVERAGE ACTIVE</div>
                  <div style={{ fontSize: "13px", color: "white", fontWeight: 800, fontFamily: "'Barlow Condensed', sans-serif" }}>Koramangala · ₹89/wk</div>
                </div>
              </div>

              {/* Front phone — with screen image */}
              <div style={{
                width: "230px",
                height: "460px",
                background: "#111",
                borderRadius: "32px",
                position: "absolute",
                right: "60px",
                bottom: "30px",
                zIndex: 2,
                transform: "rotate(3deg)",
                boxShadow: "0 40px 100px rgba(0,0,0,0.28)",
                overflow: "hidden",
                border: "6px solid #1a1a1a",
              }}>
                <img
                  src={IMG_UPI}
                  alt="app screen"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    opacity: 0.9,
                  }}
                />
                <div style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.5) 100%)",
                }} />
                {/* Top notch */}
                <div style={{
                  position: "absolute",
                  top: "10px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "60px",
                  height: "6px",
                  background: "rgba(255,255,255,0.2)",
                  borderRadius: "3px",
                }} />
                {/* Payout card overlay */}
                <div style={{
                  position: "absolute",
                  top: "32px",
                  left: "12px",
                  right: "12px",
                  background: "rgba(0,0,0,0.6)",
                  backdropFilter: "blur(12px)",
                  borderRadius: "12px",
                  padding: "12px 14px",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}>
                  <div style={{ fontSize: "9px", color: "rgba(255,255,255,0.5)", marginBottom: "2px", letterSpacing: "0.1em" }}>PAYOUT SENT</div>
                  <div style={{ fontSize: "20px", color: "#00D084", fontWeight: 900, fontFamily: "'Barlow Condensed', sans-serif" }}>₹300.00</div>
                  <div style={{ fontSize: "9px", color: "rgba(255,255,255,0.4)", marginTop: "2px" }}>Heavy Rain · Koramangala · 2 hrs ago</div>
                </div>
                {/* Bottom status */}
                <div style={{
                  position: "absolute",
                  bottom: "20px",
                  left: "12px",
                  right: "12px",
                  display: "flex",
                  gap: "6px",
                }}>
                  <div style={{
                    flex: 1,
                    background: "rgba(232,24,10,0.85)",
                    borderRadius: "8px",
                    padding: "8px",
                    textAlign: "center",
                    fontSize: "9px",
                    color: "white",
                    fontWeight: 700,
                    letterSpacing: "0.05em",
                  }}>
                    RAIN ALERT ACTIVE
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* ── HOW IT WORKS ── */}
          <section
            id="how-it-works"
            style={{
            background: "white",
            padding: "80px 64px",
            overflow: "hidden"
          }}
          >
            {/* Top divider line */}
            <div style={{ width: "100%", height: "1px", background: "#EEEEEE", marginBottom: "48px" }} />

            {/* Label */}
            <p style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#E8180A",
              marginBottom: "16px"
            }}>
              HOW IT WORKS
            </p>

            {/* Heading + subtext row */}
            <div style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "80px",
              marginBottom: "56px"
            }}>
              <h2 style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 900,
                fontSize: "52px",
                lineHeight: 1.0,
                color: "#080808",
                margin: 0,
                flex: "0 0 auto",
                maxWidth: "360px"
              }}>
                Three steps.<br />Zero paperwork.
              </h2>
              <p style={{
                fontFamily: "'Barlow', sans-serif",
                fontSize: "16px",
                color: "#666",
                lineHeight: 1.7,
                maxWidth: "340px",
                marginTop: "8px"
              }}>
                GigShield runs silently in the background —
                no claims, no waiting, no stress.
              </p>
            </div>

            {/* 3 cards */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "20px",
              alignItems: "stretch"
            }}>
              <GradientCard
                num="01"
                title="Enroll Once"
                desc="Register with your phone, pick your platform (Blinkit/Zepto/Instamart), and pay your first week's premium via UPI. Takes under 3 minutes."
                imageUrl={IMG_PORTRAIT}
                accent="#E8180A"
              />
              <GradientCard
                num="02"
                title="Disruption Detected Automatically"
                desc="Our engine monitors IMD weather feeds, CPCB pollution data, and civic alert APIs 24×7 across your zone. No action needed from you."
                imageUrl={IMG_RAIN_RIDER}
                accent="#E8180A"
              />
              <GradientCard
                num="03"
                title="Money Hits Your UPI in 2 Hours"
                desc="Trigger fires → fraud engine validates your zone presence → AI calculates your lost earnings → payout sent. You get an SMS instantly."
                imageUrl={IMG_UPI}
                accent="#E8180A"
              />
            </div>

            {/* Bottom divider line */}
            <div style={{ width: "100%", height: "1px", background: "#EEEEEE", marginTop: "64px" }} />
          </section>

          <motion.section
            id="parametric-triggers"
            initial={{ opacity: 1, y: 0 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
            className="bg-white scroll-mt-4"
            style={{ padding: "80px 64px", color: "#111" }}
          >
            <h2
              className="font-condensed font-black uppercase"
              style={{ fontSize: "clamp(28px, 4vw, 40px)", marginBottom: "12px", color: "#111" }}
            >
              What Triggers Your Payout
            </h2>
            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "16px", color: "#444", maxWidth: "640px", marginBottom: "36px", lineHeight: 1.6 }}>
              Gig Shield monitors real-time data feeds — the moment a trigger fires, your payout is automatic.
            </p>

            {/* Desktop / tablet: table */}
            <div className="hidden sm:block overflow-x-auto rounded-lg border border-neutral-200 bg-white">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-neutral-200 bg-neutral-50">
                    <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-widest text-neutral-500" style={{ fontFamily: "'Barlow', sans-serif" }}>
                      Trigger
                    </th>
                    <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-widest text-neutral-500" style={{ fontFamily: "'Barlow', sans-serif" }}>
                      Threshold / signal
                    </th>
                    <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-widest text-neutral-500" style={{ fontFamily: "'Barlow', sans-serif" }}>
                      Payout
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {PARAMETRIC_TRIGGERS.map((t) => {
                    const Icon = t.Icon;
                    return (
                      <tr key={t.name} className="border-b border-neutral-100 last:border-b-0 hover:bg-neutral-50/80 transition-colors">
                        <td className="px-5 py-4 align-middle">
                          <div className="flex items-center gap-3">
                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#E8180A]/10">
                              <Icon size={18} color="#E8180A" strokeWidth={2.25} />
                            </span>
                            <span
                              className="font-black uppercase text-[#111] tracking-tight text-base sm:text-lg"
                              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                            >
                              {t.name}
                            </span>
                          </div>
                        </td>
                        <td
                          className="px-5 py-4 text-sm text-neutral-600 max-w-[220px]"
                          style={{ fontFamily: "'Barlow', sans-serif" }}
                        >
                          {t.threshold}
                        </td>
                        <td
                          className="px-5 py-4 text-sm font-bold text-[#E8180A]"
                          style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                        >
                          {t.payout}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile: card grid */}
            <div className="grid grid-cols-1 gap-3 sm:hidden">
              {PARAMETRIC_TRIGGERS.map((t) => {
                const Icon = t.Icon;
                return (
                  <div
                    key={t.name}
                    className="rounded-lg border border-neutral-200 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#E8180A]/10">
                        <Icon size={20} color="#E8180A" strokeWidth={2.25} />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div
                          className="font-black uppercase tracking-tight text-[#111] text-lg leading-tight"
                          style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
                        >
                          {t.name}
                        </div>
                        <p className="mt-2 text-sm text-neutral-600" style={{ fontFamily: "'Barlow', sans-serif" }}>
                          {t.threshold}
                        </p>
                        <p className="mt-2 text-sm font-bold text-[#E8180A]" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                          {t.payout}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.section>

          {/* ── PRICING ── */}
          <section
            id="pricing"
            className="scroll-mt-4 bg-white"
            style={{ padding: "80px 64px", borderTop: "1px solid #EEEEEE" }}
          >
            <p
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "#E8180A",
                marginBottom: "16px",
              }}
            >
              PRICING
            </p>
            <h2
              className="font-condensed font-black uppercase"
              style={{ fontSize: "clamp(32px, 4vw, 48px)", lineHeight: 1.05, color: "#080808", marginBottom: "12px" }}
            >
              Pick your weekly shield
            </h2>
            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: "16px", color: "#666", maxWidth: "560px", marginBottom: "40px", lineHeight: 1.6 }}>
              Simple weekly premiums — cancel anytime. Same plans you&apos;ll see when you register.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "20px",
                maxWidth: "1100px",
              }}
            >
              {[
                {
                  id: "basic",
                  title: "Basic",
                  price: "₹49/week",
                  line: "Weather triggers only",
                  cap: "up to ₹300/day",
                },
                {
                  id: "standard",
                  title: "Standard",
                  price: "₹89/week",
                  line: "Weather + AQI + Bandh",
                  cap: "up to ₹500/day",
                  popular: true,
                },
                {
                  id: "pro",
                  title: "Pro",
                  price: "₹149/week",
                  line: "All triggers",
                  cap: "up to ₹600/day",
                },
              ].map((p) => (
                <div
                  key={p.id}
                  style={{
                    position: "relative",
                    borderRadius: "12px",
                    border: "1px solid #e5e5e5",
                    padding: "24px",
                    background: "#fff",
                    boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                  }}
                >
                  {p.popular && (
                    <span
                      style={{
                        position: "absolute",
                        top: "16px",
                        right: "16px",
                        fontSize: "10px",
                        fontWeight: 800,
                        color: "#fff",
                        background: "#E8180A",
                        padding: "4px 8px",
                        borderRadius: "4px",
                        letterSpacing: "0.06em",
                      }}
                    >
                      POPULAR
                    </span>
                  )}
                  <div
                    style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "26px", fontWeight: 900, color: "#080808" }}
                  >
                    {p.title}
                  </div>
                  <div
                    style={{ fontSize: "22px", fontWeight: 800, color: "#E8180A", marginTop: "6px", fontFamily: "'Barlow Condensed', sans-serif" }}
                  >
                    {p.price}
                  </div>
                  <p style={{ fontSize: "14px", color: "#666", marginTop: "12px", lineHeight: 1.5, fontFamily: "'Barlow', sans-serif" }}>{p.line}</p>
                  <p style={{ fontSize: "13px", color: "#999", marginTop: "8px", fontFamily: "'Barlow', sans-serif" }}>{p.cap}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Testimonials Section */}
          <section style={{ background: "white", padding: "80px 0 80px 64px", overflow: "hidden" }}>
            <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "36px", color: "#1A1A2E", marginBottom: "8px" }}>
              What delivery partners say
            </h3>
            <p style={{ fontSize: "15px", color: "#666", marginBottom: "48px" }}>
              Real workers. Real payouts. No claims needed.
            </p>

            <style>{`
              @keyframes scrollLeft {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
              }
              @keyframes scrollRight {
                0% { transform: translateX(-50%); }
                100% { transform: translateX(0); }
              }
              .scroll-row {
                display: flex;
                gap: 16px;
                width: max-content;
              }
              .scroll-row-1 { animation: scrollLeft 30s linear infinite; }
              .scroll-row-2 { animation: scrollRight 35s linear infinite; }
              .scroll-row:hover { animation-play-state: paused; }
            `}</style>

            <div style={{ overflow: "hidden", marginBottom: "16px" }}>
              <div className="scroll-row scroll-row-1">
                {[...reviews, ...reviews].map((review, i) => (
                  <ReviewCard key={i} {...review} />
                ))}
              </div>
            </div>

            <div style={{ overflow: "hidden" }}>
              <div className="scroll-row scroll-row-2">
                {[...reviews, ...reviews].map((review, i) => (
                  <ReviewCard key={i} {...review} />
                ))}
              </div>
            </div>
          </section>

          <footer id="site-footer" className="bg-[#0d0d0d] border-t border-[#222] scroll-mt-4" style={{ padding: "60px 0 32px" }}>
            <div className="max-w-6xl mx-auto px-6 md:px-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-8">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Shield size={22} color="#E8180A" />
                    <span className="font-condensed font-black text-white text-2xl tracking-wide">GigShield</span>
                  </div>
                  <p className="text-sm text-gray-400 mb-6 max-w-xs">Income protection for India&apos;s delivery workforce.</p>
                  <div className="flex gap-4">
                    <button
                      type="button"
                      aria-label="Guidewire on X"
                      className="text-gray-400 hover:text-white transition-colors"
                      onClick={() =>
                        window.open("https://x.com/Guidewire_PandC", "_blank", "noopener,noreferrer")
                      }
                    >
                      <Twitter size={18} />
                    </button>
                    <button
                      type="button"
                      aria-label="Instagram"
                      className="text-gray-400 hover:text-white transition-colors"
                      onClick={() =>
                        window.open(
                          "https://www.instagram.com/insideguidewire?igsh=NWZpcGt1a2JhZThy",
                          "_blank",
                          "noopener,noreferrer",
                        )
                      }
                    >
                      <Instagram size={18} />
                    </button>
                    <button
                      type="button"
                      aria-label="LinkedIn"
                      className="text-gray-400 hover:text-white transition-colors"
                      onClick={() =>
                        window.open("https://www.linkedin.com/company/guidewire-software", "_blank", "noopener,noreferrer")
                      }
                    >
                      <Linkedin size={18} />
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#E8180A] mb-4">Product</p>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li><button type="button" className="hover:text-white text-left" onClick={() => scrollToSection("how-it-works")}>How It Works</button></li>
                    <li><button type="button" className="hover:text-white text-left" onClick={() => scrollToSection("parametric-triggers")}>Triggers</button></li>
                    <li><button type="button" className="hover:text-white text-left" onClick={() => scrollToSection("pricing")}>Pricing</button></li>
                    <li><button type="button" className="hover:text-white text-left" onClick={() => setPage("about")}>About Us</button></li>
                  </ul>
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#E8180A] mb-4">Support</p>
                  <ul className="space-y-2 text-sm text-gray-300">
                    <li><button type="button" className="hover:text-white text-left" onClick={() => setPage("help")}>Help Centre</button></li>
                    <li><button type="button" className="hover:text-white text-left" onClick={() => { window.location.href = "#"; }}>Claims</button></li>
                    <li><button type="button" className="hover:text-white text-left" onClick={() => openWhatsAppContact()}>Contact</button></li>
                    <li><button type="button" className="hover:text-white text-left" onClick={() => setPage("privacy")}>Privacy Policy</button></li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-[#222] mt-8 pt-6 flex flex-col sm:flex-row justify-between gap-4 text-sm text-gray-500">
                <span>© 2026 GigShield Technologies Pvt. Ltd. All rights reserved.</span>
                <span>Made with ❤ for India&apos;s gig workforce</span>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}
