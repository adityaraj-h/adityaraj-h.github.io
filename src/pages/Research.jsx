import { useEffect, useState } from "react";
import { manuscripts, profile, reading, systems } from "../data";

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
        Most of what I have done so far sits inside production search systems and a few projects from college.
        I have one co-authored manuscript. The questions I want a graduate program for are the ones those systems
        left open: filtered vector search, and how to judge a model when the query is underspecified.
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
          <h2>Manuscript</h2>
          {shownManuscripts.map((item) => (
            <Entry key={item.id} item={item} />
          ))}
        </section>
      )}

      {shownSystems.length > 0 && (
        <section className="section-card">
          <h2>Selected systems</h2>
          {shownSystems.map((item) => (
            <Entry key={item.id} item={item} />
          ))}
        </section>
      )}

      {shownReading.length > 0 && (
        <section className="section-card">
          <h2>What I want to study</h2>
          {shownReading.map((item) => (
            <article className="reading-item" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
          {!terms.length && (
            <p>
              The courses I want that degree to rest on are natural language processing, machine learning, and
              database systems.
            </p>
          )}
        </section>
      )}
    </div>
  );
}
