import React from "react";
import { motion } from "framer-motion";
import { Compass, Sparkles, AlertOctagon, HelpCircle } from "lucide-react";

export default function GravityWidget({ gravityMode, setGravityMode }) {
  const modes = [
    {
      id: "zero",
      label: "Zero-G",
      icon: Sparkles,
      color: "var(--primary)",
      desc: "Weightless drift, random floating particle motion."
    },
    {
      id: "normal",
      label: "Normal",
      icon: Compass,
      color: "var(--secondary)",
      desc: "Standard drag, physics elements drop downwards."
    },
    {
      id: "anti",
      label: "Anti-G",
      icon: HelpCircle,
      color: "var(--accent)",
      desc: "Negative mass, scroll triggers upward propulsion."
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 1, duration: 0.6 }}
      style={{
        position: "fixed",
        bottom: "30px",
        right: "30px",
        zIndex: 1000,
        maxWidth: "280px",
      }}
      className="interactive"
    >
      <div className="glass" style={{ padding: "16px", border: "1px solid var(--border-color)" }}>
        {/* Widget Header */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
          <div 
            style={{ 
              width: "8px", 
              height: "8px", 
              borderRadius: "50%", 
              backgroundColor: gravityMode === "zero" ? "var(--primary)" : gravityMode === "normal" ? "var(--secondary)" : "var(--accent)",
              boxShadow: `0 0 10px ${gravityMode === "zero" ? "var(--primary)" : gravityMode === "normal" ? "var(--secondary)" : "var(--accent)"}`,
              transition: "all 0.3s"
            }} 
          />
          <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "1px", color: "var(--text-secondary)" }}>
            GRAVITY AMPLITUDE
          </span>
        </div>

        {/* Buttons Grid */}
        <div style={{ display: "flex", gap: "8px" }}>
          {modes.map((m) => {
            const Icon = m.icon;
            const isActive = gravityMode === m.id;

            return (
              <button
                key={m.id}
                onClick={() => setGravityMode(m.id)}
                title={m.desc}
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  padding: "10px 4px",
                  background: isActive ? "var(--border-color-hover)" : "transparent",
                  border: `1px solid ${isActive ? m.color : "var(--border-color)"}`,
                  borderRadius: "8px",
                  color: isActive ? "var(--text-primary)" : "var(--text-muted)",
                  fontSize: "0.7rem",
                  fontWeight: "600",
                  fontFamily: "var(--font-mono)",
                  cursor: "none",
                  transition: "var(--transition-smooth)",
                  boxShadow: isActive ? `0 0 15px ${m.color}25` : "none"
                }}
              >
                <Icon size={16} color={isActive ? m.color : "var(--text-muted)"} />
                {m.label}
              </button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
