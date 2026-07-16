import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Volume2, VolumeX, Shield, Sun, Moon, Compass, Key } from "lucide-react";

// Web Audio API Sound Synthesizer for GOW Style Sound Effects
const playSound = (type, mute) => {
  if (mute) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const now = ctx.currentTime;
    
    if (type === "hover") {
      // Wood-carved low-click frequency hum
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(120, now);
      osc.frequency.exponentialRampToValueAtTime(40, now + 0.12);
      
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.linearRampToValueAtTime(0.001, now + 0.12);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(now + 0.12);
    } else if (type === "click") {
      // Deep sub-bass thunderous drum impact + metallic chime resonance
      
      // 1. Drum Impact (Low tom boom)
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.frequency.setValueAtTime(80, now);
      osc1.frequency.exponentialRampToValueAtTime(10, now + 1.2);
      gain1.gain.setValueAtTime(0.9, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 1.2);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start();
      osc1.stop(now + 1.2);

      // 2. High-pitched Metal Bell Ring (Norse chime)
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      
      osc2.type = "sawtooth";
      osc2.frequency.setValueAtTime(440, now);
      osc2.frequency.setValueAtTime(554.37, now + 0.05); // major third interval
      osc2.frequency.setValueAtTime(659.25, now + 0.1);  // perfect fifth
      
      filter.type = "lowpass";
      filter.Q.setValueAtTime(4, now);
      filter.frequency.setValueAtTime(900, now);
      filter.frequency.exponentialRampToValueAtTime(100, now + 1.8);
      
      gain2.gain.setValueAtTime(0.18, now);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 2.0);
      
      osc2.connect(filter);
      filter.connect(gain2);
      gain2.connect(ctx.destination);
      
      osc2.start();
      osc2.stop(now + 2.0);
    } else if (type === "reveal") {
      // Atmospheric horn wind sound
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.linearRampToValueAtTime(165, now + 1.5);
      
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.4);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(now + 1.8);
    }
  } catch (err) {
    console.warn("Web Audio API not supported or blocked: ", err);
  }
};

const LORE_TIPS = [
  "REALM TIP: Yash Gaur is currently specializing in Data Science & Analytics at IIIT Sonepat.",
  "LORE: The Leviathan Axe was forged by Brok and Sindri to stand against the tyranny of Mjolnir.",
  "REALM TIP: Toggle between Midgard (Dark Mode) and Alfheim (Light Mode) from the menu options.",
  "REALM TIP: In Normal gravity, items fall downwards. In Zero-G, they float weightlessly.",
  "LORE: Kratos' shield, the Guardian Shield, was given to him by Faye on the night they met.",
  "REALM TIP: Establish live previews on Selected Works by hovering over the Vercel cards.",
  "LORE: The World Serpent, Jörmungandr, lies coiled around Midgard, waiting for Ragnarok."
];

const NORSE_RUNES = ["ᚠ", "ᚢ", "ᚦ", "ᚨ", "ᚱ", "ᚲ", "ᚷ", "ᚹ", "ᚺ", "ᚾ", "ᛁ", "ᛃ", "ᛇ", "ᛈ", "ᛉ", "ᛊ", "ᛏ", "ᛒ", "ᛗ", "ᛚ", "ᛜ", "ᛞ", "ᛟ"];

export default function GodOfWarMenu({ onEnterWebsite, isLightMode, onToggleTheme }) {
  const [showThemeSelection, setShowThemeSelection] = useState(true);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);
  const [menuActive, setMenuActive] = useState(false);
  const [closing, setClosing] = useState(false);
  const [muted, setMuted] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null); // 'realm' or 'metadata' or null

  const canvasRef = useRef(null);

  // 1. Loading Screen Progress simulation & Tips rotation
  useEffect(() => {
    if (!loading || showThemeSelection) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Random progress increments for a natural loading feel
        return Math.min(100, prev + Math.floor(Math.random() * 8) + 3);
      });
    }, 180);

    const tipInterval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % LORE_TIPS.length);
    }, 4500);

    return () => {
      clearInterval(interval);
      clearInterval(tipInterval);
    };
  }, [loading, showThemeSelection]);

  // 2. Ash/Embers Particle Canvas Effect (Cinematic GOW atmosphere)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animId;
    let particles = [];
    const maxParticles = 60;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);
    resize();

    class AshParticle {
      constructor() {
        this.reset();
        this.y = Math.random() * canvas.height;
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 20;
        this.size = Math.random() * 2.5 + 0.5;
        this.speedY = -(Math.random() * 1.2 + 0.4);
        this.speedX = (Math.random() - 0.5) * 0.6;
        this.opacity = Math.random() * 0.6 + 0.2;
        this.color = isLightMode 
          ? (Math.random() > 0.5 ? "rgba(74, 130, 150," : "rgba(196, 140, 59,") // Light blue / Sun gold
          : (Math.random() > 0.5 ? "rgba(239, 131, 38," : "rgba(255, 230, 160,"); // Amber embers
      }

      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        
        // Swaying motion
        this.speedX += (Math.random() - 0.5) * 0.05;
        
        if (this.y < -20 || this.x < -20 || this.x > canvas.width + 20) {
          this.reset();
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        
        // Ember glow
        ctx.shadowBlur = Math.random() > 0.8 ? 8 : 2;
        ctx.shadowColor = isLightMode ? "rgba(74, 130, 150, 0.8)" : "rgba(239, 131, 38, 0.8)";
        ctx.fillStyle = `${this.color}${this.opacity})`;
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      }
    }

    for (let i = 0; i < maxParticles; i++) {
      particles.push(new AshParticle());
    }

    const run = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animId = requestAnimationFrame(run);
    };
    run();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, [isLightMode]);

  const handleStartInteraction = () => {
    if (progress < 100) return;
    playSound("click", muted);
    playSound("reveal", muted);
    setLoading(false);
    setMenuActive(true);
  };

  const handleEnterPortfolio = () => {
    playSound("click", muted);
    setClosing(true);
    setTimeout(() => {
      onEnterWebsite();
    }, 1200); // matches transition duration
  };

  const handleNavigation = (id) => {
    playSound("click", muted);
    setClosing(true);
    setTimeout(() => {
      onEnterWebsite();
      // Scroll to target element
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 1200);
  };

  const handleSelectTheme = (isLight) => {
    playSound("click", muted);
    onToggleTheme(isLight);
    setShowThemeSelection(false);
  };

  return (
    <AnimatePresence>
      {!closing && (
        <motion.div
          id="gow-root"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            background: "var(--bg-menu-overlay, rgba(3, 2, 6, 0.85))",
            backdropFilter: "var(--glass-blur, blur(12px))",
            WebkitBackdropFilter: "var(--glass-blur, blur(12px))",
            overflow: "hidden",
            userSelect: "none",
            color: "var(--text-primary)",
            fontFamily: "'Cinzel', serif",
            transition: "background 0.8s ease, color 0.8s ease"
          }}
        >
          {/* Ash and Embers drifting in the background */}
          <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }} />

          {/* Vignette & cinematic fog shadows */}
          <div style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(circle, transparent 20%, var(--bg-darker) 100%)",
            pointerEvents: "none",
            zIndex: 2,
            transition: "background 0.8s ease"
          }} />

          {/* Controls: Mute button */}
          <div style={{ position: "absolute", top: "30px", right: "30px", zIndex: 10 }}>
            <button
              onClick={() => setMuted(!muted)}
              style={{
                background: "transparent",
                border: "none",
                color: "var(--secondary)",
                cursor: "pointer",
                padding: "8px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontFamily: "'Cinzel', serif",
                fontSize: "0.75rem",
                letterSpacing: "1.5px"
              }}
            >
              {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              <span>{muted ? "MUTED" : "SOUND ON"}</span>
            </button>
          </div>

          {/* ========================================================
              STATE 0: THEME SELECTOR PROMPT
             ======================================================== */}
          {showThemeSelection && (
            <div style={{
              position: "relative",
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "40px 5%",
              zIndex: 5
            }}>
              {/* Header */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                style={{ textAlign: "center", marginBottom: "45px" }}
              >
                <div style={{ fontSize: "0.9rem", letterSpacing: "8px", color: "var(--secondary)", marginBottom: "15px" }}>
                  ᛗᛁᛞᚷᚨᛱᛞ // THE GATEWAY CONDUIT
                </div>
                <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 3rem)", fontWeight: 800, letterSpacing: "4px", color: "var(--text-primary)" }}>
                  SELECT VISUAL PATHWAY
                </h2>
                <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", letterSpacing: "2.5px", marginTop: "12px", fontFamily: "var(--font-primary)" }}>
                  Would you like to view this in light mode or dark mode?
                </p>
              </motion.div>

              {/* Cards Grid */}
              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "40px",
                width: "100%",
                maxWidth: "760px",
                justifyContent: "center"
              }}>
                {/* Dark Mode Choice */}
                <motion.div
                  whileHover={{ scale: 1.04, translateY: -5 }}
                  onClick={() => handleSelectTheme(false)}
                  style={{
                    background: "rgba(14, 13, 18, 0.65)",
                    border: "2px solid rgba(239, 131, 38, 0.25)",
                    boxShadow: "0 0 25px rgba(239, 131, 38, 0.15)",
                    borderRadius: "20px",
                    padding: "40px 30px",
                    textAlign: "center",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "20px",
                    transition: "all 0.3s ease"
                  }}
                  className="theme-card-dark"
                >
                  <div style={{
                    width: "70px",
                    height: "70px",
                    borderRadius: "50%",
                    background: "rgba(239, 131, 38, 0.1)",
                    border: "1.5px solid #ef8326",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#ef8326"
                  }}>
                    <Moon size={32} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: "1.4rem", letterSpacing: "2px", color: "#f4f1ea", margin: 0 }}>DARK MODE</h3>
                    <span style={{ fontSize: "0.75rem", letterSpacing: "4px", color: "#ef8326", textTransform: "uppercase" }}>MIDGARD REALM</span>
                  </div>
                  <p style={{ fontSize: "0.8rem", color: "#bab5a6", fontFamily: "var(--font-primary)", lineHeight: 1.5 }}>
                    Immerse in the deep void, illuminated by Fire Amber and Norse Gold.
                  </p>
                </motion.div>

                {/* Light Mode Choice */}
                <motion.div
                  whileHover={{ scale: 1.04, translateY: -5 }}
                  onClick={() => handleSelectTheme(true)}
                  style={{
                    background: "rgba(255, 255, 255, 0.65)",
                    border: "2px solid rgba(74, 130, 150, 0.25)",
                    boxShadow: "0 0 25px rgba(74, 130, 150, 0.1)",
                    borderRadius: "20px",
                    padding: "40px 30px",
                    textAlign: "center",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "20px",
                    transition: "all 0.3s ease"
                  }}
                  className="theme-card-light"
                >
                  <div style={{
                    width: "70px",
                    height: "70px",
                    borderRadius: "50%",
                    background: "rgba(74, 130, 150, 0.1)",
                    border: "1.5px solid #4a8296",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#4a8296"
                  }}>
                    <Sun size={32} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: "1.4rem", letterSpacing: "2px", color: "#1c1a17", margin: 0 }}>LIGHT MODE</h3>
                    <span style={{ fontSize: "0.75rem", letterSpacing: "4px", color: "#4a8296", textTransform: "uppercase" }}>ALFHEIM REALM</span>
                  </div>
                  <p style={{ fontSize: "0.8rem", color: "#514a42", fontFamily: "var(--font-primary)", lineHeight: 1.5 }}>
                    Bask in the golden sunlight, guided by the Runic Blue of Alfheim.
                  </p>
                </motion.div>
              </div>
            </div>
          )}

          {/* ========================================================
              STATE 1: LOADING SCREEN
             ======================================================== */}
          {loading && !showThemeSelection && (
            <div style={{
              position: "relative",
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "80px 10% 60px 10%",
              zIndex: 5
            }}>
              {/* Top Norse Rune Header */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 0.6, y: 0 }}
                transition={{ duration: 1 }}
                style={{ fontSize: "1rem", letterSpacing: "8px", color: "var(--secondary)", textAlign: "center" }}
              >
                ᛗᛁᛞᚷᚨᛱᛞ // THE REALM GATEWAY
              </motion.div>

              {/* Central Pulsing Runic Compass (Vegvisir / Omega) */}
              <div 
                onClick={handleStartInteraction}
                style={{ 
                  position: "relative", 
                  width: "min(320px, 60vw)", 
                  height: "min(320px, 60vw)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: progress === 100 ? "pointer" : "default"
                }}
              >
                {/* Rotating Outer Runic Circle */}
                <motion.div
                  style={{
                    position: "absolute",
                    inset: 0,
                    border: "1.5px dashed var(--border-color)",
                    borderRadius: "50%"
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  style={{
                    position: "absolute",
                    inset: "15px",
                    border: "1px solid var(--border-color)",
                    borderRadius: "50%"
                  }}
                  animate={{ rotate: -360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                />

                {/* Central Omega / Compass Logo */}
                <motion.div
                  animate={progress === 100 ? { 
                    scale: [1, 1.05, 1],
                    filter: ["drop-shadow(0 0 8px var(--primary-glow))", "drop-shadow(0 0 25px var(--primary))", "drop-shadow(0 0 8px var(--primary-glow))"]
                  } : {
                    scale: 1,
                    filter: "drop-shadow(0 0 10px var(--secondary-glow))"
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                  style={{ zIndex: 3 }}
                >
                  <svg width="150" height="150" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Glowing Norse Runic Omega symbol */}
                    <path
                      d="M 50 140 C 35 140 25 155 35 165 C 45 175 165 175 165 165 C 175 155 165 140 150 140 C 150 140 142 140 138 128 C 160 110 170 80 155 55 C 140 30 100 20 75 40 C 50 60 45 90 62 128 C 58 140 50 140 50 140 Z"
                      stroke={progress === 100 ? "var(--primary)" : "var(--secondary)"}
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      fill="transparent"
                      style={{ transition: "stroke 1s" }}
                    />
                    {/* Inner compass details */}
                    <circle cx="100" cy="95" r="30" stroke="var(--secondary)" strokeWidth="1" strokeDasharray="3 3" opacity="0.5"/>
                    <line x1="100" y1="50" x2="100" y2="140" stroke="var(--secondary)" strokeWidth="1" opacity="0.3"/>
                    <line x1="50" y1="95" x2="150" y2="95" stroke="var(--secondary)" strokeWidth="1" opacity="0.3"/>
                  </svg>
                </motion.div>

                {/* Progress Ring loading filling */}
                <svg
                  style={{
                    position: "absolute",
                    inset: 0,
                    transform: "rotate(-90deg)"
                  }}
                  viewBox="0 0 100 100"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="47"
                    fill="transparent"
                    stroke="var(--border-color)"
                    strokeWidth="1.5"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="47"
                    fill="transparent"
                    stroke="var(--primary)"
                    strokeWidth="2.5"
                    strokeDasharray="295"
                    strokeDashoffset={295 - (295 * progress) / 100}
                    style={{ filter: "drop-shadow(0 0 6px var(--primary))" }}
                  />
                </svg>
              </div>

              {/* Progress counter & Tip Box */}
              <div style={{ width: "100%", maxWidth: "600px", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px" }}>
                <AnimatePresence mode="wait">
                  {progress < 100 ? (
                    <motion.div
                      key="loading-text"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 0.6 }}
                      exit={{ opacity: 0 }}
                      style={{ fontFamily: "'Cinzel', serif", fontSize: "0.8rem", letterSpacing: "2px", color: "var(--secondary)" }}
                    >
                      READING RUNIC DATA... {progress}%
                    </motion.div>
                  ) : (
                    <motion.div
                      key="prompt-text"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      style={{ 
                        fontFamily: "'Cinzel', serif", 
                        fontSize: "0.95rem", 
                        letterSpacing: "4px", 
                        color: "var(--primary)", 
                        fontWeight: 700,
                        cursor: "pointer",
                        textShadow: "0 0 10px var(--primary-glow)"
                      }}
                      onClick={handleStartInteraction}
                    >
                      [ CLICK TO AWAKEN REALM ]
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Progress bar */}
                <div style={{ width: "100%", height: "2px", background: "var(--border-color)", borderRadius: "2px", overflow: "hidden", position: "relative" }}>
                  <div style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg, var(--secondary), var(--primary))", transition: "width 0.2s ease-out" }} />
                </div>

                {/* Rotating Lore Tips box */}
                <div style={{ height: "45px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={tipIndex}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 0.5, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.5 }}
                      style={{
                        fontSize: "0.75rem",
                        color: "var(--text-secondary)",
                        textAlign: "center",
                        lineHeight: 1.5,
                        maxWidth: "480px",
                        letterSpacing: "1px"
                      }}
                    >
                      {LORE_TIPS[tipIndex]}
                    </motion.p>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================
              STATE 2: GOD OF WAR MAIN MENU
             ======================================================== */}
          {menuActive && !showThemeSelection && (
            <div style={{
              position: "relative",
              width: "100%",
              height: "100%",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              padding: "100px 8% 80px 8%",
              zIndex: 5
            }}>
              {/* Left Column: Menu list */}
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", borderLeft: "2px solid var(--border-color)", paddingLeft: "40px" }}>
                
                {/* Header Logo Name (Viking carve style) */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                  style={{ marginBottom: "60px" }}
                >
                  <h1 style={{ fontSize: "3rem", fontWeight: 900, letterSpacing: "4px", margin: 0, color: "var(--text-primary)", textShadow: "0 4px 10px rgba(0,0,0,0.5)" }}>
                    YASH GAUR
                  </h1>
                  <span style={{ fontSize: "0.8rem", color: "var(--primary)", letterSpacing: "6px", textTransform: "uppercase" }}>
                    Computer Science & Analytics
                  </span>
                </motion.div>

                {/* Submenu details view context overlay */}
                <div style={{ display: "flex", flexDirection: "column", gap: "16px", minHeight: "260px" }}>
                  {activeSubmenu === null && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                      {[
                        { label: "ENTER PORTFOLIO", action: handleEnterPortfolio },
                        { label: "REALM SELECT", action: () => { playSound("click", muted); setActiveSubmenu("realm"); } },
                        { label: isLightMode ? "ENTER DARK REALM (MIDGARD)" : "ENTER LIGHT REALM (ALFHEIM)", action: () => { playSound("click", muted); onToggleTheme(); } },
                        { label: "GATEWAY METADATA", action: () => { playSound("click", muted); setActiveSubmenu("metadata"); } }
                      ].map((item, index) => (
                        <motion.button
                          key={index}
                          onMouseEnter={() => playSound("hover", muted)}
                          onClick={item.action}
                          style={{
                            background: "transparent",
                            border: "none",
                            textAlign: "left",
                            fontSize: "1.2rem",
                            fontWeight: 700,
                            letterSpacing: "3px",
                            color: "var(--secondary)",
                            cursor: "pointer",
                            padding: "8px 0",
                            outline: "none",
                            width: "fit-content",
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                            transition: "color 0.2s"
                          }}
                          whileHover={{ scale: 1.03, color: "var(--primary)" }}
                          className="gow-menu-btn"
                        >
                          <span className="gow-rune-icon" style={{ opacity: 0, color: "var(--primary)", fontSize: "0.95rem" }}>ᚠ</span>
                          {item.label}
                        </motion.button>
                      ))}
                    </div>
                  )}

                  {/* SUBMENU: Realm Select (Section Jumps) */}
                  {activeSubmenu === "realm" && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      style={{ display: "flex", flexDirection: "column", gap: "12px" }}
                    >
                      <h3 style={{ fontSize: "0.8rem", letterSpacing: "3px", color: "var(--primary)", marginBottom: "10px" }}>
                        SELECT REALM DESTINATION
                      </h3>
                      {[
                        { label: "WELCOME NODE (MIDGARD)", target: "hero" },
                        { label: "GRAVITY SIMULATOR (VANAHEIM)", target: "sandbox" },
                        { label: "BIO & SKILLS (ALFHEIM)", target: "about" },
                        { label: "SELECTED WORKS (HELHEIM)", target: "projects" },
                        { label: "ENGINEERING JOURNEY (ASGARD)", target: "timeline" },
                        { label: "CONTACT ARCHITECTURE (JOTUNHEIM)", target: "contact" }
                      ].map((realm, index) => (
                        <motion.button
                          key={index}
                          onMouseEnter={() => playSound("hover", muted)}
                          onClick={() => handleNavigation(realm.target)}
                          style={{
                            background: "transparent",
                            border: "none",
                            textAlign: "left",
                            fontSize: "1.05rem",
                            fontWeight: 700,
                            letterSpacing: "2px",
                            color: "var(--secondary)",
                            cursor: "pointer",
                            outline: "none",
                            padding: "6px 0",
                            display: "flex",
                            alignItems: "center",
                            gap: "10px"
                          }}
                          whileHover={{ scale: 1.02, color: "var(--primary)" }}
                        >
                          <Compass size={12} strokeWidth={2.5} style={{ opacity: 0.7 }} />
                          {realm.label}
                        </motion.button>
                      ))}
                      <button
                        onClick={() => { playSound("click", muted); setActiveSubmenu(null); }}
                        style={{
                          background: "transparent",
                          border: "none",
                          color: "var(--text-muted)",
                          fontSize: "0.75rem",
                          letterSpacing: "2px",
                          fontWeight: 700,
                          cursor: "pointer",
                          marginTop: "20px",
                          textAlign: "left",
                          width: "fit-content",
                          outline: "none"
                        }}
                      >
                        &lt; RETURN TO ORIGIN
                      </button>
                    </motion.div>
                  )}

                  {/* SUBMENU: Gateway Metadata (Social Links) */}
                  {activeSubmenu === "metadata" && (
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      style={{ display: "flex", flexDirection: "column", gap: "16px" }}
                    >
                      <h3 style={{ fontSize: "0.8rem", letterSpacing: "3px", color: "var(--primary)", marginBottom: "10px" }}>
                        GATEWAY ACCESS CHANNELS
                      </h3>
                      {[
                        { label: "GITHUB ARCHIVE", url: "https://github.com/KuroYg" },
                        { label: "LINKEDIN CONNECTOR", url: "https://linkedin.com/in/yash-gaur-6a9580275" },
                        { label: "EMAIL TRANSPORTER", url: "mailto:gauryash206@gmail.com" }
                      ].map((meta, index) => (
                        <motion.a
                          key={index}
                          href={meta.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onMouseEnter={() => playSound("hover", muted)}
                          onClick={() => playSound("click", muted)}
                          style={{
                            textDecoration: "none",
                            fontSize: "1.1rem",
                            fontWeight: 700,
                            letterSpacing: "3px",
                            color: "var(--secondary)",
                            display: "flex",
                            alignItems: "center",
                            gap: "10px"
                          }}
                          whileHover={{ scale: 1.02, color: "var(--primary)" }}
                        >
                          <Shield size={14} style={{ opacity: 0.7 }} />
                          {meta.label}
                        </motion.a>
                      ))}
                      <button
                        onClick={() => { playSound("click", muted); setActiveSubmenu(null); }}
                        style={{
                          background: "transparent",
                          border: "none",
                          color: "var(--text-muted)",
                          fontSize: "0.75rem",
                          letterSpacing: "2px",
                          fontWeight: 700,
                          cursor: "pointer",
                          marginTop: "20px",
                          textAlign: "left",
                          width: "fit-content",
                          outline: "none"
                        }}
                      >
                        &lt; RETURN TO ORIGIN
                      </button>
                    </motion.div>
                  )}
                </div>

                {/* Viking design details at bottom */}
                <div style={{ marginTop: "60px", opacity: 0.4, fontSize: "0.7rem", color: "var(--secondary)", letterSpacing: "2px" }}>
                  MIDGARD INDEX // STABLE V1.0 // SAGA 2026
                </div>
              </div>

              {/* Right Column: giant glowing Vegvisir / Norse emblem */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                {/* Rotating background Vegvisir */}
                <motion.div
                  style={{
                    position: "absolute",
                    width: "min(380px, 45vw)",
                    height: "min(380px, 45vw)",
                    opacity: 0.12,
                    border: "2px double var(--primary)",
                    borderRadius: "50%",
                    pointerEvents: "none"
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                />

                <motion.div
                  style={{
                    width: "min(320px, 35vw)",
                    height: "min(320px, 35vw)",
                    opacity: 0.45,
                    filter: "drop-shadow(0 0 20px var(--primary-glow))",
                    pointerEvents: "none"
                  }}
                  animate={{ rotate: -15 }}
                  transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
                >
                  <svg viewBox="0 0 200 200" fill="none" stroke="var(--primary)" strokeWidth="2" xmlns="http://www.w3.org/2000/svg">
                    {/* Detailed Norse Vegvisir / Compass Art */}
                    <circle cx="100" cy="100" r="90" strokeDasharray="3 4" strokeWidth="1" opacity="0.5"/>
                    <circle cx="100" cy="100" r="75" strokeWidth="1" stroke="var(--secondary)"/>
                    
                    {/* Compass spokes */}
                    <line x1="100" y1="10" x2="100" y2="190" strokeWidth="2.5" stroke="var(--primary)"/>
                    <line x1="10" y1="100" x2="190" y2="100" strokeWidth="2.5" stroke="var(--primary)"/>
                    <line x1="36" y1="36" x2="164" y2="164" strokeWidth="1.5" stroke="var(--secondary)"/>
                    <line x1="36" y1="164" x2="164" y2="36" strokeWidth="1.5" stroke="var(--secondary)"/>
                    
                    {/* Runic Norse Sigil shapes at ends of lines */}
                    <path d="M 90 25 L 100 10 L 110 25 M 95 18 L 105 18" strokeWidth="2" stroke="var(--primary)"/>
                    <path d="M 90 175 L 100 190 L 110 175 M 95 182 L 105 182" strokeWidth="2" stroke="var(--primary)"/>
                    <path d="M 25 90 L 10 100 L 25 110 M 18 95 L 18 105" strokeWidth="2" stroke="var(--primary)"/>
                    <path d="M 175 90 L 190 100 L 175 110 M 182 95 L 182 105" strokeWidth="2" stroke="var(--primary)"/>
                    
                    {/* Intricate center shield details */}
                    <circle cx="100" cy="100" r="20" fill="var(--bg-darker)" strokeWidth="2.5" stroke="var(--secondary)"/>
                    <path d="M 92 92 L 108 108 M 92 108 L 108 92" strokeWidth="2" stroke="var(--secondary)"/>
                    <circle cx="100" cy="100" r="6" fill="var(--primary)"/>
                  </svg>
                </motion.div>
              </div>
            </div>
          )}

          {/* Embedded Custom CSS specifically for GOW Hover and Rune Indicators */}
          <style>{`
            .gow-menu-btn:hover .gow-rune-icon {
              opacity: 1 !important;
              animation: runePulse 1s infinite alternate;
            }
            .gow-menu-btn {
              transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .theme-card-dark {
              background: rgba(14, 13, 18, 0.65) !important;
              border: 2px solid rgba(239, 131, 38, 0.25) !important;
              color: #f4f1ea !important;
            }
            .theme-card-dark:hover {
              border-color: rgba(239, 131, 38, 0.8) !important;
              box-shadow: 0 0 30px rgba(239, 131, 38, 0.25) !important;
            }
            .theme-card-light {
              background: rgba(255, 255, 255, 0.65) !important;
              border: 2px solid rgba(74, 130, 150, 0.25) !important;
              color: #1c1a17 !important;
            }
            .theme-card-light:hover {
              border-color: rgba(74, 130, 150, 0.8) !important;
              box-shadow: 0 0 30px rgba(74, 130, 150, 0.2) !important;
            }
            @keyframes runePulse {
              from { opacity: 0.3; transform: scale(0.9); }
              to { opacity: 1; transform: scale(1.15); filter: drop-shadow(0 0 5px var(--primary)); }
            }
            @keyframes spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
            .preview-spinner, .preview-spinner::after {
              box-sizing: border-box;
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
