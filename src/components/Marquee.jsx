const messages = [
  "Fresh 4:00 AM harvest guaranteed",
  "Traditional handcrafted weave",
  "Greater metro delivery radius",
  "Temple & venue express",
  "Quick WhatsApp: +91 95241 12464",
];

export default function Marquee() {
  // Duplicated so the loop is seamless
  const row = [...messages, ...messages];
  return (
    <div className="marquee" aria-label="Announcements">
      <div className="marquee-track">
        {row.map((t, i) => (
          <span className="marquee-item" key={i}>
            {t}
            <i className="marquee-dot">•</i>
          </span>
        ))}
      </div>
    </div>
  );
}