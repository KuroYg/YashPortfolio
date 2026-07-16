import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Calendar, Briefcase } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Timeline() {
  const containerRef = useRef(null);
  
  // Track scroll progress of the timeline section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section ref={containerRef} id="timeline" style={{ minHeight: "100vh", position: "relative" }}>
      <div className="section-header">
        <span className="section-label">CHRONOLOGICAL READOUT</span>
        <h2 className="section-title text-gradient">Engineering Journey</h2>
        <p className="section-desc">
          A log of my professional milestones, corporate IT internship experience, and academic milestones in data science.
        </p>
      </div>

      <div style={{ position: "relative", maxWidth: "800px", margin: "40px auto 0 auto", padding: "20px 0" }}>
        {/* Central timeline line track */}
        <div
          style={{
            position: "absolute",
            left: "20px",
            top: 0,
            bottom: 0,
            width: "2px",
            background: "var(--border-color)",
            zIndex: 1
          }}
        />

        {/* Scroll Progress line drawing */}
        <motion.div
          style={{
            position: "absolute",
            left: "20px",
            top: 0,
            bottom: 0,
            width: "2px",
            background: "linear-gradient(to bottom, var(--primary), var(--secondary))",
            scaleY,
            transformOrigin: "top",
            zIndex: 2,
            boxShadow: "0 0 10px var(--primary)"
          }}
        />

        {/* Timeline Items list */}
        <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
          {portfolioData.timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: "relative",
                paddingLeft: "60px",
                zIndex: 5
              }}
            >
              {/* Timeline bubble node indicator */}
              <div
                style={{
                  position: "absolute",
                  left: "11px",
                  top: "6px",
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  background: "var(--bg-darker)",
                  border: "2px solid var(--secondary)",
                  boxShadow: "0 0 8px var(--secondary-glow)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  zIndex: 10
                }}
              >
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--primary)" }} />
              </div>

              {/* Milestone Details Card */}
              <div 
                className="glass glass-hover interactive" 
                style={{ 
                  padding: "24px 30px", 
                  border: "1px solid var(--border-color)" 
                }}
              >
                {/* Meta header details */}
                <div 
                  style={{ 
                    display: "flex", 
                    flexWrap: "wrap", 
                    justifyContent: "space-between", 
                    alignItems: "center", 
                    gap: "10px",
                    marginBottom: "12px",
                    fontFamily: "var(--font-mono)"
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--secondary)", fontSize: "0.75rem", fontWeight: 600 }}>
                    <Briefcase size={12} />
                    <span>{item.company.toUpperCase()}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--text-muted)", fontSize: "0.75rem" }}>
                    <Calendar size={12} />
                    <span>{item.year}</span>
                  </div>
                </div>

                <h3 style={{ fontSize: "1.25rem", fontWeight: 600, color: "var(--text-primary)", marginBottom: "8px" }}>
                  {item.role}
                </h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.6 }}>
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
