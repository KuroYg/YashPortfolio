import React, { useEffect, useRef } from "react";

export default function BackgroundGlow({ gravityMode = "zero" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let particles = [];
    const particleCount = 70;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Initialize particles
    class Particle {
      constructor() {
        this.reset();
        // Distribute randomly across the screen initially
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
      }

      reset() {
        this.x = Math.random() * canvas.width;
        this.size = Math.random() * 2 + 0.5;
        this.alpha = Math.random() * 0.5 + 0.1;
        
        // Base speeds
        if (gravityMode === "normal") {
          this.y = 0; // start at top
          this.vx = (Math.random() - 0.5) * 0.3;
          this.vy = Math.random() * 0.5 + 0.2; // float down
        } else if (gravityMode === "anti") {
          this.y = canvas.height; // start at bottom
          this.vx = (Math.random() - 0.5) * 0.3;
          this.vy = -(Math.random() * 0.8 + 0.4); // float up fast
        } else {
          // Zero gravity - float anywhere
          this.y = Math.random() * canvas.height;
          this.vx = (Math.random() - 0.5) * 0.2;
          this.vy = (Math.random() - 0.5) * 0.2;
        }
      }

      update() {
        // Apply gravity mode specific velocities
        if (gravityMode === "normal") {
          this.vy += 0.005; // tiny acceleration downwards
          this.x += this.vx;
          this.y += this.vy;
          
          if (this.y > canvas.height) {
            this.reset();
          }
        } else if (gravityMode === "anti") {
          this.vy -= 0.005; // acceleration upwards
          this.x += this.vx;
          this.y += this.vy;
          
          if (this.y < 0) {
            this.reset();
          }
        } else {
          // Zero Gravity: drift and bounce
          this.x += this.vx;
          this.y += this.vy;

          if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
          if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
        }
      }

      draw() {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        
        const isLightTheme = document.documentElement.classList.contains("light-theme");
        
        // Particle glow
        ctx.shadowBlur = isLightTheme ? 3 : 6;
        ctx.shadowColor = gravityMode === "anti" ? (isLightTheme ? "#0284c7" : "#00f2fe") : (isLightTheme ? "#7c3aed" : "#a855f7");
        ctx.fillStyle = isLightTheme 
          ? (gravityMode === "anti" ? `rgba(2, 132, 199, ${this.alpha * 0.8 + 0.2})` : `rgba(124, 58, 237, ${this.alpha * 0.8 + 0.2})`)
          : `rgba(255, 255, 255, ${this.alpha})`;
        ctx.fill();
        ctx.restore();
      }
    }

    // Populate particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw particles
      particles.forEach((particle) => {
        particle.update();
        particle.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [gravityMode]);

  return (
    <>
      {/* Coordinate Grid Lines */}
      <div className="coord-grid" />
      
      {/* Drifting Space Debris Canvas */}
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: -1,
          pointerEvents: "none",
        }}
      />

      {/* Floating Radial Color Glows */}
      <div className="glow-lamp glow-lamp-purple" />
      <div className="glow-lamp glow-lamp-cyan" />
      <div className="glow-lamp glow-lamp-pink" />
    </>
  );
}
