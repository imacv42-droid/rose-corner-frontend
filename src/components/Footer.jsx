const cols = [
  {
    title: "Ceremonial Maalai",
    items: [
      { label: "Kalyana Maalai (Wedding)", href: "#shop" },
      { label: "Sadangu & Manjal Neeratu", href: "#services" },
      { label: "Pon Alaipu & Reception", href: "#shop" },
      { label: "Kaathu Kuthu (Ear Piercing)", href: "#shop" },
      { label: "Simmaasanam & Royal Weaves", href: "#shop" },
      { label: "Varnamala & Rose Petal Rolls", href: "#shop" },
    ],
  },
  {
    title: "Temple & Venue",
    items: [
      { label: "Gopuram Floral Thoranam", href: "#services" },
      { label: "Maha Mandapam Canopies", href: "#services" },
      { label: "Koil Vahana Alankaram", href: "#services" },
      { label: "Stage Floral Architecture", href: "#services" },
      { label: "Brass Urli & Floral Pathway", href: "#services" },
      { label: "Deity Diamond Rose Jada", href: "#services" },
    ],
  },
  {
    title: "Atelier Care",
    items: [
      { label: "Morning Cold-Chain Delivery", href: "#craft" },
      { label: "Flower Longevity & Preservation", href: "#craft" },
      { label: "Bespoke Artisan Sourcing", href: "#craft" },
      { label: "Privacy Policy", href: "#contact" },
      { label: "Terms of Service", href: "#contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="fcols">
          <div>
            <div className="fbrand">ROSE CORNER</div>
            <p>Masters of traditional botanical architecture, heritage temple garlands, and opulent bridal adornments. Each strand woven in sacred reverence with early morning farm-picked jasmine, sevvanthi, and damask rose petals.</p>
            <a href="https://wa.me/919524112464" className="btn btn-grad btn-sm">Direct WhatsApp Atelier</a>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h4>{c.title}</h4>
              <ul>
                {c.items.map((i) => (
                  <li key={i.label}>
                    <a href={i.href} className="footer-link">{i.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="fbottom">
          <span>© 2025 Rose Corner Atelier. Certified temple-grade floristry.</span>
          <div>
            <span>Cold-chain express sourcing</span>
            <span>Pure natural threading</span>
            <span>Zero preservative bath</span>
          </div>
        </div>
      </div>
    </footer>
  );
}