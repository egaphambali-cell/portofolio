import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { profile } from "../data";

const COLS = 8;
const ROWS = 5;
const COLORS = ["#5a0b0b", "#7a1010", "#3a0707", "#9b1515"];

// Satu blok: bergerak menjauh dari tengah sesuai progres scroll
function Block({ index, progress }) {
  const col = index % COLS;
  const row = Math.floor(index / COLS);
  const dx = (col - (COLS - 1) / 2) * 260;
  const dy = (row - (ROWS - 1) / 2) * 260;
  const spin = ((index * 37) % 90) - 45;

  const x = useTransform(progress, [0.05, 0.7], [0, dx]);
  const y = useTransform(progress, [0.05, 0.7], [0, dy]);
  const rotate = useTransform(progress, [0.05, 0.7], [0, spin]);
  const opacity = useTransform(progress, [0.5, 0.75], [1, 0]);

  return (
    <motion.div
      className="hero__block"
      style={{ x, y, rotate, opacity, background: COLORS[(col * 3 + row) % COLORS.length] }}
    />
  );
}

export default function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="home" className="hero" ref={ref}>
      <div className="hero__sticky">
        <div className="hero__content">
          <div className="poster" aria-hidden="true">{profile.shortName[0]}</div>
          <div className="hero__title">
            <h1>{profile.name}</h1>
            <p className="hero__role">{profile.role}</p>
            <p className="hero__label">Profil singkat &gt;</p>
            <p>{profile.intro}</p>
            <a className="btn btn--outline" href="#projects">Lihat proyek saya</a>
          </div>
        </div>

        {!reduce && (
          <div className="hero__wall" aria-hidden="true">
            {Array.from({ length: COLS * ROWS }).map((_, i) => (
              <Block key={i} index={i} progress={scrollYProgress} />
            ))}
          </div>
        )}
        {!reduce && <span className="hero__hint">Scroll untuk membuka</span>}
      </div>
    </section>
  );
}
