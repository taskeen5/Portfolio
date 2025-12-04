import React, { useState, useEffect, useRef } from "react";
import "./index.css";
import Home from "./Home";
import About from "./About";
import Projects from "./Projects";
import Contact from "./Contact";

const SLIDE_COUNT = 4;

export default function App() {
  const [index, setIndex] = useState(0);
  const sliderRef = useRef(null);

  // handle keyboard arrows
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") next();
      if (e.key === "ArrowUp" || e.key === "PageUp") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // handle touch swipe (mobile)
  useEffect(() => {
    let startY = 0;
    const el = sliderRef.current;
    if (!el) return;

    const onTouchStart = (e) => (startY = e.touches[0].clientY);
    const onTouchEnd = (e) => {
      const dy = e.changedTouches[0].clientY - startY;
      if (dy < -50) next();
      else if (dy > 50) prev();
    };

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
    };
  }, [index]);

  // perform transform
  const transformStyle = { transform: `translateY(-${index * 100}vh)` };

  function next() { setIndex((i) => Math.min(i + 1, SLIDE_COUNT - 1)); }
  function prev() { setIndex((i) => Math.max(i - 1, 0)); }
  function jump(i) { setIndex(i); }

  return (
    <div className="app">
      {/* slider viewport */}
      <div className="slider" ref={sliderRef} style={transformStyle}>
        <div className="slide" style={{ background: "linear-gradient(120deg,#071036,#071a3a)", display:"flex", alignItems:"center", justifyContent:"center" }}>
          <div className="slide-card"><Home /></div>
        </div>

        <div className="slide" style={{ background: "linear-gradient(120deg,#081226,#13293b)" }}>
          <div className="slide-card"><About /></div>
        </div>

        <div className="slide" style={{ background: "linear-gradient(120deg,#091a2b,#1b1840)" }}>
          <div className="slide-card"><Projects /></div>
        </div>

        <div className="slide" style={{ background: "linear-gradient(120deg,#0a1020,#1b2a2d)" }}>
          <div className="slide-card"><Contact /></div>
        </div>
      </div>

      {/* left indicators */}
      <div className="indicators">
        {[0,1,2,3].map(i => (
          <div key={i} className={`ind-dot ${index === i ? "active" : ""}`} onClick={() => jump(i)} />
        ))}
      </div>

      {/* right arrow */}
      <div className="side-arrow" onClick={() => (index === SLIDE_COUNT - 1 ? setIndex(0) : next())}>
        ↓
      </div>
    </div>
  );
}
