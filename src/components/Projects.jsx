import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

// Custom SVG Icons to avoid brand-deprecations in lucide
const GithubIcon = ({ size = 16 }) => (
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

export default function Projects() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);
  const [maxScroll, setMaxScroll] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragConstraints, setDragConstraints] = useState({ left: 0, right: 0 });

  // Floating Preview States
  const [hoveredPreview, setHoveredPreview] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [iframeLoaded, setIframeLoaded] = useState(false);

  // Reset iframe loaded status on new project hover
  useEffect(() => {
    setIframeLoaded(false);
  }, [hoveredPreview]);

  // Track Mouse Movement for Hover Previews
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    if (hoveredPreview) {
      window.addEventListener("mousemove", handleMouseMove);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [hoveredPreview]);

  // Motion values for smooth drag/spring movement
  const x = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 100, damping: 22 });

  // Update scroll limits and drag bounds
  const updateLimits = () => {
    if (containerRef.current && trackRef.current) {
      const containerWidth = containerRef.current.offsetWidth;
      const trackWidth = trackRef.current.scrollWidth;
      // Allow padding offset at the end
      const max = Math.max(0, trackWidth - containerWidth + 64);
      setMaxScroll(max);
      setDragConstraints({ left: -max, right: 0 });
    }
  };

  useEffect(() => {
    updateLimits();
    window.addEventListener("resize", updateLimits);
    const timer = setTimeout(updateLimits, 600);
    return () => {
      window.removeEventListener("resize", updateLimits);
      clearTimeout(timer);
    };
  }, []);

  // Update active index based on current x position
  const handleDrag = () => {
    const currentX = x.get();
    const index = Math.round(Math.abs(currentX) / 432);
    setActiveIndex(Math.min(portfolioData.projects.length - 1, Math.max(0, index)));
  };

  const slideTo = (index) => {
    const nextIndex = Math.min(portfolioData.projects.length - 1, Math.max(0, index));
    setActiveIndex(nextIndex);
    
    const targetX = -nextIndex * 432;
    const constrainedX = Math.max(-maxScroll, Math.min(0, targetX));
    x.set(constrainedX);
  };

  const handleSliderChange = (e) => {
    const percent = parseFloat(e.target.value);
    const targetX = -(percent / 100) * maxScroll;
    x.set(targetX);
    
    const index = Math.round(Math.abs(targetX) / 432);
    setActiveIndex(Math.min(portfolioData.projects.length - 1, Math.max(0, index)));
  };

  // Convert current x offset to a percentage for the range input
  const [sliderVal, setSliderVal] = useState(0);

  useEffect(() => {
    return x.on("change", (latest) => {
      if (maxScroll > 0) {
        const percent = (Math.abs(latest) / maxScroll) * 100;
        setSliderVal(Math.min(100, Math.max(0, percent)));
      }
    });
  }, [maxScroll, x]);

  return (
    <section id="projects" style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", padding: "100px 8% 80px 8%" }}>
      {/* Floating Preview Card Tooltip */}
      <AnimatePresence>
        {hoveredPreview && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            style={{
              position: "fixed",
              left: mousePos.x + 20,
              top: mousePos.y + 20,
              width: "360px",
              height: "225px",
              borderRadius: "12px",
              overflow: "hidden",
              border: "2px solid var(--secondary)",
              boxShadow: "0 10px 30px var(--secondary-glow)",
              zIndex: 9999,
              pointerEvents: "none",
              background: "var(--bg-dark)"
            }}
          >
            {hoveredPreview.demo && (hoveredPreview.demo.includes("vercel.app") || hoveredPreview.demo.includes("alfa-finder.vercel.app") || hoveredPreview.demo.includes("tbe-planner.vercel.app")) ? (
              <div style={{ position: "relative", width: "100%", height: "100%" }}>
                {/* Loader spinner */}
                {!iframeLoaded && (
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "var(--bg-dark)",
                    color: "var(--text-secondary)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.75rem",
                    gap: "8px",
                    zIndex: 1
                  }}>
                    <div className="preview-spinner" style={{
                      width: "20px",
                      height: "20px",
                      border: "2px solid rgba(255,255,255,0.1)",
                      borderTopColor: "var(--secondary)",
                      borderRadius: "50%",
                      animation: "spin 1s linear infinite"
                    }} />
                    <span>ESTABLISHING DEMO...</span>
                  </div>
                )}
                <iframe 
                  src={hoveredPreview.demo} 
                  title={`${hoveredPreview.title} Live Preview`}
                  onLoad={() => setIframeLoaded(true)}
                  style={{
                    width: "1280px",
                    height: "800px",
                    border: "none",
                    transform: "scale(0.28125)",
                    transformOrigin: "top left",
                    opacity: iframeLoaded ? 1 : 0,
                    transition: "opacity 0.4s ease-in-out",
                    pointerEvents: "none"
                  }}
                />
              </div>
            ) : hoveredPreview.previewImage && hoveredPreview.previewImage !== "" ? (
              <img 
                src={hoveredPreview.previewImage} 
                alt={`${hoveredPreview.title} Screenshot`} 
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover"
                }}
              />
            ) : (
              <div style={{
                width: "100%",
                height: "100%",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                background: "var(--bg-dark)",
                border: "1px solid var(--border-color)",
                borderRadius: "12px"
              }}>
                <span style={{ fontSize: "0.6rem", fontFamily: "var(--font-mono)", color: "var(--primary)" }}>SOURCE CODE ACCESS //</span>
                <h4 style={{ fontSize: "1.1rem", fontWeight: 700, margin: "6px 0 2px 0", color: "var(--text-primary)" }}>{hoveredPreview.title}</h4>
                <p style={{ fontSize: "0.7rem", color: "var(--text-secondary)", lineHeight: 1.4 }}>{hoveredPreview.description.slice(0, 80)}...</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Row with Prev/Next Navigation Controls */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "40px" }}>
        <div>
          <span className="section-label">SELECTED WORKS</span>
          <h2 className="section-title text-gradient">Interactive Project Deck</h2>
        </div>
        
        {/* Navigation Arrows */}
        <div style={{ display: "flex", gap: "12px", zIndex: 10 }}>
          <button
            onClick={() => slideTo(activeIndex - 1)}
            disabled={activeIndex === 0}
            className="glass interactive"
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              border: "1px solid var(--border-color)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: activeIndex === 0 ? "rgba(255,255,255,0.02)" : "var(--bg-card)",
              color: activeIndex === 0 ? "var(--text-muted)" : "var(--text-primary)",
              cursor: activeIndex === 0 ? "not-allowed" : "none",
              boxShadow: activeIndex === 0 ? "none" : "0 0 15px var(--primary-glow)",
              transition: "var(--transition-smooth)",
              outline: "none"
            }}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => slideTo(activeIndex + 1)}
            disabled={activeIndex === portfolioData.projects.length - 1}
            className="glass interactive"
            style={{
              width: "48px",
              height: "48px",
              borderRadius: "50%",
              border: "1px solid var(--border-color)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: activeIndex === portfolioData.projects.length - 1 ? "rgba(255,255,255,0.02)" : "var(--bg-card)",
              color: activeIndex === portfolioData.projects.length - 1 ? "var(--text-muted)" : "var(--text-primary)",
              cursor: activeIndex === portfolioData.projects.length - 1 ? "not-allowed" : "none",
              boxShadow: activeIndex === portfolioData.projects.length - 1 ? "none" : "0 0 15px var(--primary-glow)",
              transition: "var(--transition-smooth)",
              outline: "none"
            }}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Main Drag Slider Container */}
      <div 
        ref={containerRef}
        style={{ 
          width: "100%", 
          overflow: "hidden", 
          position: "relative",
          cursor: "grab",
          padding: "10px 0"
        }}
      >
        <motion.div
          ref={trackRef}
          drag="x"
          dragConstraints={dragConstraints}
          dragElastic={0.15}
          style={{ x: springX, display: "flex", gap: "32px", width: "max-content" }}
          onDrag={handleDrag}
          whileTap={{ cursor: "grabbing" }}
        >
          {portfolioData.projects.map((project, idx) => (
            <motion.div
              key={project.id}
              onClick={() => window.open(project.demo, "_blank")}
              onMouseEnter={() => {
                setHoveredPreview(project);
              }}
              onMouseLeave={() => {
                setHoveredPreview(null);
              }}
              style={{
                width: "clamp(300px, 400px, 450px)",
                height: "460px",
                flexShrink: 0,
                position: "relative",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: "32px",
                overflow: "hidden",
                cursor: "pointer"
              }}
              className="glass glass-hover interactive"
            >
              {/* Card top border glow gradient */}
              <div 
                style={{ 
                  position: "absolute", 
                  top: 0, 
                  left: 0, 
                  right: 0, 
                  height: "4px", 
                  background: `linear-gradient(90deg, ${project.color.includes("emerald") ? "var(--secondary)" : project.color.includes("purple") ? "var(--primary)" : "var(--accent)"}, transparent)` 
                }} 
              />

              {/* Top Row: Title & Link */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                  <span style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", textTransform: "uppercase" }}>
                    DECK INDEX 0{idx + 1} // SECURE
                  </span>
                  <div style={{ display: "flex", gap: "12px" }}>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      style={{ color: "var(--text-secondary)", transition: "var(--transition-smooth)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--primary)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
                    >
                      <GithubIcon size={16} />
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      style={{ color: "var(--text-secondary)", transition: "var(--transition-smooth)" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--secondary)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-secondary)")}
                    >
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </div>

                <h3 style={{ fontSize: "1.8rem", fontWeight: 700, lineHeight: 1.2, marginBottom: "16px", color: "var(--text-primary)" }}>
                  {project.title}
                </h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: 1.6 }}>
                  {project.description}
                </p>
              </div>

              {/* Bottom Row: Tech details */}
              <div>
                {/* Tech Badges */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "24px" }}>
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        padding: "4px 10px",
                        background: "var(--border-color-hover)",
                        border: "1px solid var(--border-color)",
                        borderRadius: "12px",
                        fontSize: "0.7rem",
                        fontFamily: "var(--font-mono)",
                        color: "var(--text-secondary)"
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* View Details Link */}
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    textDecoration: "none",
                    color: "var(--secondary)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    letterSpacing: "1px"
                  }}
                  className="interactive"
                >
                  INITIALIZE DEMO &gt;_
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Slider Scrubber Track */}
      <div
        style={{
          marginTop: "40px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          width: "100%",
          maxWidth: "600px",
          marginRight: "auto"
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
          <span>SLIDE DECK SCRUBBER</span>
          <span>CARD {activeIndex + 1} OF {portfolioData.projects.length}</span>
        </div>
        
        {/* Slider input */}
        <div style={{ position: "relative", width: "100%", display: "flex", alignItems: "center" }}>
          <input
            type="range"
            min="0"
            max="100"
            step="0.1"
            value={sliderVal}
            onChange={handleSliderChange}
            style={{
              width: "100%",
              height: "4px",
              background: "var(--border-color-hover)",
              borderRadius: "2px",
              outline: "none",
              appearance: "none",
              WebkitAppearance: "none",
              cursor: "none"
            }}
            className="project-slider-scrubber"
          />
        </div>
      </div>
      
      {/* Dynamic Range Slider Custom Styles */}
      <style>{`
        .project-slider-scrubber::-webkit-slider-runnable-track {
          width: 100%;
          height: 4px;
          cursor: none;
        }
        .project-slider-scrubber::-webkit-slider-thumb {
          height: 16px;
          width: 16px;
          border-radius: 50%;
          background: var(--secondary);
          box-shadow: 0 0 10px var(--secondary-glow);
          cursor: none;
          margin-top: -6px;
          appearance: none;
          WebkitAppearance: none;
          transition: background-color 0.2s;
        }
        .project-slider-scrubber::-webkit-slider-thumb:hover {
          background: var(--primary);
          box-shadow: 0 0 12px var(--primary-glow);
        }
      `}</style>
    </section>
  );
}
