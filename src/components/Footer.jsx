import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <h2>Mari bekerja sama.</h2>
        <p>Tertarik dengan karya saya? Hubungi saya di {profile.email}.</p>
        <p style={{ marginTop: "1.5rem" }}>© 2026 {profile.name}</p>
      </div>
    </footer>
  );
}
