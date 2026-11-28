import { useState } from "react";
import Tabs from "./Tabs";
import { profile, education, experience, skills, skillFilters } from "../data";

export default function About() {
  const [filter, setFilter] = useState("Semua");
  const shown = skills.filter((s) => filter === "Semua" || s.category === filter);

  return (
    <section id="about" className="section">
      <h2>Tentang saya</h2>
      <div className="grid">
        <article className="card">
          <h3>Pendidikan</h3>
          {education.map((e) => (
            <p key={e.school} style={{ marginTop: "0.8rem" }}>
              <strong style={{ color: "#fff" }}>{e.school}</strong><br />
              {e.detail}<br />
              <span className="card__meta">{e.period}</span>
            </p>
          ))}
        </article>

        <article className="card">
          <h3>Pengalaman</h3>
          {experience.map((x) => (
            <p key={x.company} style={{ marginTop: "0.8rem" }}>
              <strong style={{ color: "#fff" }}>{x.role}</strong><br />
              {x.company}<br />
              <span className="card__meta">{x.period}</span><br />
              {x.summary}
            </p>
          ))}
        </article>

        <article className="card">
          <h3>Domisili</h3>
          <p style={{ marginTop: "0.8rem" }}>{profile.location}</p>
        </article>
      </div>

      <h2 style={{ marginTop: "4rem" }}>Keterampilan</h2>
      <Tabs options={skillFilters} value={filter} onChange={setFilter} label="Filter keterampilan" />
      <div style={{ marginTop: "1.2rem" }}>
        {shown.map((s) => (
          <span className="tag" key={s.name} style={{ fontSize: "1rem", padding: "0.2rem 1rem" }}>
            {s.name}
          </span>
        ))}
      </div>
    </section>
  );
}
