import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Cpu, Shield, Globe, Award } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function About() {
  const containerRef = useRef(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  // Get color gradient for skills based on index or level
  const getSkillGlow = (index) => {
    const glows = [
      "rgba(168, 85, 247, 0.2)", // purple
      "rgba(0, 242, 254, 0.2)",  // cyan
      "rgba(236, 72, 153, 0.2)"   // pink
    ];
    return glows[index % glows.length];
  };

  const getSkillBorder = (index) => {
    const borders = [
      "rgba(168, 85, 247, 0.4)",
      "rgba(0, 242, 254, 0.4)",
      "rgba(236, 72, 153, 0.4)"
    ];
    return borders[index % borders.length];
  };

  const getSkillText = (index) => {
    const textColors = [
      "var(--primary)",
      "var(--secondary)",
      "var(--accent)"
    ];
    return textColors[index % textColors.length];
  };

  return (
    <section id="about" style={{ minHeight: "100vh" }}>
      <div className="section-header">
        <span className="section-label">CREATIVE BIO</span>
        <h2 className="section-title text-gradient">About & Skills</h2>
        <p className="section-desc">
          Integrating data science analytics with scalable backend logic and interactive gameplay elements to build high-performance applications.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "40px",
          width: "100%",
          alignItems: "start"
        }}
      >
        {/* Left Side: Bio text & stats details */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          style={{ display: "flex", flexDirection: "column", gap: "24px" }}
        >
          <motion.div variants={cardVariants} className="glass" style={{ padding: "30px" }}>
            <h3 style={{ fontSize: "1.4rem", fontWeight: 600, marginBottom: "16px", color: "var(--text-primary)" }}>
              Core Directives
            </h3>
            <p style={{ color: "var(--text-secondary)", lineHeight: 1.7, fontSize: "0.95rem", marginBottom: "20px" }}>
              {portfolioData.personalInfo.bio}
            </p>
            <p style={{ color: "var(--text-secondary)", lineHeight: 1.7, fontSize: "0.95rem" }}>
              I believe software shouldn't just be functional—it should be an immersive experience. Whether modeling time-series sales forecasts in Python, writing optimized relational SQL transactions, or scripting gameplay parameters in Unreal Engine, I build solutions with computational precision and fluid UX.
            </p>
          </motion.div>

          <motion.div
            variants={cardVariants}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "16px"
            }}
          >
            <div className="glass" style={{ padding: "20px", display: "flex", gap: "12px", alignItems: "center" }}>
              <Cpu size={24} color="var(--secondary)" />
              <div>
                <h4 style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-primary)" }}>Backend Logic</h4>
                <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "2px" }}>Clean, robust code</p>
              </div>
            </div>
            <div className="glass" style={{ padding: "20px", display: "flex", gap: "12px", alignItems: "center" }}>
              <Shield size={24} color="var(--primary)" />
              <div>
                <h4 style={{ fontSize: "0.9rem", fontWeight: 600, color: "var(--text-primary)" }}>Data Analytics</h4>
                <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "2px" }}>Predictive modeling</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Side: Skill Bubble Matrix (Draggable Orbit) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          style={{ display: "flex", flexDirection: "column", gap: "16px" }}
        >
          <div className="glass" style={{ padding: "24px" }}>
            <h3 style={{ fontSize: "1.2rem", fontWeight: 600, marginBottom: "8px", color: "var(--text-primary)" }}>
              Orbital Skills Matrix
            </h3>
            <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "20px" }}>
              Drag the elements around to test momentum physics inside the container.
            </p>

            <div
              ref={containerRef}
              style={{
                width: "100%",
                height: "360px",
                position: "relative",
                background: "var(--bg-darker)",
                borderRadius: "12px",
                border: "1px dashed var(--border-color)",
                overflow: "hidden",
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                alignContent: "center",
                justifyContent: "center",
                padding: "20px"
              }}
            >
              {portfolioData.skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  drag
                  dragConstraints={containerRef}
                  dragElastic={0.5}
                  whileDrag={{ scale: 1.15, zIndex: 100 }}
                  whileHover={{ scale: 1.08 }}
                  style={{
                    padding: "10px 18px",
                    background: "var(--bg-card)",
                    border: `1px solid ${getSkillBorder(index)}`,
                    borderRadius: "24px",
                    boxShadow: `0 0 10px ${getSkillGlow(index)}`,
                    color: "var(--text-primary)",
                    fontSize: "0.8rem",
                    fontWeight: 500,
                    fontFamily: "var(--font-mono)",
                    cursor: "grab",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    height: "40px"
                  }}
                  className="interactive draggable"
                >
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      backgroundColor: getSkillText(index),
                      boxShadow: `0 0 8px ${getSkillText(index)}`
                    }}
                  />
                  {skill.name}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
