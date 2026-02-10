import { Github, Linkedin, Mail, ChevronDown, FileText, Send } from "lucide-react";
import FadeIn from "./FadeIn";
import CONFIG from "../data/config";

export default function Hero() {
  const initials = CONFIG.name.split(" ").map((n) => n[0]).join("");

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "7rem 2rem 2rem",
        maxWidth: "900px",
        margin: "0 auto",
        position: "relative",
      }}
    >
      <div className="hero-glow" />
      <div style={{ width: "100%", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "2rem" }}>
            <div className="status-dot" />
            <span style={{ fontSize: "0.8rem", color: "var(--text-dim)", fontWeight: 400 }}>
              Open to opportunities
            </span>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="hero-name-row" style={{ display: "flex", alignItems: "center", gap: "1.25rem", marginBottom: "1rem" }}>
            <div className="hero-photo">
              {CONFIG.photo ? (
                <img src={CONFIG.photo} alt={CONFIG.name} />
              ) : (
                <span style={{ fontSize: "1.4rem", fontWeight: 700, color: "var(--text-dim)" }}>
                  {initials}
                </span>
              )}
            </div>
            <h1 style={{
              fontSize: "clamp(2.5rem, 6vw, 4.2rem)",
              fontWeight: 800,
              letterSpacing: "-0.045em",
              lineHeight: 1.05,
              color: "var(--text-primary)",
            }}>
              {CONFIG.name}
            </h1>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <p style={{
            fontSize: "clamp(1rem, 2.2vw, 1.3rem)",
            color: "var(--text-secondary)",
            fontWeight: 300,
            lineHeight: 1.5,
            marginBottom: "0.4rem",
          }}>
            {CONFIG.tagline}
          </p>
          <p style={{
            fontSize: "0.95rem",
            color: "var(--text-dim)",
            fontWeight: 400,
            marginBottom: "2.5rem",
            letterSpacing: "0.01em",
          }}>
            {CONFIG.subtitle}
          </p>
        </FadeIn>

        <FadeIn delay={0.3}>
          <div style={{ display: "flex", gap: "0.75rem", marginBottom: "2rem", flexWrap: "wrap" }}>
            <a href={CONFIG.resumeLink} className="cta-btn cta-primary" target="_blank" rel="noopener noreferrer">
              <FileText size={16} /> Resume
            </a>
            <a href="#contact" className="cta-btn cta-secondary">
              <Send size={16} /> Get in Touch
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.4}>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <a href={CONFIG.github} className="icon-btn" target="_blank" rel="noopener noreferrer">
              <Github size={18} />
            </a>
            <a href={CONFIG.linkedin} className="icon-btn" target="_blank" rel="noopener noreferrer">
              <Linkedin size={18} />
            </a>
            <a href={`mailto:${CONFIG.email}`} className="icon-btn">
              <Mail size={18} />
            </a>
          </div>
        </FadeIn>

        <div className="scroll-indicator" style={{
          position: "absolute",
          bottom: "-3rem",
          left: "50%",
          transform: "translateX(-50%)",
        }}>
          <ChevronDown size={20} style={{ color: "var(--text-dim)" }} />
        </div>
      </div>
    </section>
  );
}
