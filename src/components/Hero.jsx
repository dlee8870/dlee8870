import { useState, useEffect } from "react";
import { Github, Linkedin, Mail, ChevronDown, FileText, Send } from "lucide-react";
import FadeIn from "./FadeIn";
import CONFIG from "../data/config";

function TypingTerminal() {
  const lines = [
    "const daniel = {",
    '  role: "Full-Stack Dev",',
    '  school: "UofT CS",',
    '  focus: ["React", "ML", "Cloud"],',
    "};",
  ];

  const [displayed, setDisplayed] = useState(() => lines.map(() => ""));
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);

  useEffect(() => {
    if (currentLine >= lines.length) return;

    const line = lines[currentLine];
    if (currentChar < line.length) {
      const timeout = setTimeout(() => {
        setDisplayed((prev) => {
          const updated = [...prev];
          updated[currentLine] = line.slice(0, currentChar + 1);
          return updated;
        });
        setCurrentChar((c) => c + 1);
      }, 35);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCurrentLine((l) => l + 1);
        setCurrentChar(0);
      }, 200);
      return () => clearTimeout(timeout);
    }
  }, [currentLine, currentChar]);

  return (
    <div className="terminal-block">
      <div className="terminal-dots">
        <span style={{ background: "#ef4444" }} />
        <span style={{ background: "#eab308" }} />
        <span style={{ background: "#22c55e" }} />
      </div>
      <pre className="terminal-code">
        {displayed.map((line, i) => (
          <div key={i}>
            {line}
            {i === currentLine && currentLine < lines.length && (
              <span className="terminal-cursor">|</span>
            )}
          </div>
        ))}
      </pre>
    </div>
  );
}

export default function Hero() {
  const initials = CONFIG.name.split(" ").map((n) => n[0]).join("");

  return (
    <section id="hero" className="hero-section">
      <div className="hero-layout">
        <div style={{ flex: 1 }}>
          <FadeIn>
            <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "1.5rem" }}>
              <div className="status-dot" />
              <span style={{ fontSize: "0.82rem", color: "var(--accent)", fontWeight: 500 }}>
                Open to opportunities
              </span>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.25rem" }}>
              <div style={{
                width: 90,
                height: 90,
                borderRadius: "50%",
                border: "3px solid var(--accent)",
                overflow: "hidden",
                background: "var(--bg-card)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                boxShadow: "0 0 0 4px var(--bg-primary), 0 0 0 6px var(--accent-border)",
              }}>
                {CONFIG.photo ? (
                  <img src={CONFIG.photo} alt={CONFIG.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                ) : (
                  <span style={{ fontSize: "1.6rem", fontWeight: 700, color: "var(--accent)" }}>
                    {initials}
                  </span>
                )}
              </div>
              <div>
                <h1 style={{
                  fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                  lineHeight: 1.05,
                  color: "var(--text-primary)",
                }}>
                  {CONFIG.name}
                </h1>
                <p style={{
                  fontSize: "1.1rem",
                  color: "var(--text-secondary)",
                  fontWeight: 300,
                  marginTop: "0.35rem",
                }}>
                  {CONFIG.tagline}
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <p style={{
              fontSize: "0.95rem",
              color: "var(--text-dim)",
              fontWeight: 400,
              marginBottom: "2rem",
              letterSpacing: "0.01em",
            }}>
              {CONFIG.subtitle}
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="hero-cta-row" style={{ display: "flex", gap: "0.75rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
              <a href={CONFIG.resumeLink} className="btn-primary" target="_blank" rel="noopener noreferrer">
                <FileText size={16} /> Resume
              </a>
              <a href="#contact" className="btn-secondary">
                <Send size={16} /> Get in Touch
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.25}>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <a href={CONFIG.github} className="icon-link" target="_blank" rel="noopener noreferrer">
                <Github size={18} />
              </a>
              <a href={CONFIG.linkedin} className="icon-link" target="_blank" rel="noopener noreferrer">
                <Linkedin size={18} />
              </a>
              <a href={`mailto:${CONFIG.email}`} className="icon-link">
                <Mail size={18} />
              </a>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.35}>
          <TypingTerminal />
        </FadeIn>
      </div>

      <div className="scroll-indicator hero-scroll-indicator">
        <ChevronDown size={20} style={{ color: "var(--text-dim)" }} />
      </div>
    </section>
  );
}
