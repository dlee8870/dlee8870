import { Send, Mail, Github, Linkedin } from "lucide-react";
import FadeIn from "./FadeIn";
import CONFIG from "../data/config";

export default function Contact() {
  return (
    <section id="contact" style={{ padding: "5rem 2rem 6rem", maxWidth: "900px", margin: "0 auto" }}>
      <FadeIn>
        <div className="section-heading">
          <Send size={14} /> Contact
        </div>
      </FadeIn>

      <FadeIn delay={0.1}>
        <div className="contact-card">
          <h2 style={{
            fontSize: "1.6rem",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            marginBottom: "0.75rem",
            color: "var(--text-primary)",
          }}>
            Let's connect
          </h2>
          <p style={{
            fontSize: "0.92rem",
            color: "var(--text-secondary)",
            fontWeight: 300,
            lineHeight: 1.75,
            maxWidth: "460px",
            margin: "0 auto 2rem",
          }}>
            I'm always open to discussing new opportunities, interesting projects, or connecting with fellow developers.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "0.75rem", flexWrap: "wrap" }}>
            <a href={`mailto:${CONFIG.email}`} className="cta-btn cta-primary">
              <Mail size={16} /> {CONFIG.email}
            </a>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginTop: "1.25rem" }}>
            <a href={CONFIG.github} className="icon-btn" target="_blank" rel="noopener noreferrer">
              <Github size={18} />
            </a>
            <a href={CONFIG.linkedin} className="icon-btn" target="_blank" rel="noopener noreferrer">
              <Linkedin size={18} />
            </a>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}
