import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { bio, manuscripts, news, pages, profile, reading, roles, systems, teaching } from "../data";
import { Icon } from "./Icons";

const RouteContext = createContext(null);

export function useRoute() {
  return useContext(RouteContext);
}

function normalize(path) {
  if (!path) return "/";
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path;
}

const searchDocs = [
  {
    path: "/",
    title: "Home",
    text: [profile.tagline, ...bio, ...news.map((item) => `${item.date} ${item.headline}`)].join(" "),
  },
  {
    path: "/research",
    title: "Research",
    text: [
      ...manuscripts.map((item) => `${item.citation} ${item.details}`),
      ...systems.map((item) => `${item.citation} ${item.details}`),
      ...reading.map((item) => `${item.title} ${item.text}`),
    ].join(" "),
  },
  {
    path: "/experience",
    title: "Experience",
    text: roles
      .map((role) => `${role.title} ${role.org} ${role.dates} ${role.points.join(" ")}`)
      .join(" "),
  },
  {
    path: "/teaching",
    title: "Teaching",
    text: teaching.map((item) => `${item.title} ${item.meta} ${item.text}`).join(" "),
  },
];

export default function SiteChrome({ children }) {
  const [path, setPath] = useState(() => normalize(window.location.pathname));
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeResult, setActiveResult] = useState(0);
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute("data-bs-theme") || "light"
  );

  useEffect(() => {
    const onPop = () => {
      setPath(normalize(window.location.pathname));
      setMenuOpen(false);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 4);
      setShowTop(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      const meta = event.metaKey || event.ctrlKey;
      if (meta && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      } else if (event.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [searchOpen]);

  const navigate = (to) => {
    const next = normalize(to);
    if (next !== normalize(window.location.pathname)) {
      window.history.pushState({}, "", next);
    }
    setPath(next);
    setMenuOpen(false);
    setSearchOpen(false);
    setQuery("");
    window.scrollTo(0, 0);
  };

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-bs-theme", next);
    localStorage.setItem("theme", next);
  };

  const results = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const pool = terms.length
      ? searchDocs.filter((doc) => terms.every((term) => `${doc.title} ${doc.text}`.toLowerCase().includes(term)))
      : searchDocs;
    return pool.map((doc) => {
      const source = doc.text.replace(/\s+/g, " ");
      let snippet = source.slice(0, 160);
      if (terms.length) {
        const at = source.toLowerCase().indexOf(terms[0]);
        if (at >= 0) {
          const start = Math.max(0, at - 50);
          snippet = `${start > 0 ? "…" : ""}${source.slice(start, start + 170)}${start + 170 < source.length ? "…" : ""}`;
        }
      }
      return { ...doc, snippet };
    });
  }, [query]);

  useEffect(() => {
    setActiveResult(0);
  }, [query, searchOpen]);

  const onSearchKey = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveResult((index) => Math.min(index + 1, Math.max(results.length - 1, 0)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveResult((index) => Math.max(index - 1, 0));
    } else if (event.key === "Enter" && results[activeResult]) {
      event.preventDefault();
      navigate(results[activeResult].path);
    }
  };

  return (
    <RouteContext.Provider value={{ path, navigate }}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="nav-inner">
          <a
            className="navbar-brand"
            href="/"
            onClick={(event) => {
              event.preventDefault();
              navigate("/");
            }}
          >
            <img src="/portrait.JPG" width="24" height="24" alt="" />
            {profile.name}
          </a>
          <button
            className="nav-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? "close" : "menu"} />
          </button>
          <ul className={`nav-links${menuOpen ? " open" : ""}`}>
            {pages.map((page) => (
              <li key={page.path}>
                <a
                  className={`nav-link${path === page.path ? " active" : ""}`}
                  href={page.path}
                  aria-current={path === page.path ? "page" : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    navigate(page.path);
                  }}
                >
                  {page.label}
                </a>
              </li>
            ))}
            <li>
              <a
                className="nav-link"
                href={profile.resume}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                Resume
              </a>
            </li>
          </ul>
          <div className="nav-actions">
            <button className="icon-button" type="button" aria-label="Search site" onClick={() => setSearchOpen(true)}>
              <Icon name="search" />
            </button>
            <button
              className="icon-button"
              type="button"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              onClick={toggleTheme}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} />
            </button>
          </div>
        </div>
      </header>

      <main id="main" className="site-container">
        {children}
      </main>

      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <h2 className="footer-heading">About</h2>
            <p>
              {profile.name}
              <br />
              {profile.title}
              <br />
              {profile.institution}
            </p>
          </div>
          <div>
            <h2 className="footer-heading">Contact</h2>
            <p>
              <a href={`mailto:${profile.email}`}>
                <Icon name="mail" /> {profile.email}
              </a>
              <br />
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <Icon name="linkedin" /> LinkedIn
              </a>
              <br />
              {profile.location}
            </p>
          </div>
          <div>
            <h2 className="footer-heading">Links</h2>
            <p>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <Icon name="github" /> GitHub
              </a>
              <br />
              <a href={profile.resume} target="_blank" rel="noopener noreferrer">
                <Icon name="resume" /> Resume
              </a>
            </p>
            <p>
              Layout inspired by{" "}
              <a href="https://github.com/sbryngelson/academic-website-template" target="_blank" rel="noopener noreferrer">
                sbryngelson’s academic website template
              </a>
              .
            </p>
          </div>
          <div className="footer-copyright">© {new Date().getFullYear()} {profile.name}</div>
        </div>
      </footer>

      <button
        className={`back-to-top${showTop ? " visible" : ""}`}
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <Icon name="up" />
      </button>

      {searchOpen && (
        <div
          className="search-overlay"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="search-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Search site"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="search-input-wrap">
              <Icon name="search" />
              <input
                className="search-input"
                autoFocus
                placeholder="Search pages…"
                value={query}
                aria-label="Search pages"
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={onSearchKey}
              />
              <kbd className="search-kbd">ESC</kbd>
            </div>
            <div className="search-results">
              {results.length === 0 && <p className="empty-note" style={{ padding: "0.75rem" }}>No matching pages.</p>}
              {results.map((result, index) => (
                <button
                  key={result.path}
                  type="button"
                  className={`search-result${index === activeResult ? " active" : ""}`}
                  onMouseEnter={() => setActiveResult(index)}
                  onClick={() => navigate(result.path)}
                >
                  <span className="search-result-title">{result.title}</span>
                  <span className="search-result-snippet">{result.snippet}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </RouteContext.Provider>
  );
}
