import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "../data";

// Banner proyek unggulan; tombol Next berganti ke proyek berikutnya
export default function Featured() {
  const [index, setIndex] = useState(0);
  const p = projects[index];

  return (
    <section className="section" aria-label="Proyek unggulan">
      <h2>Sedang diputar</h2>
      <div className="featured">
        <motion.div
          key={p.id}
          className="featured__body"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h3>{p.title}</h3>
          <p>{p.detail}</p>
          <a className="btn btn--play" href={p.link}>Buka proyek</a>
        </motion.div>
        <button className="btn btn--rect" onClick={() => setIndex((index + 1) % projects.length)}>
          Next
        </button>
      </div>
    </section>
  );
}
