import { useEffect, useRef, useState } from "react";
import "./App.css";
import { About, Contact, Home, Section } from "./views.jsx";
import { EMAIL, GITHUB, LINKEDIN, READOUT, RESUME, ROUTES } from "./data.js";

const CUT_SWAP_MS = 325;
const CUT_END_MS = 650;

function routeOf(hash) {
  const h = (hash || "").replace(/^#\/?/, "");
  return ROUTES.includes(h) ? h : "home";
}

function prefersReducedMotion() {
  return (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

// Hash routing with the interstitial "cut" wipe: the readout holds for a beat,
// the route swaps behind it, then the overlay clears.
function useHashRoute() {
  const [route, setRoute] = useState(() => routeOf(window.location.hash));
  const [ready, setReady] = useState(true);
  const [readout, setReadout] = useState(null);
  const timers = useRef([]);

  useEffect(() => {
    const sync = () => {
      const next = routeOf(window.location.hash);
      timers.current.forEach(clearTimeout);
      timers.current = [];

      if (prefersReducedMotion()) {
        setRoute(next);
        setReady(true);
        setReadout(null);
        window.scrollTo(0, 0);
        return;
      }

      setReadout(READOUT[next] ?? "Loading");
      setReady(false);
      timers.current.push(
        setTimeout(() => {
          setRoute(next);
          setReady(true);
          window.scrollTo(0, 0);
        }, CUT_SWAP_MS),
      );
      timers.current.push(
        setTimeout(() => setReadout(null), CUT_END_MS),
      );
    };

    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, []);

  return { route, ready, readout };
}

function Header() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#/">
        <span className="beacon" />
        Youssef Bahloul
      </a>
      <nav className="site-nav">
        <a href="#/ai-ml">AI / ML</a>
        <a href="#/web">Web</a>
        <a href="#/mobile">Mobile</a>
        <a href="#/cyber">Cyber</a>
        <span className="nav-divider" />
        <a href="#/about">About</a>
        <a href="#/contact">Contact</a>
        <a
          className="nav-resume"
          href={RESUME}
          download="Youssef-Bahloul.pdf"
        >
          Résumé ↓
        </a>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <span>Youssef Bahloul — 2026</span>
      <div className="footer-links">
        <a href={GITHUB} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href={LINKEDIN} target="_blank" rel="noreferrer">
          LinkedIn
        </a>
        <a href={`mailto:${EMAIL}`}>Email</a>
      </div>
    </footer>
  );
}

function Cut({ readout }) {
  return (
    <div className="cut" aria-hidden="true">
      <div className="cut-sweep" data-yb-sweep="1" />
      <div className="cut-grain" />
      <div className="cut-readout">{readout}</div>
    </div>
  );
}

function App({ scanlines = true, placeholderSlots = true }) {
  const { route, ready, readout } = useHashRoute();
  const isSection = route !== "home" && route !== "about" && route !== "contact";

  return (
    <div className="app">
      <Header />

      {ready && route === "home" ? <Home /> : null}
      {ready && isSection ? (
        <Section key={route} route={route} placeholderSlots={placeholderSlots} />
      ) : null}
      {ready && route === "about" ? <About /> : null}
      {ready && route === "contact" ? <Contact /> : null}

      <Footer />

      {readout ? <Cut readout={readout} /> : null}
      {scanlines ? <div className="scanlines" aria-hidden="true" /> : null}
    </div>
  );
}

export default App;
