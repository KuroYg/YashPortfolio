import React, { useState, useEffect } from "react";
import "./App.css";

// Components imports
import CustomCursor from "./components/CustomCursor";
import BackgroundGlow from "./components/BackgroundGlow";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import GravitySandbox from "./components/GravitySandbox";
import About from "./components/About";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import Contact from "./components/Contact";
import GravityWidget from "./components/GravityWidget";
import GodOfWarMenu from "./components/GodOfWarMenu";

function App() {
  const [gravityMode, setGravityMode] = useState("zero");
  const [showGowMenu, setShowGowMenu] = useState(true);
  const [isLightMode, setIsLightMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const hasClass = savedTheme === "light";
    setIsLightMode(hasClass);
    if (hasClass) {
      document.documentElement.classList.add("light-theme");
    } else {
      document.documentElement.classList.remove("light-theme");
    }

    // Sync theme state if toggled elsewhere
    const handleThemeChange = () => {
      setIsLightMode(document.documentElement.classList.contains("light-theme"));
    };

    // Open/Close Realm Menu listeners
    const handleOpenMenu = () => {
      setShowGowMenu(true);
    };

    window.addEventListener("themeChange", handleThemeChange);
    window.addEventListener("openRealmMenu", handleOpenMenu);

    return () => {
      window.removeEventListener("themeChange", handleThemeChange);
      window.removeEventListener("openRealmMenu", handleOpenMenu);
    };
  }, []);

  const handleToggleTheme = (specificTheme) => {
    const nextLight = typeof specificTheme === "boolean" ? specificTheme : !isLightMode;
    setIsLightMode(nextLight);
    if (nextLight) {
      document.documentElement.classList.add("light-theme");
      localStorage.setItem("theme", "light");
    } else {
      document.documentElement.classList.remove("light-theme");
      localStorage.setItem("theme", "dark");
    }
    window.dispatchEvent(new Event("themeChange"));
  };

  return (
    <div className="app-container">
      {/* God of War Loading Screen & Main Menu Overlay */}
      {showGowMenu && (
        <GodOfWarMenu 
          onEnterWebsite={() => setShowGowMenu(false)}
          isLightMode={isLightMode}
          onToggleTheme={handleToggleTheme}
        />
      )}

      {/* Dynamic Cursor follower */}
      <CustomCursor />

      {/* Physics-responsive canvas background & grid glows */}
      <BackgroundGlow gravityMode={gravityMode} />

      {/* Glassmorphic header navbar */}
      <Navbar />

      {/* Main sections container wrapper */}
      <main className="content-wrapper">
        {/* Welcome Section */}
        <Hero />

        {/* Gravity Playground Simulator */}
        <GravitySandbox gravityMode={gravityMode} />

        {/* Biography & Skills panel */}
        <About />

        {/* Vertical-to-Horizontal project track slider */}
        <Projects />

        {/* Dynamic progress active career timeline */}
        <Timeline />

        {/* Secure mail form & metadata panel */}
        <Contact />
      </main>

      {/* Fixed controls panel to set global gravity mode */}
      <GravityWidget gravityMode={gravityMode} setGravityMode={setGravityMode} />
    </div>
  );
}

export default App;
