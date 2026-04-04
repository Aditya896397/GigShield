import * as React from "react";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export interface GradientCardProps {
  num: string;
  title: string;
  desc: string;
  imageUrl?: string;
  accent?: string;
}

const GradientCard = ({ num, title, desc, imageUrl, accent = "#E8180A" }: GradientCardProps) => {
  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      animate="rest"
      variants={{ rest: { scale: 1, y: 0 }, hover: { scale: 1.03, y: -6 } }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      style={{ height: "100%" }}
    >
      <div style={{
        position: "relative",
        background: "#F5F6FA",
        borderRadius: "20px",
        padding: "36px 32px",
        border: "1px solid #EEEEEE",
        overflow: "hidden",
        height: "100%",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transition: "box-shadow 0.3s ease",
        boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
      }}
        onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 16px 48px rgba(0,0,0,0.12)")}
        onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.04)")}
      >
        {/* Background image if provided */}
        {imageUrl && (
          <motion.img
            src={imageUrl}
            alt=""
            variants={{ rest: { scale: 1, rotate: 0, opacity: 0.12 }, hover: { scale: 1.1, rotate: 3, opacity: 0.2 } }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
            style={{
              position: "absolute",
              right: "-20%",
              bottom: "-20%",
              width: "65%",
              pointerEvents: "none",
            }}
          />
        )}

        {/* Top — number + red accent line */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
            <div style={{
              width: "36px",
              height: "2px",
              background: accent,
            }} />
            <span style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 900,
              fontSize: "13px",
              color: accent,
              letterSpacing: "0.15em",
              textTransform: "uppercase"
            }}>
              Step {num}
            </span>
          </div>

          {/* Giant faded number */}
          <div style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900,
            fontSize: "80px",
            color: "rgba(0,0,0,0.06)",
            lineHeight: 1,
            marginBottom: "16px",
            letterSpacing: "-2px",
            position: "relative",
            zIndex: 1
          }}>
            {num}
          </div>

          <h3 style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontWeight: 900,
            fontSize: "24px",
            color: "#080808",
            marginBottom: "12px",
            lineHeight: 1.2,
            position: "relative",
            zIndex: 1
          }}>
            {title}
          </h3>

          <p style={{
            fontFamily: "'Barlow', sans-serif",
            fontSize: "14px",
            color: "#666",
            lineHeight: 1.7,
            margin: 0,
            position: "relative",
            zIndex: 1
          }}>
            {desc}
          </p>
        </div>

        {/* Bottom — arrow CTA */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          marginTop: "28px",
          color: accent,
          fontSize: "13px",
          fontWeight: 700,
          fontFamily: "'Barlow', sans-serif",
          letterSpacing: "0.04em",
          position: "relative",
          zIndex: 1
        }}>
          Learn more <ArrowRight size={14} />
        </div>
      </div>
    </motion.div>
  );
};

export { GradientCard };
