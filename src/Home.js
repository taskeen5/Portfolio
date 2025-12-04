import React from "react";

export default function Home() {
return (
<div style={{ textAlign: "left" }}> <h1 className="title">
Hi, I'm <span style={{ color: "#7f5cff" }}>Taskeen</span>{" "}
<span style={{ fontSize: 28 }}>👩🏻‍💻</span> </h1> <p className="subtitle">MCA Graduate • Web Developer • AI & ML Enthusiast</p>

```
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "1fr 340px",
      gap: 28,
      alignItems: "start",
    }}
  >
    <div>
      <p className="lead">
        I build modern, production-ready web applications and apply
        machine learning models to solve real-world problems. I focus on
        clear user experiences, clean code, and practical AI solutions.
      </p>

      <div style={{ marginTop: 18, display: "flex", gap: 12 }}>
        <button
          onClick={() =>
            document
              .getElementById("projects")
              .scrollIntoView({ behavior: "smooth" })
          }
          className="px-6 py-3 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
        >
          View Projects
        </button>

        <button
          onClick={() =>
            document
              .getElementById("contact")
              .scrollIntoView({ behavior: "smooth" })
          }
          style={{
            padding: "10px 24px",
            borderRadius: 8,
            border: "1px solid rgba(255,255,255,0.2)",
            background: "rgba(255,255,255,0.05)",
            color: "white",
            cursor: "pointer",
          }}
        >
          Contact Me
        </button>
      </div>
    </div>

    <div
      style={{
        background:
          "linear-gradient(180deg,#0f1724, rgba(255,255,255,0.02))",
        borderRadius: 12,
        padding: 18,
        border: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      <h4 style={{ margin: "0 0 8px", fontSize: 18 }}>Tech Stack</h4>
      <ul style={{ margin: 0, paddingLeft: 18 }}>
        <li>React • JavaScript (ES6+)</li>
        <li>HTML / CSS • Responsive UI</li>
        <li>Python • TensorFlow / scikit-learn</li>
        <li>Node.js • Express • MySQL</li>
      </ul>
    </div>
  </div>
</div>
);
}
