import CONFIG from "../data/config";

export default function Footer() {
  return (
    <footer style={{
      padding: "2rem 3rem",
      borderTop: "1px solid var(--border)",
      textAlign: "center",
    }}>
      <p style={{ fontSize: "0.72rem", color: "var(--text-dim)", letterSpacing: "0.02em" }}>
        Designed & built by {CONFIG.name} · {new Date().getFullYear()}
      </p>
    </footer>
  );
}
