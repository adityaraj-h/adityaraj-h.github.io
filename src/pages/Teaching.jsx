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
        I have not been a university teaching assistant. The teaching I have done is smaller than that, and it is
        the part of this work I want to grow. At a master’s program I hope to assist a course and to mentor
        students who are still finding their footing, the way my own mentors did.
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
