import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Tabs from "./Tabs";
import { projects, projectFilters } from "../data";

export const POSTER_COLORS = [
  "linear-gradient(160deg, #c4262b, #2e0606)",
  "linear-gradient(160deg, #8a1c5e, #1b0505)",
  "linear-gradient(160deg, #1d3b6e, #0c0202)",
  "linear-gradient(160deg, #b5541a, #2e0606)",
];

export default function Projects() {
  const [filter, setFilter] = useState("Semua");
  const [selected, setSelected] = useState(null);
  const carouselRef = useRef(null);

  const shown = projects.filter((p) => filter === "Semua" || p.category === filter);

  // Tutup modal dengan tombol Escape
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const slide = (dir) =>
    carouselRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });

  return (
    <section id="projects" className="section">
      <h2>Proyek</h2>
      <Tabs options={projectFilters} value={filter} onChange={setFilter} label="Filter proyek" />

      {shown.length === 0 ? (
        <p style={{ marginTop: "1.5rem" }}>Belum ada proyek di kategori ini.</p>
      ) : (
        <div className="carousel" ref={carouselRef}>
          {shown.map((p) => (
            <button
              key={p.id}
              className="poster-card"
              style={{ background: POSTER_COLORS[p.id % POSTER_COLORS.length] }}
              onClick={() => setSelected(p)}
              aria-label={`Buka detail ${p.title}`}
            >
              <div className="poster-card__info">
                <h3>{p.title}</h3>
                <span>{p.category}</span>
              </div>
            </button>
          ))}
        </div>
      )}

      <div className="carousel-controls">
        <button className="btn" onClick={() => slide(-1)}>Kembali</button>
        <button className="btn" onClick={() => slide(1)}>Lanjut</button>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="card modal"
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              initial={{ y: 40 }}
              animate={{ y: 0 }}
              exit={{ y: 40, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h3>{selected.title}</h3>
              <p style={{ marginTop: "0.6rem" }}>{selected.detail}</p>
              <div>{selected.stack.map((s) => <span className="tag" key={s}>{s}</span>)}</div>
              <a className="btn" href={selected.link}>Buka proyek</a>
              <button className="btn btn--outline" onClick={() => setSelected(null)}>Tutup</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
