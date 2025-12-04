import React from "react";

export default function Contact() {
  return (
    <section id="contact">
    <div style={{ textAlign: "left" }}>
      <h2 className="title">Contact</h2>
      <p className="subtitle">Let's connect — available for opportunities</p>

      <div style={{ display: "flex", gap: 18, alignItems: "center", marginTop: 12 }}>
        <div style={{ minWidth: 200 }}>
          <p style={{ margin: 0 }}><strong>Email</strong></p>
          <p style={{ margin: 0, color: "#d7e7ff" }}>firdosetaskeen@gmail.com</p>
          <p style={{ marginTop: 10 }}><strong>LinkedIn</strong></p>
          <a style={{ color: "#cfe8ff" }} href="https://linkedin.com/in/taskeen-firdose-150918283" target="_blank" rel="noreferrer">linkedin.com/in/taskeen-firdose-150918283</a>
        </div>

        <div style={{ flex: 1 }}>
          <p className="lead">If you'd like to see project demos or want a walkthrough, message me on LinkedIn or email. I prepare short demo videos for each highlighted project.</p>
        </div>
      </div>
    </div>
    </section>
  );
}
