export default function Location() {
  const ADDRESS = "Strada Mărului 1, 215200 Motru";
  const MAPS_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2830.974260451842!2d22.9664561!3d44.801713199999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47521521adf28f9d%3A0x6dfceb913e89a1f0!2sGentleman!5e0!3m2!1sen!2sro!4v1781090410198!5m2!1sen!2sro";
  const MERO_URL = "https://mero.ro/p/gentlemanmotru?utm_source=app_profile_share_button";
  const ACCENT = "#CCFF00";

  const HOURS = [
    { label: "Cu programare", time: "09:00 – 19:00" },
    { label: "Fără programare", time: "09:00 – 17:00" },
  ];

  return (
    <section style={{ background: "#111", color: "#fff", padding: "6rem 1.5rem", fontFamily: "'Barlow Condensed', sans-serif" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "4rem", alignItems: "stretch" }}>
        <div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.25rem, 4vw, 3.5rem)", fontWeight: 900, lineHeight: 1.1, margin: "0 0 1rem" }}>
            Te așteptăm<br /><span style={{ color: ACCENT }}>cu drag.</span>
          </h2>
          <p style={{ fontSize: "1.35rem", opacity: 0.7, margin: "0 0 2.5rem" }}>{ADDRESS}</p>

          <div style={{ border: "1px solid rgba(255,255,255,0.15)", borderRadius: "12px", padding: "1.75rem" }}>
            <h3 style={{ fontSize: "1.75rem", fontWeight: 700, margin: 0 }}>Program de lucru</h3>
            <p style={{ fontSize: "1.2rem", opacity: 0.6, margin: "0.25rem 0 1rem" }}>Marți – Sâmbătă</p>

            {HOURS.map(({ label, time }) => (
              <div key={label} style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "0.5rem", padding: "1.1rem 0", borderTop: "1px solid rgba(255,255,255,0.15)" }}>
                <span style={{ fontSize: "1.35rem" }}>{label}</span>
                <span style={{ fontSize: "2rem", fontWeight: 700, color: ACCENT, whiteSpace: "nowrap" }}>{time}</span>
              </div>
            ))}

            <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "1.1rem", borderTop: "1px solid rgba(255,255,255,0.15)", fontSize: "1.2rem", opacity: 0.55 }}>
              <span>Duminică – Luni</span>
              <span>Închis</span>
            </div>
          </div>

          <a href={MERO_URL} target="_blank" rel="noopener noreferrer" style={{
            display: "block", textAlign: "center", marginTop: "1.5rem", padding: "1.15rem 2rem",
            background: ACCENT, color: "#000", borderRadius: "12px", fontWeight: 700, fontSize: "1rem",
            letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none",
          }}>
            Programează-te pe Mero →
          </a>
        </div>

        <iframe src={MAPS_EMBED_URL} width="100%" height="100%"
          style={{ border: 0, borderRadius: "12px", minHeight: "400px", filter: "grayscale(100%) invert(90%)" }}
          allowFullScreen loading="lazy" title="Locație Gentleman Studio" />
      </div>
    </section>
  );
}
