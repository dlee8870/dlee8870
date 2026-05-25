import { Send, Mail, Github, Linkedin } from "lucide-react";
import FadeIn from "./FadeIn";
import CONFIG from "../data/config";

export default function Contact() {
  return (
    <section id="contact" className="contact-section" style={{ padding: "5rem 3rem" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", textAlign: "center" }}>
        <FadeIn>
          <span className="section-label"><Send size={12} /> Contact</span>
          <h2 className="section-title" style={{ margin: "0 auto 0.75rem" }}>Let's connect</h2>
          <p className="section-subtitle" style={{ margin: "0 auto 2.5rem" }}>
            I'm always open to discussing new opportunities, interesting projects, or connecting with fellow developers.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div style={{ display: "flex", justifyContent: "center", gap: "0.75rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
            <a href={`mailto:${CONFIG.email}`} className="btn-primary">
              <Mail size={16} /> {CONFIG.email}
            </a>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem" }}>
            <a href={CONFIG.github} className="icon-link" target="_blank" rel="noopener noreferrer">
              <Github size={18} />
            </a>
            <a href={CONFIG.linkedin} className="icon-link" target="_blank" rel="noopener noreferrer">
              <Linkedin size={18} />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
