import React from "react";

export default function Projects() {
  const web = [
    { title: "Dream Cosmo (Internship Portal)", href: "https://github.com/your/dream-cosmo" },
    { title: "Lab Management System", href: "https://github.com/your/lab-management" },
    { title: "Web AR (AR demo)", href: "#" },
    { title: "Chat App", href: "#" },
    { title: "Seamless Contact Form", href: "#" },
    { title: "Portfolio (this site)", href: "#" }
  ];

  const ml = [
    { title: "PCOS Detection (EfficientNetB7)", href: "#" },
    { title: "Calorie Tracker (ML)", href: "#" },
    { title: "Mental Health Detection", href: "#" }
  ];

  return (
    <section id="projects" style={{ textAlign: "left" }}>
      <h2 className="title">Projects</h2>
      <p className="subtitle">Web & AI/ML projects — click to view repo or details</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div style={{ background: "rgba(255,255,255,0.02)", padding: 18, borderRadius: 12, border: "1px solid rgba(255,255,255,0.03)" }}>
          <h4 style={{ marginTop: 0 }}>🌐 Web Development</h4>
          <ul style={{ marginTop: 8 }}>
            {web.map((p, i) => (
              <li key={i} style={{ marginBottom: 8 }}>
                <a href={p.href} target="_blank" rel="noopener noreferrer" style={{ color: "#cfe8ff", textDecoration: "none" }}>
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div style={{ background: "rgba(255,255,255,0.02)", padding: 18, borderRadius: 12, border: "1px solid rgba(255,255,255,0.03)" }}>
          <h4 style={{ marginTop: 0 }}>🤖 AI & Machine Learning</h4>
          <ul style={{ marginTop: 8 }}>
            {ml.map((p, i) => (
              <li key={i} style={{ marginBottom: 8 }}>
                <a href={p.href} target="_blank" rel="noopener noreferrer" style={{ color: "#cfe8ff", textDecoration: "none" }}>
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
