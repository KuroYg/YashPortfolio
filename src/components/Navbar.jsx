import React, { useState, useEffect } from "react";
import { motion, useScroll } from "framer-motion";
import { Terminal, Sun, Moon, Compass } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

// Custom SVG Icons to avoid brand-deprecations in lucide
const GithubIcon = ({ size = 18 }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 18 }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    
    // Check initial theme class on mount
    const hasLightThemeClass = document.documentElement.classList.contains("light-theme");
    setIsLight(hasLightThemeClass);

    // Synchronize theme changes
    const handleThemeChange = () => {
      setIsLight(document.documentElement.classList.contains("light-theme"));
    };
    window.addEventListener("themeChange", handleThemeChange);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("themeChange", handleThemeChange);
    };
  }, []);

  const toggleTheme = () => {
    const nextLight = !isLight;
    setIsLight(nextLight);
    if (nextLight) {
      document.documentElement.classList.add("light-theme");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.remove("light-theme");
      localStorage.setItem("theme", "dark");
    }
    window.dispatchEvent(new Event("themeChange"));
  };

  const navLinks = [
    { label: "Welcome", href: "#hero" },
    { label: "Sandbox", href: "#sandbox" },
    { label: "About & Skills", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Journey", href: "#timeline" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <>
      {/* Scroll Progress Line */}
      <motion.div
        style={{
          scaleX: scrollYProgress,
          transformOrigin: "left",
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: "3px",
          background: "linear-gradient(90deg, var(--primary), var(--secondary))",
          zIndex: 1002,
        }}
      />

      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "fixed",
          top: "20px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "90%",
          maxWidth: "1200px",
          zIndex: 1001,
          pointerEvents: "none"
        }}
      >
        <div
          className="glass"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: scrolled ? "12px 24px" : "18px 32px",
            borderRadius: scrolled ? "40px" : "16px",
            border: scrolled ? "1px solid var(--navbar-border-scrolled)" : "1px solid var(--navbar-border-unscrolled)",
            background: scrolled ? "var(--bg-navbar-scrolled)" : "var(--bg-navbar-unscrolled)",
            backdropFilter: "blur(12px)",
            boxShadow: scrolled ? "0 10px 30px -10px rgba(0, 0, 0, 0.5)" : "none",
            transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
            pointerEvents: "auto"
          }}
        >
          {/* Logo */}
          <a
            href="#hero"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              textDecoration: "none",
              color: "var(--text-primary)",
              fontFamily: "var(--font-mono)",
              fontWeight: 700,
              letterSpacing: "2px",
              fontSize: "0.95rem"
            }}
          >
            <motion.div
              animate={{ rotate: scrolled ? 360 : 0 }}
              transition={{ duration: 0.8 }}
            >
              <Terminal size={18} color="var(--secondary)" />
            </motion.div>
            <span>YASH GAUR</span>
          </a>

          {/* Center Navigation Links */}
          <nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: "24px"
            }}
            className="nav-links-container"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                style={{
                  textDecoration: "none",
                  color: "var(--text-secondary)",
                  fontSize: "0.85rem",
                  fontFamily: "var(--font-mono)",
                  fontWeight: 500,
                  transition: "var(--transition-smooth)",
                  position: "relative",
                  padding: "4px 0"
                }}
                className="nav-link"
                onMouseEnter={(e) => {
                  e.target.style.color = "var(--text-primary)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = "var(--text-secondary)";
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social Links & Theme Toggle */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px"
            }}
          >
            <a
              href={portfolioData.personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--text-secondary)", transition: "var(--transition-smooth)", display: "flex", alignItems: "center" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--secondary)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={portfolioData.personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "var(--text-secondary)", transition: "var(--transition-smooth)", display: "flex", alignItems: "center" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--primary)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
            >
              <LinkedinIcon size={18} />
            </a>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="glass interactive"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                border: "1px solid var(--border-color)",
                background: "rgba(255, 255, 255, 0.03)",
                color: "var(--text-secondary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "none",
                transition: "var(--transition-smooth)",
                outline: "none"
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--primary)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
              title="Toggle Theme"
            >
              {isLight ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            {/* Realm Gateway Button */}
            <button
              onClick={() => window.dispatchEvent(new Event("openRealmMenu"))}
              className="glass interactive"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                border: "1px solid var(--border-color)",
                background: "rgba(255, 255, 255, 0.03)",
                color: "var(--text-secondary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "none",
                transition: "var(--transition-smooth)",
                outline: "none"
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--secondary)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
              title="Return to Realm Gateway"
            >
              <Compass size={16} />
            </button>
          </div>
        </div>
      </motion.header>
      
      {/* Navbar CSS overrides for responsive layouts */}
      <style>{`
        @media (max-width: 900px) {
          .nav-links-container {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
}
