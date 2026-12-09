import { useEffect } from "react";
import { courses, education, profile, roles, skillGroups } from "../data";

export default function Experience() {
  useEffect(() => {
    document.title = `Experience - ${profile.name}`;
  }, []);

  return (
    <div className="fade-in">
      <h1>Experience</h1>
      <p className="lede">
        I am a Software Engineer specializing in backend development, search engineering and Data. 
        I currently work at IBM with the Data & AI team, where I build full-stack AI-powered applications that 
        solve critical business problems. My work spans from architecting large-scale enterprise data pipelines 
        in Snowflake to developing and deploying enterprise-grade AI assistants powered by Large Language Models.   
      </p>

      <section className="section-card">
        {roles.map((role) => (
          <article className="role" key={`${role.org}-${role.dates}`}>
            <div className="entry-top role-head">
              <div>
                <h2>{role.title}</h2>
                <p className="role-org">
                  {role.org} · {role.place}
                </p>
              </div>
              <span className="year-badge">{role.dates}</span>
            </div>
            <ul>
              {role.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="section-card">
        <h2>Education</h2>
        <article className="role">
          <div className="entry-top role-head">
            <div>
              <h2>{education.degree}</h2>
              <p className="role-org">
                {education.school} · {education.place}
              </p>
            </div>
            <span className="year-badge">{education.dates}</span>
          </div>
        </article>
      </section>

      <section className="section-card">
        <h2>Technical proficiency</h2>
        {skillGroups.map((group) => (
          <div className="skill-block" key={group.label}>
            <p className="skill-label">{group.label}</p>
            <div className="chip-container">
              {group.items.map((item) => (
                <span className="chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="section-card">
        <h2>Coursework</h2>
        <div className="course-grid">
          <div>
            <h3>Fundamentals</h3>
            <ul>
              {courses.fundamentals.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>Further courses</h3>
            <ul>
              {courses.further.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
