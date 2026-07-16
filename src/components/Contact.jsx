import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle, Mail, MapPin, Terminal, XCircle } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle, sending, success, error
  const [emailError, setEmailError] = useState("");

  const validateEmail = (val) => {
    if (!val) {
      setEmailError("Email is required");
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(val)) {
      setEmailError("Please enter a valid email address (e.g. user@domain.com)");
      return false;
    }
    setEmailError("");
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const isEmailValid = validateEmail(form.email);
    if (!form.name || !form.email || !form.message) return;
    if (!isEmailValid) return;

    setStatus("sending");
    try {
      const response = await fetch("https://formsubmit.co/ajax/gauryash206@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: "website response",
          _captcha: "false"
        })
      });

      if (response.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 4000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
      }
    } catch (error) {
      console.error("Error sending email:", error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section id="contact" style={{ minHeight: "100vh", paddingBottom: "120px" }}>
      <div className="section-header">
        <span className="section-label">COMMUNICATIONS LINK</span>
        <h2 className="section-title text-gradient-purple">Initialize Contact</h2>
        <p className="section-desc">
          Ready to deploy a high-fidelity web experiment or discuss a core software architecture contract? Let's connect.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "40px",
          width: "100%",
          alignItems: "start",
          marginTop: "20px"
        }}
      >
        {/* Left column: Contact Info card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ display: "flex", flexDirection: "column", gap: "24px" }}
        >
          <div className="glass" style={{ padding: "30px", display: "flex", flexDirection: "column", gap: "24px" }}>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 600, color: "var(--text-primary)", display: "flex", alignItems: "center", gap: "8px" }}>
              <Terminal size={18} color="var(--primary)" />
              Metadata Readout
            </h3>
            
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(168, 85, 247, 0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Mail size={16} color="var(--primary)" />
              </div>
              <div>
                <span style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", display: "block" }}>EMAIL CONNECT</span>
                <a href={`mailto:${portfolioData.personalInfo.email}`} style={{ fontSize: "0.95rem", color: "var(--text-primary)", textDecoration: "none" }} className="interactive">
                  {portfolioData.personalInfo.email}
                </a>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(0, 242, 254, 0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <MapPin size={16} color="var(--secondary)" />
              </div>
              <div>
                <span style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", display: "block" }}>COORDINATE NODE</span>
                <span style={{ fontSize: "0.95rem", color: "var(--text-primary)" }}>
                  {portfolioData.personalInfo.location}
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right column: Interactive form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="glass" style={{ padding: "30px" }}>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              
              {/* Name field */}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-secondary)", textTransform: "uppercase" }}>
                  IDENTIFIER NAME
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  style={{
                    background: "var(--bg-darker)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "8px",
                    padding: "12px 16px",
                    color: "var(--text-primary)",
                    fontFamily: "var(--font-primary)",
                    fontSize: "0.9rem",
                    outline: "none",
                    transition: "var(--transition-smooth)"
                  }}
                  className="interactive"
                  onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border-color)")}
                />
              </div>

              {/* Email field */}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-secondary)", textTransform: "uppercase" }}>
                  ROUTING EMAIL
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => {
                    const val = e.target.value;
                    setForm({ ...form, email: val });
                    if (emailError) validateEmail(val);
                  }}
                  style={{
                    background: "var(--bg-darker)",
                    border: `1px solid ${emailError ? "#ef4444" : "var(--border-color)"}`,
                    borderRadius: "8px",
                    padding: "12px 16px",
                    color: "var(--text-primary)",
                    fontFamily: "var(--font-primary)",
                    fontSize: "0.9rem",
                    outline: "none",
                    transition: "var(--transition-smooth)"
                  }}
                  className="interactive"
                  onFocus={(e) => (e.target.style.borderColor = emailError ? "#ef4444" : "var(--primary)")}
                  onBlur={(e) => {
                    e.target.style.borderColor = emailError ? "#ef4444" : "var(--border-color)";
                    validateEmail(e.target.value);
                  }}
                />
                <AnimatePresence>
                  {emailError && (
                    <motion.span
                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                      animate={{ opacity: 1, height: "auto", marginTop: 4 }}
                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        fontSize: "0.75rem",
                        color: "#ef4444",
                        fontFamily: "var(--font-mono)",
                        overflow: "hidden"
                      }}
                    >
                      {emailError}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              {/* Message field */}
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <label style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-secondary)", textTransform: "uppercase" }}>
                  TRANSMISSION DATA
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  style={{
                    background: "var(--bg-darker)",
                    border: "1px solid var(--border-color)",
                    borderRadius: "8px",
                    padding: "12px 16px",
                    color: "var(--text-primary)",
                    fontFamily: "var(--font-primary)",
                    fontSize: "0.9rem",
                    outline: "none",
                    resize: "none",
                    transition: "var(--transition-smooth)"
                  }}
                  className="interactive"
                  onFocus={(e) => (e.target.style.borderColor = "var(--primary)")}
                  onBlur={(e) => (e.target.style.borderColor = "var(--border-color)")}
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={status === "sending"}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                  padding: "14px 28px",
                  background: status === "success" ? "rgba(34, 197, 94, 0.15)" : status === "error" ? "rgba(239, 68, 68, 0.15)" : "rgba(168, 85, 247, 0.1)",
                  border: `1px solid ${status === "success" ? "#22c55e" : status === "error" ? "#ef4444" : "rgba(168, 85, 247, 0.4)"}`,
                  borderRadius: "8px",
                  color: "var(--text-primary)",
                  fontFamily: "var(--font-mono)",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  cursor: status === "sending" ? "not-allowed" : "none",
                  transition: "var(--transition-bounce)"
                }}
                className="interactive"
              >
                {status === "sending" ? (
                  <span>TRANSMITTING...</span>
                ) : status === "success" ? (
                  <>
                    <CheckCircle size={16} color="#22c55e" />
                    <span>TRANSMITTED SUCCESSFULLY</span>
                  </>
                ) : status === "error" ? (
                  <>
                    <XCircle size={16} color="#ef4444" />
                    <span>TRANSMISSION FAILED</span>
                  </>
                ) : (
                  <>
                    <Send size={16} color="var(--primary)" />
                    <span>LAUNCH COMMUNICATION</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>

      {/* Mini footer dashboard information */}
      <div
        style={{
          position: "absolute",
          bottom: "30px",
          left: "8%",
          right: "8%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "1px solid var(--border-color)",
          paddingTop: "24px",
          fontSize: "0.75rem",
          fontFamily: "var(--font-mono)",
          color: "var(--text-muted)"
        }}
      >
        <span>STATUS: SYSTEM SECURE // XP LOGGED</span>
        <span>© {new Date().getFullYear()} YASH GAUR. ALL RIGHTS RESERVED.</span>
      </div>
    </section>
  );
}
