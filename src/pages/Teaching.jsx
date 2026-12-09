import { useEffect } from "react";
import { profile, teaching } from "../data";

export default function Teaching() {
  useEffect(() => {
    document.title = `Teaching - ${profile.name}`;
  }, []);

  return (
    <div className="fade-in">
      <h1>Teaching</h1>
      <p className="lede">
        I enjoy breaking down difficult concepts and explaining them in a way that is easy to understand. These are my teaching experiences.  
      </p>
      <section className="section-card">
        <ul className="teaching-list">
          {teaching.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong>
              <span className="meta">{item.meta}</span>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
