import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Cpu, Sparkles, Database, Gamepad2 } from "lucide-react";

export default function GravitySandbox({ gravityMode = "zero" }) {
  const containerRef = useRef(null);

  const sandboxItems = [
    { id: "analytics", label: "Python & Analytics", mass: "4.8kg", icon: Cpu, desc: "Pandas, NumPy, Prophet and predictive modeling data flows." },
    { id: "db", label: "Database Systems", mass: "3.6kg", icon: Database, desc: "Structured SQL, normalized tables, and SQLAlchemy ORM transactions." },
    { id: "web", label: "Interactive Web UIs", mass: "1.8kg", icon: Sparkles, desc: "Responsive HTML5/CSS3 and React dashboard components." },
    { id: "game", label: "Game Engineering", mass: "5.5kg", icon: Gamepad2, desc: "Unreal Engine 4 physics systems, C++ logic triggers, and Blueprint pipelines." }
  ];

  // Map gravityMode to animation properties
  const getFloatingParams = (idIndex) => {
    switch (gravityMode) {
      case "normal":
        // Dropped state (resting at the bottom)
        return {
          y: 200,
          rotate: (idIndex - 1.5) * 5,
          scale: 0.95,
          boxShadow: "0 4px 10px rgba(0, 0, 0, 0.4)",
          transition: { type: "spring", stiffness: 100, damping: 15 }
        };
      case "anti":
        // Floating at the top
        return {
          y: -150 + Math.sin(idIndex) * 20,
          rotate: (idIndex - 1.5) * -4,
          scale: 1.02,
          boxShadow: "0 15px 30px rgba(0, 242, 254, 0.15)",
          transition: {
            y: {
              duration: 2 + idIndex * 0.5,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            },
            rotate: {
              duration: 3 + idIndex * 0.5,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            }
          }
        };
      case "zero":
      default:
        // Floating weightlessly in the center
        return {
          y: [10, -30, 10],
          x: [idIndex * 5, -idIndex * 5, idIndex * 5],
          rotate: [idIndex * 2, -idIndex * 2, idIndex * 2],
          scale: 1,
          boxShadow: "0 10px 25px rgba(168, 85, 247, 0.1)",
          transition: {
            duration: 4 + idIndex * 1,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }
        };
    }
  };

  return (
    <section id="sandbox" style={{ position: "relative", minHeight: "90vh" }}>
      <div className="section-header">
        <span className="section-label">SIMULATION WORKSPACE</span>
        <h2 className="section-title text-gradient-cyan">Gravity Sandbox</h2>
        <p className="section-desc">
          Interact with my engineering principles. Try dragging them around or changing the gravity parameters in the dashboard widget below to modify their mass weights.
        </p>
      </div>

      {/* Sandbox Container Area */}
      <div
        ref={containerRef}
        className="glass"
        style={{
          width: "100%",
          height: "450px",
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "1px solid var(--border-color)",
          background: "var(--bg-dark)",
          boxShadow: "inset 0 0 50px rgba(168, 85, 247, 0.05)"
        }}
      >
        {/* Interior Sandbox coordinate grids */}
        <div className="sandbox-dots" />

        {/* Dynamic gravity indicator line */}
        <div
          style={{
            position: "absolute",
            left: "40px",
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
            opacity: 0.3
          }}
        >
          <span style={{ fontSize: "0.6rem", fontFamily: "var(--font-mono)", writingMode: "vertical-rl", textTransform: "uppercase", letterSpacing: "2px" }}>
            Z-AXIS AMPLITUDE
          </span>
          <div style={{ width: "2px", height: "100px", background: "linear-gradient(to bottom, transparent, var(--secondary), transparent)" }} />
        </div>

        {/* Draggable items */}
        <div
          style={{
            display: "flex",
            gap: "24px",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            width: "80%",
            zIndex: 10
          }}
        >
          {sandboxItems.map((item, index) => {
            const Icon = item.icon;
            
            return (
              <motion.div
                key={item.id}
                drag
                dragConstraints={containerRef}
                dragElastic={0.4}
                dragTransition={{ bounceStiffness: 200, bounceDamping: 20 }}
                animate={getFloatingParams(index)}
                whileDrag={{ scale: 1.1, cursor: "grabbing", boxShadow: "0 20px 40px rgba(168,85,247,0.3)" }}
                className="glass glass-hover draggable interactive"
                style={{
                  width: "220px",
                  padding: "20px",
                  cursor: "grab",
                  border: "1px solid var(--border-color)",
                  userSelect: "none"
                }}
              >
                {/* Header card info */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                  <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "var(--primary-glow)", display: "flex", alignItems: "center", justifyCenter: "center", justifyContent: "center" }}>
                    <Icon size={16} color="var(--primary)" />
                  </div>
                  <span style={{ fontSize: "0.65rem", fontFamily: "var(--font-mono)", color: "var(--secondary)" }}>
                    {item.mass}
                  </span>
                </div>

                <h3 style={{ fontSize: "1.1rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "4px" }}>{item.label}</h3>
                <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", lineHeight: "1.4" }}>{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
