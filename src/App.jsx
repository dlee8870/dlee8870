import { useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [theme, setTheme] = useState("light");
  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  return (
    <div
      data-theme={theme}
      className="main-container"
      style={{
        background: "var(--bg-primary)",
        color: "var(--text-primary)",
        minHeight: "100vh",
        position: "relative",
        transition: "background-color 0.4s ease, color 0.4s ease",
      }}
    >
      <div className="dot-grid-bg" />
      <Nav theme={theme} toggleTheme={toggleTheme} />
      <Hero />
      <hr className="section-divider" />
      <About />
      <hr className="section-divider" />
      <Projects />
      <hr className="section-divider" />
      <Experience />
      <hr className="section-divider" />
      <Contact />
      <Footer />
    </div>
  );
}
