import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

interface LoadingScreenProps {
  onComplete: () => void;
}

const words = ["Protect", "Automate", "Get Paid"];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const onCompleteRef = useRef(onComplete);
  const finishedRef = useRef(false);

  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    onCompleteRef.current();
  };

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const wordInterval = setInterval(() => {
      setIndex((prev) => {
        if (prev < words.length - 1) return prev + 1;
        clearInterval(wordInterval);
        return prev;
      });
    }, 900);

    let start: number | null = null;
    const duration = 2700;
    let rafId = 0;

    const animate = (timestamp: number) => {
      if (!start) start = timestamp;
      const elapsed = timestamp - start;
      const nextProgress = Math.min((elapsed / duration) * 100, 100);
      setProgress(nextProgress);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(animate);
      } else {
        setTimeout(finish, 400);
      }
    };

    rafId = requestAnimationFrame(animate);

    const maxWait = window.setTimeout(finish, 6000);

    return () => {
      clearInterval(wordInterval);
      cancelAnimationFrame(rafId);
      clearTimeout(maxWait);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        background: "#0a0a0a",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* ELEMENT 1 — Top Left Label */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        style={{
          position: "absolute",
          top: "32px",
          left: "32px",
          color: "#888888",
          fontSize: "12px",
          textTransform: "uppercase",
          letterSpacing: "0.3em",
          fontWeight: 600,
        }}
      >
        GigShield
      </motion.div>

      {/* ELEMENT 2 — Center Rotating Words */}
      <div style={{ height: "120px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <AnimatePresence mode="wait">
          <motion.span
            key={words[index]}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            style={{
              fontSize: "clamp(2.5rem, 8vw, 4.5rem)",
              fontFamily: "'Instrument Serif', serif",
              fontStyle: "italic",
              color: "rgba(245,245,245,0.8)",
            }}
          >
            {words[index]}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* ELEMENT 3 — Bottom Right Counter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        style={{
          position: "absolute",
          bottom: "48px",
          right: "48px",
          fontSize: "clamp(3.5rem, 12vw, 8rem)",
          fontFamily: "'Instrument Serif', serif",
          color: "#f5f5f5",
          fontVariantNumeric: "tabular-nums",
          lineHeight: 1,
        }}
      >
        {Math.floor(progress).toString().padStart(3, "0")}
      </motion.div>

      {/* ELEMENT 4 — Progress Bar Bottom Edge */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: "rgba(31,31,31,0.5)",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progress}%`,
            background: "linear-gradient(90deg, #E8180A 0%, #FF5C1A 100%)",
            boxShadow: "0 0 8px rgba(232,24,10,0.4)",
            transition: "width 0.1s linear",
          }}
        />
      </div>
    </motion.div>
  );
}
