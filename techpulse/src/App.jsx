import { useEffect, useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import About from "./components/About";
import Services from "./components/Services";
import Products from "./components/Products";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import CtaBanner from "./components/CtaBanner";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Snow from "./components/Snow";
import { useRevealObserver } from "./hooks/useReveal";
import "./styles/globals.css";

export default function App() {
  const [activeSection, setActiveSection] = useState("");
  useRevealObserver();

  // A section is "active" when it crosses a thin band in the middle of the viewport,
  // which works for both short and very tall sections.
  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Snow />
      <Nav activeSection={activeSection} />
      <main id="main">
        <Hero />
        <Ticker />
        <About />
        <Services />
        <Products />
        <Process />
        <Testimonials />
        <CtaBanner />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
