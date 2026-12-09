import { useEffect } from "react";
import { bio, news, profile } from "../data";
import { Icon } from "../components/Icons";

const bioLabels = ["Vector Search and Retrieval", "Natural language Processing"];

function BioParagraph({ text }) {
  const label = bioLabels.find((item) => text.startsWith(`${item}:`));
  if (!label) return <p>{text}</p>;
  return (
    <p>
      <strong>{label}:</strong>
      {text.slice(label.length + 1)}
    </p>
  );
}

export default function Home() {
  useEffect(() => {
    document.title = `${profile.name}`;
  }, []);

  return (
    <div className="fade-in home-grid">
      <div className="home-content">
        <h1 className="home-hero">{profile.name}</h1>
        <p className="home-hero-sub">{profile.tagline}</p>
        {bio.map((paragraph) => (
          <BioParagraph key={paragraph.slice(0, 32)} text={paragraph} />
        ))}
        <div className="chip-container">
          {profile.interests.map((interest) => (
            <span className="chip" key={interest}>
              {interest}
            </span>
          ))}
        </div>
      </div>

      <aside>
        <div className="profile-card">
          <img className="profile-photo" src="/portrait.JPG" width="140" height="140" alt="" />
          <p className="profile-name">{profile.name}</p>
          <p className="profile-title">{profile.title}</p>
          <p className="profile-institution">{profile.institution}</p>
          <div className="profile-links">
            <a className="icon-link" href={`mailto:${profile.email}`} title="Email" aria-label="Email">
              <Icon name="mail" />
            </a>
            <a className="icon-link" href={profile.github} target="_blank" rel="noopener noreferrer" title="GitHub" aria-label="GitHub">
              <Icon name="github" />
            </a>
            <a className="icon-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn" aria-label="LinkedIn">
              <Icon name="linkedin" />
            </a>
            <a className="icon-link" href={profile.resume} target="_blank" rel="noopener noreferrer" title="Resume" aria-label="Resume">
              <Icon name="resume" />
            </a>
          </div>
        </div>

        <div className="section-card">
          <h2>News</h2>
          <div>
            {news.map((item) => (
              <article className="news-item" key={item.date}>
                <div className="news-date">{item.date}</div>
                <p className="news-headline">{item.headline}</p>
              </article>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
