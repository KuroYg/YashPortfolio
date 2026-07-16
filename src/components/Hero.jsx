import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Cpu, Gamepad2 } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function Hero() {
  const { scrollY } = useScroll();
  
  // Parallax scroll effects
  const textY = useTransform(scrollY, [0, 500], [0, 150]);
  const circleY = useTransform(scrollY, [0, 500], [0, -100]);
  const bgY = useTransform(scrollY, [0, 500], [0, 80]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="hero" style={{ minHeight: "100vh", position: "relative" }}>
      {/* Decorative Parallax Background Grid Highlight */}
      <motion.div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          translateX: "-50%",
          translateY: "-50%",
          width: "600px",
          height: "600px",
          background: "radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, transparent 70%)",
          zIndex: 0,
          y: bgY
        }}
      />

      <div style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", gap: "24px" }}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={{ y: textY, opacity }}
        >
          {/* Subheading Badge */}
          <motion.div 
            variants={itemVariants}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "6px 14px",
              background: "rgba(255, 255, 255, 0.03)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "20px",
              marginBottom: "16px"
            }}
          >
            <Cpu size={12} className="float-slow" style={{ color: "var(--secondary)" }} />
            <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: "1.5px", color: "var(--secondary)" }}>
              PLAYER_1 // BOOT_INITIALIZED
            </span>
          </motion.div>

          {/* Hero Name / Title */}
          <motion.h1
            variants={itemVariants}
            style={{
              fontSize: "clamp(3rem, 7vw, 6rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 0.95,
              marginBottom: "16px"
            }}
          >
            Hi, I'm <span className="text-gradient">{portfolioData.personalInfo.name}</span>
          </motion.h1>

          {/* Core Tagline */}
          <motion.h2
            variants={itemVariants}
            style={{
              fontSize: "clamp(1.5rem, 3.5vw, 3rem)",
              fontWeight: 500,
              color: "var(--text-secondary)",
              letterSpacing: "-0.01em",
              maxWidth: "800px",
              marginBottom: "24px"
            }}
          >
            {portfolioData.personalInfo.title}
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            style={{
              fontSize: "clamp(1rem, 1.2vw, 1.25rem)",
              color: "var(--text-muted)",
              maxWidth: "600px",
              lineHeight: 1.6,
              marginBottom: "40px"
            }}
          >
            {portfolioData.personalInfo.subtitle}
          </motion.p>

          {/* Action buttons */}
          <motion.div variants={itemVariants} style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <a href="#sandbox" className="glow-btn">
              <span>GRAVITY SANDBOX</span>
            </a>
            <a href="#projects" className="glow-btn glow-btn-cyan">
              <span>EXPLORE WORK</span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Center Orbiting Sphere Graphic (Interactive visual) */}
      <motion.div
        style={{
          position: "absolute",
          right: "10%",
          top: "35%",
          width: "min(350px, 30vw)",
          height: "min(350px, 30vw)",
          zIndex: 1,
          y: circleY,
          opacity
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.7, scale: 1 }}
        transition={{ delay: 0.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="nav-links-container" // Hides on mobile using nav media query logic, or custom style
      >
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Rotating Outer Gyro Ring */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: "50%",
              border: "1.5px dashed rgba(0, 242, 254, 0.5)",
              boxShadow: "0 0 30px rgba(0, 242, 254, 0.15)",
              animation: "spin 25s linear infinite"
            }}
          />
          
          {/* Secondary Rotating Outer Ring (Dashed Purple) */}
          <div
            style={{
              position: "absolute",
              inset: "-10px",
              borderRadius: "50%",
              border: "1px dashed rgba(168, 85, 247, 0.3)",
              animation: "spin 35s linear infinite reverse"
            }}
          />

          {/* Fixed Outer ring intersecting */}
          <div
            style={{
              position: "absolute",
              top: "-10%",
              bottom: "-10%",
              left: "48%",
              right: "48%",
              border: "1px solid rgba(168, 85, 247, 0.2)",
              borderRadius: "50%",
              transform: "rotate(45deg)",
              boxShadow: "0 0 15px rgba(168, 85, 247, 0.05)"
            }}
          />

          {/* Central circular profile frame */}
          <div
            style={{
              position: "absolute",
              inset: "15px",
              borderRadius: "50%",
              overflow: "hidden",
              border: "2px solid rgba(0, 242, 254, 0.4)",
              boxShadow: "0 0 30px rgba(0, 242, 254, 0.25)",
              background: "var(--bg-darker)"
            }}
          >
            <img 
              src="/profile.jpeg" 
              alt="Yash Gaur Profile" 
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "contrast(1.05) brightness(0.95)",
                opacity: 0.85
              }}
            />
            {/* Holographic scanner scan-line overlay */}
            <div 
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background: "linear-gradient(rgba(0, 242, 254, 0) 50%, rgba(0, 242, 254, 0.1) 50%)",
                backgroundSize: "100% 4px",
                pointerEvents: "none"
              }}
            />
          </div>

          {/* Drifting bubble core */}
          <motion.div
            animate={{
              y: [0, -15, 0],
              x: [0, 10, 0],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            style={{
              position: "absolute",
              width: "30px",
              height: "30px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #00f2fe 0%, #a855f7 100%)",
              left: "15%",
              top: "15%",
              boxShadow: "0 0 20px rgba(0, 242, 254, 0.4)",
              zIndex: 5
            }}
          />
        </div>
      </motion.div>

      {/* Floating stats metrics block */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        style={{
          marginTop: "auto",
          zIndex: 2,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "24px",
          width: "100%",
          maxWidth: "800px",
          paddingTop: "40px",
          borderTop: "1px solid var(--border-color)"
        }}
      >
        {portfolioData.personalInfo.stats.map((stat, i) => (
          <div key={i}>
            <div style={{ fontSize: "2rem", fontWeight: 700, color: "var(--text-primary)" }}>{stat.value}</div>
            <div style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "1px", marginTop: "4px" }}>{stat.label}</div>
          </div>
        ))}
      </motion.div>

      {/* Bottom Scroll indicator */}
      <div 
        style={{
          position: "absolute",
          bottom: "30px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
          opacity: 0.5,
          pointerEvents: "none"
        }}
      >
        <span style={{ fontSize: "0.65rem", fontFamily: "var(--font-mono)", letterSpacing: "2px", textTransform: "uppercase" }}>SCROLL FLIGHT</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={14} color="var(--primary)" />
        </motion.div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
}
