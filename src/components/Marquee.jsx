import { marqueeWords } from "../data";

export default function Marquee() {
  // Daftar diulang dua kali agar putarannya tanpa putus
  const items = [...marqueeWords, ...marqueeWords, ...marqueeWords, ...marqueeWords];
  const loop = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {loop.map((w, i) => (
          <span className="marquee__item" key={i}>{w} ✦</span>
        ))}
      </div>
    </div>
  );
}
