import { useState } from "react";
import { profile } from "../data";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const data = new FormData(e.target);
    const subject = encodeURIComponent(`Pesan dari ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\nBalas ke: ${data.get("email")}`);
    // Sementara memakai aplikasi email pengunjung. Bisa diganti layanan form nanti.
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <section id="contact" className="section">
      <h2>Kontak</h2>
      <form className="form card" onSubmit={handleSubmit}>
        <label>Nama<input name="name" required /></label>
        <label>Email<input name="email" type="email" required /></label>
        <label>Pesan<textarea name="message" required /></label>
        <button className="btn" type="submit">Kirim pesan</button>
        {sent && <p role="status">Aplikasi email Anda terbuka. Kirim dari sana untuk menyelesaikan.</p>}
      </form>
    </section>
  );
}
