import { useEffect, useState } from "react";
import { profile } from "../data";

const links = [
  { id: "home", label: "Home" },
  { id: "about", label: "Tentang" },
  { id: "projects", label: "Proyek" },
  { id: "contact", label: "Kontak" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");

  // Menandai menu sesuai bagian yang sedang tampil di layar
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    links.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="nav">
      <a className="nav__logo" href="#home">{profile.shortName}.dev</a>
      <nav className="nav__links" aria-label="Menu utama">
        {links.map((l) => (
          <a
            key={l.id}
            href={`#${l.id}`}
            className={`nav__link ${active === l.id ? "nav__link--active" : ""}`}
          >
            {l.label}
          </a>
        ))}
      </nav>
      <a className="btn btn--rect" href={profile.cvUrl} download>
        Unduh CV
      </a>
    </header>
  );
}
