import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

export default function Nav({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = ["About", "Projects", "Experience", "Contact"];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "1.1rem 2.5rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: scrolled ? "var(--nav-bg)" : "transparent",
        backdropFilter: scrolled ? "blur(16px) saturate(1.2)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
        transition: "all 0.35s ease",
      }}
    >
      <a
        href="#hero"
        style={{
          textDecoration: "none",
          color: "var(--text-primary)",
          fontWeight: 700,
          fontSize: "1.25rem",
          letterSpacing: "-0.03em",
        }}
      >
        DL<span style={{ color: "var(--text-dim)", fontWeight: 300 }}>.</span>
      </a>

      <div style={{ display: "flex", alignItems: "center", gap: "1.75rem" }}>
        <div className="nav-links" style={{ display: "flex", gap: "1.75rem" }}>
          {navItems.map((s) => (
            <a key={s} href={`#${s.toLowerCase()}`} className="nav-link-custom">
              {s}
            </a>
          ))}
        </div>

        <div className="theme-switch" onClick={toggleTheme} aria-label="Toggle theme">
          <Sun size={14} style={{ color: "var(--text-dim)" }} />
          <div className="theme-switch-track">
            <div className={`theme-switch-ball ${theme}`}>
              {theme === "light" ? (
                <Sun size={10} style={{ color: "var(--bg-primary)" }} />
              ) : (
                <Moon size={10} style={{ color: "var(--bg-primary)" }} />
              )}
            </div>
          </div>
          <Moon size={14} style={{ color: "var(--text-dim)" }} />
        </div>
      </div>
    </nav>
  );
}
