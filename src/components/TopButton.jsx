import { useEffect, useState } from "react";

export default function TopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;
  return (
    <button className="btn top-btn" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
      ↑ Atas
    </button>
  );
}
