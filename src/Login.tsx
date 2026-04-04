import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const PHONE_REGEX = /^[6-9]\d{9}$/;

interface LoginProps {
  onSuccess: () => void;
  onBack: () => void;
  onRegister: () => void;
}

export default function Login({ onSuccess, onBack, onRegister }: LoginProps) {
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [toast, setToast] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [resendIn, setResendIn] = useState(30);
  const [canResend, setCanResend] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const otpSubmitFired = useRef(false);

  useEffect(() => {
    if (step !== "otp") return;
    setResendIn(30);
    setCanResend(false);
    const t = window.setInterval(() => {
      setResendIn((s) => {
        if (s <= 1) {
          window.clearInterval(t);
          setCanResend(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [step]);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/g, "").slice(0, 10);
    setPhone(val);
    setPhoneError("");
  };

  const continuePhone = () => {
    if (!PHONE_REGEX.test(phone)) {
      setPhoneError("Enter a valid 10-digit Indian mobile number.");
      return;
    }
    const last4 = phone.slice(-4);
    setToast(
      `Demo mode: no SMS is sent to +91 …${last4}. This build has no SMS gateway — use any 6 digits below (or tap “Fill demo OTP”).`
    );
    setStep("otp");
    setOtp(["", "", "", "", "", ""]);
    otpSubmitFired.current = false;
    setSubmitting(false);
    setTimeout(() => otpRefs.current[0]?.focus(), 100);
  };

  const fillDemoOtp = () => {
    const demo = ["1", "2", "3", "4", "5", "6"];
    setOtp(demo);
  };

  const handleOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...otp];
    next[index] = digit;
    setOtp(next);
    if (digit && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  useEffect(() => {
    const full = otp.join("");
    if (full.length < 6) {
      otpSubmitFired.current = false;
      setSubmitting(false);
      return;
    }
    if (otpSubmitFired.current) return;
    otpSubmitFired.current = true;
    setSubmitting(true);
    const t = window.setTimeout(() => onSuccess(), 1200);
    return () => window.clearTimeout(t);
  }, [otp, onSuccess]);

  const handleResend = () => {
    if (!canResend) return;
    const last4 = phone.slice(-4);
    setToast(
      `Demo mode: still no real SMS to +91 …${last4}. Enter any 6 digits or use “Fill demo OTP”.`
    );
    setResendIn(30);
    setCanResend(false);
  };

  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw", overflow: "hidden" }}>

      <div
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
        <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
          <span
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontWeight: 900,
              fontSize: "20px",
              letterSpacing: "3px",
              textTransform: "uppercase",
              color: "#080808",
            }}
          >
            GIG SHIELD
          </span>
          <div
            style={{
              width: "12px",
              height: "12px",
              background: "#E8180A",
              clipPath: "polygon(0 0, 100% 50%, 0 100%)",
              flexShrink: 0,
            }}
          />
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
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
          }}
        >
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{ width: "100%", maxWidth: "440px" }}
          >
            <h1
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 900,
                fontSize: "clamp(44px, 5.5vw, 64px)",
                color: "#080808",
                textTransform: "uppercase",
                letterSpacing: "-0.01em",
                lineHeight: 0.95,
                margin: "0 0 12px 0",
              }}
            >
              Welcome back.
            </h1>

            <p
              style={{
                fontSize: "15px",
                color: "#666",
                fontWeight: 400,
                lineHeight: 1.5,
                margin: "0 0 48px 0",
              }}
            >
              {step === "phone"
                ? "Enter your phone number to continue."
                : "Enter any 6 digits — this demo does not send SMS."}
            </p>

            {toast && (
              <div
                style={{
                  marginBottom: "20px",
                  padding: "12px 14px",
                  background: "#fffbeb",
                  border: "1px solid #fde68a",
                  color: "#92400e",
                  fontSize: "13px",
                  lineHeight: 1.5,
                  borderRadius: "4px",
                }}
              >
                {toast}
              </div>
            )}

            <AnimatePresence mode="wait">
              {step === "phone" && (
                <motion.div
                  key="phone"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div style={{ marginBottom: "36px" }}>
                    <label
                      style={{
                        display: "block",
                        fontFamily: "monospace",
                        fontSize: "11px",
                        color: "#999",
                        letterSpacing: "0.14em",
                        marginBottom: "12px",
                        textTransform: "uppercase",
                      }}
                    >
                      Phone Number
                    </label>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        borderBottom: "1.5px solid #e0e0e0",
                        paddingBottom: "14px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "17px",
                          color: "#080808",
                          fontWeight: 600,
                          paddingRight: "14px",
                          borderRight: "1.5px solid #e0e0e0",
                          marginRight: "14px",
                          lineHeight: 1,
                          fontFamily: "'Barlow', sans-serif",
                        }}
                      >
                        +91
                      </span>
                      <input
                        type="tel"
                        value={phone}
                        onChange={handlePhoneChange}
                        placeholder="98765 43210"
                        maxLength={10}
                        style={{
                          border: "none",
                          outline: "none",
                          fontSize: "17px",
                          color: "#080808",
                          background: "transparent",
                          flex: 1,
                          fontFamily: "'Barlow', sans-serif",
                          letterSpacing: "0.02em",
                        }}
                      />
                    </div>
                    {phoneError && (
                      <p style={{ color: "#E8180A", fontSize: "13px", marginTop: "10px" }}>{phoneError}</p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={continuePhone}
                    style={{
                      width: "100%",
                      background: "#080808",
                      color: "#fff",
                      border: "none",
                      padding: "18px",
                      fontFamily: "'Barlow Condensed', sans-serif",
                      fontWeight: 900,
                      fontSize: "17px",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                      borderRadius: 0,
                    }}
                  >
                    Continue →
                  </button>
                </motion.div>
              )}

              {step === "otp" && (
                <motion.div
                  key="otp"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div style={{ marginBottom: "28px" }}>
                    <label
                      style={{
                        display: "block",
                        fontFamily: "monospace",
                        fontSize: "11px",
                        color: "#999",
                        letterSpacing: "0.14em",
                        marginBottom: "14px",
                        textTransform: "uppercase",
                      }}
                    >
                      Enter OTP
                    </label>
                    <button
                      type="button"
                      onClick={fillDemoOtp}
                      disabled={submitting}
                      style={{
                        marginBottom: "14px",
                        padding: "8px 14px",
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "#E8180A",
                        background: "rgba(232,24,10,0.08)",
                        border: "1px solid rgba(232,24,10,0.35)",
                        cursor: submitting ? "default" : "pointer",
                        fontFamily: "'Barlow', sans-serif",
                      }}
                    >
                      Fill demo OTP (123456)
                    </button>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                      {otp.map((digit, i) => (
                        <input
                          key={i}
                          ref={(el) => {
                            otpRefs.current[i] = el;
                          }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleOtpChange(i, e.target.value)}
                          onKeyDown={(e) => handleOtpKeyDown(i, e)}
                          disabled={submitting}
                          style={{
                            width: "52px",
                            height: "60px",
                            border: "1.5px solid #e0e0e0",
                            borderRadius: 0,
                            fontSize: "26px",
                            textAlign: "center",
                            fontFamily: "'Barlow Condensed', sans-serif",
                            fontWeight: 700,
                            color: "#080808",
                            outline: "none",
                            background: "#fff",
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {submitting && (
                    <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                        style={{
                          width: "22px",
                          height: "22px",
                          border: "3px solid #eee",
                          borderTopColor: "#E8180A",
                          borderRadius: "50%",
                        }}
                      />
                      <span style={{ fontSize: "14px", color: "#666" }}>Signing you in…</span>
                    </div>
                  )}

                  <p style={{ fontSize: "13px", color: "#666", marginBottom: "16px" }}>
                    {canResend ? (
                      <button
                        type="button"
                        onClick={handleResend}
                        style={{
                          background: "none",
                          border: "none",
                          color: "#E8180A",
                          cursor: "pointer",
                          fontWeight: 600,
                          padding: 0,
                          fontSize: "inherit",
                          fontFamily: "'Barlow', sans-serif",
                        }}
                      >
                        Resend OTP
                      </button>
                    ) : (
                      <>Resend OTP in {resendIn}s</>
                    )}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {step === "phone" && (
              <p
                style={{
                  marginTop: "22px",
                  fontSize: "14px",
                  color: "#666",
                  textAlign: "center",
                  fontFamily: "'Barlow', sans-serif",
                }}
              >
                Don&apos;t have an account?{" "}
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    onRegister();
                  }}
                  style={{
                    color: "#E8180A",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  Get Covered →
                </a>
              </p>
            )}
          </motion.div>
        </div>
      </div>

      <div
        style={{
          width: "52%",
          position: "relative",
          overflow: "hidden",
          background: "#111",
        }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            position: "absolute",
            top: 0,
            left: 0,
          }}
        >
          <source src="/PRELOADER.mp4" type="video/mp4" />
        </video>
      </div>

    </div>
  );
}
