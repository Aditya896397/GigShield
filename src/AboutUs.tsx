import React, { useLayoutEffect } from "react";
import { motion } from "motion/react";
import { ChevronLeft } from "lucide-react";

interface AboutUsProps {
  onBack: () => void;
  onGetStarted: () => void;
}

const sectionLabelStyle: React.CSSProperties = {
  fontFamily: "'Barlow Condensed', sans-serif",
  fontSize: "12px",
  fontWeight: 700,
  letterSpacing: "0.28em",
  textTransform: "uppercase",
  color: "#E8180A",
  marginBottom: 12,
};

export default function AboutUs({ onBack, onGetStarted }: AboutUsProps) {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#080808", color: "#fff", fontFamily: "'Barlow', sans-serif" }}>
      <button
        type="button"
        onClick={onBack}
        style={{
          position: "fixed",
          top: 24,
          left: 24,
          zIndex: 50,
          display: "flex",
          alignItems: "center",
          gap: 8,
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.12)",
          color: "#fff",
          padding: "10px 16px",
          borderRadius: 8,
          cursor: "pointer",
          fontSize: 14,
        }}
      >
        <ChevronLeft size={18} /> Back
      </button>

      {/* Hero */}
      <motion.section
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ padding: "120px 64px 56px", maxWidth: "920px" }}
      >
        <h1
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900,
            fontSize: "clamp(40px, 6vw, 64px)",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            marginBottom: 24,
          }}
        >
          <span style={{ display: "block" }}>When your shift breaks,</span>
          <span style={{ display: "block" }}>your pay doesn&apos;t have to.</span>
        </h1>
        <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.75)", lineHeight: 1.6, maxWidth: "640px" }}>
          GigShield is India&apos;s first parametric income insurance for delivery workers — automatic, instant, and built around your hustle.
        </p>
      </motion.section>

      {/* —— Our mission (separate section) —— */}
      <motion.section
        initial={{ opacity: 1, y: 0 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6 }}
        style={{
          padding: "48px 64px 80px",
          borderTop: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <p style={sectionLabelStyle}>Our mission</p>
        <h2
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900,
            fontSize: "clamp(26px, 4vw, 36px)",
            marginBottom: 32,
            maxWidth: "720px",
            lineHeight: 1.15,
          }}
        >
          Protect every shift — with data, not paperwork.
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 20,
            maxWidth: "1000px",
          }}
        >
          {[
            { stat: "2.8 Cr+", label: "Gig workers unprotected in India" },
            { stat: "< 2 min", label: "Average payout time via UPI" },
            { stat: "₹0", label: "Paperwork required" },
          ].map((c) => (
            <div
              key={c.label}
              style={{
                background: "#fff",
                color: "#111",
                borderRadius: 12,
                padding: "28px 24px",
                borderTop: "4px solid #E8180A",
              }}
            >
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "36px", fontWeight: 900, color: "#080808" }}>{c.stat}</div>
              <div style={{ fontSize: "14px", color: "#555", marginTop: 12, lineHeight: 1.5 }}>{c.label}</div>
            </div>
          ))}
        </div>
      </motion.section>

      {/* —— Product story (separate section) —— */}
      <motion.section
        initial={{ opacity: 1, y: 0 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6 }}
        style={{
          padding: "64px 64px 100px",
          maxWidth: "920px",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          background: "rgba(255,255,255,0.02)",
        }}
      >
        <p style={sectionLabelStyle}>Product story</p>
        <h2
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900,
            fontSize: "clamp(26px, 4vw, 36px)",
            marginBottom: 28,
            lineHeight: 1.15,
          }}
        >
          Insurance that finally speaks gig.
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <p style={{ fontSize: "17px", lineHeight: 1.75, color: "rgba(255,255,255,0.88)" }}>
            Millions of partners ride for Blinkit, Zepto, and Swiggy Instamart every day — but when rain, pollution, or a city-wide bandh wipes a shift, traditional cover rarely pays. GigShield exists to close that gap: we use live weather, AQI, civic, and road data for your zone, and when an agreed trigger fires, we pay automatically — no forms, no adjusters, no week-long waits.
          </p>
          <p style={{ fontSize: "17px", lineHeight: 1.75, color: "rgba(255,255,255,0.88)" }}>
            You choose a weekly plan, link UPI, and we watch your zone so you can keep earning. Parametric means the rules are objective: either the data hit the threshold or it didn&apos;t — so payouts stay fast, fair, and built for how you actually work.
          </p>
        </div>

        <h3
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900,
            fontSize: "22px",
            marginTop: 44,
            marginBottom: 20,
          }}
        >
          Why GigShield
        </h3>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {[
            "Triggers are objective real-time data, not claims",
            "Payouts land in your UPI within 2 minutes",
            "No forms, no agents, no waiting",
            "Covers weather, AQI, bandh, and road closures",
            "Plans from ₹49/week",
          ].map((line) => (
            <li key={line} style={{ display: "flex", gap: 12, marginBottom: 14, fontSize: "15px", color: "rgba(255,255,255,0.82)" }}>
              <span style={{ color: "#E8180A", fontWeight: 800 }}>—</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </motion.section>

      {/* CTA */}
      <motion.section
        initial={{ opacity: 1, y: 0 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6 }}
        style={{ padding: "80px 64px 120px", textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.08)" }}
      >
        <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "36px", marginBottom: 24 }}>
          Ready to protect your income?
        </h3>
        <button
          type="button"
          onClick={onGetStarted}
          style={{
            background: "#E8180A",
            color: "#fff",
            border: "none",
            padding: "16px 32px",
            fontSize: "15px",
            fontWeight: 800,
            cursor: "pointer",
            letterSpacing: "0.04em",
          }}
        >
          Get Started — ₹49/week
        </button>
      </motion.section>
    </div>
  );
}
