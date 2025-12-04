import React from "react";

export default function About() {
  return (
    <div style={{ textAlign: "left" }}>
      <h2 className="title">About Me</h2>
      <p className="subtitle">My background & approach</p>

      <div style={{ display:"grid", gridTemplateColumns: "1fr 340px", gap: 28 }}>
        <div>
          <p className="lead">
            I completed my MCA and focus on building elegant front-end experiences and applying ML models for practical problems.
            I like full-stack projects that connect model outputs to useful web tools — for example, a fitness recommender or a medical image classifier with a simple UI.
          </p>

          <h4 style={{ marginTop: 20 }}>What I bring</h4>
          <ul>
            <li>Production-minded front-end development</li>
            <li>ML model building + evaluation</li>
            <li>Clean code, Git workflows, and documentation</li>
          </ul>
        </div>

        <div style={{ background: "linear-gradient(180deg,#071a2b, rgba(255,255,255,0.02))", borderRadius: 12, padding: 18, border: "1px solid rgba(255,255,255,0.04)" }}>
          <h4 style={{ margin: 0 }}>Quick facts</h4>
          <p style={{ marginTop: 8, color: "#d7e7ffcc" }}>
            📍 Based in India • Open to remote & relocations<br/>
            🎓 MCA • Passionate about mentoring and collaboration
          </p>
        </div>
      </div>
    </div>
  );
}
