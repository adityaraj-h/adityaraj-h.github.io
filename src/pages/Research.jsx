import { useEffect, useState } from "react";
import { manuscripts, profile, reading, systems, proj } from "../data";

function Entry({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <article className="pub-entry">
      <div className="entry-top">
        <p className="pub-cite">{item.citation}</p>
        <span className="year-badge">{item.badge}</span>
      </div>
      {item.tags && (
        <div className="chip-container stack">
          {item.tags.map((tag) => (
            <span className="chip" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      )}
      <div className="pub-actions">
        <button
          className="btn-pill"
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Hide" : "Details"}
        </button>
      </div>
      {open && <p className="pub-details">{item.details}</p>}
    </article>
  );
}

export default function Research() {
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.title = `Research - ${profile.name}`;
  }, []);

  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (item) => {
    if (!terms.length) return true;
    const haystack = `${item.citation} ${item.details} ${(item.tags || []).join(" ")} ${item.badge}`.toLowerCase();
    return terms.every((term) => haystack.includes(term));
  };

  const shownManuscripts = manuscripts.filter(matches);
  const shownSystems = systems.filter(matches);
  const shownProjects = proj.filter(matches);
  const shownReading = reading.filter((item) => {
    if (!terms.length) return true;
    const haystack = `${item.title} ${item.text}`.toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
  const nothing = shownManuscripts.length === 0 && shownSystems.length === 0 && shownReading.length === 0;

  return (
    <div className="fade-in">
      <h1>Research</h1>
      <p className="lede">
      </p>

      <input
        className="pub-search"
        type="search"
        value={query}
        placeholder="Filter by title, system, or tool…"
        aria-label="Filter research"
        onChange={(event) => setQuery(event.target.value)}
      />

      {nothing && <p className="empty-note">Nothing matches that filter.</p>}

      {shownManuscripts.length > 0 && (
        <section className="section-card">
          <h2>Vision based Infant Monitoring</h2>
          {shownManuscripts.map((item) => (
            <Entry key={item.id} item={item} />
          ))}
        </section>
      )}

      {shownSystems.length > 0 && (
        <section className="section-card">
          <h2>Search and Retrieval</h2>
          {shownSystems.map((item) => (
            <Entry key={item.id} item={item} />
          ))}
        </section>
      )}
      {shownProjects.length > 0 && (
        <section className="section-card">
          <h2>Object detection & face recognition</h2>
          {shownProjects.map((item) => (
            <Entry key={item.id} item={item} />
          ))}
        </section>
      )}
    </div>
  );
}
