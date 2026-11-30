import "./Header.css";

const menus = [
  { label: "Home", href: "#top" },
  {
    label: "Services",
    href: "#services",
    items: [
      { label: "Royal Vivaham & Bridal Garlands", href: "#services" },
      { label: "Ceremonial Maalai", href: "#services" },
      { label: "Temple & Saami Simmaasanam", href: "#services" },
      { label: "Stage & Mandapam Scenography", href: "#services" },
      { label: "Seemantham & Cradle Decor", href: "#services" },
      { label: "Daily Deity & Puja Subscriptions", href: "#services" },
    ],
  },
  {
    label: "Garland Collections & Shop",
    href: "#shop",
    items: [
      { label: "Maharani Rose & Malligai Pair", href: "#shop" },
      { label: "Pon Alaipu Royal Cardamom Weave", href: "#shop" },
      { label: "Kaathu Kuthu Petite Maalai", href: "#shop" },
      { label: "Simmaasanam Temple Tulasi Weave", href: "#shop" },
      { label: "Bespoke Heights & Palette Fitting", href: "#contact" },
    ],
  },
  {
    label: "Event Decoration",
    href: "#services",
    items: [
      { label: "Stage & Mandapam Decor", href: "#services" },
      { label: "Seemantham & Cradle Decor", href: "#services" },
      { label: "Temple Thoranam", href: "#services" },
      { label: "Brass Urli & Floral Pathway", href: "#services" },
      { label: "Request a Proposal", href: "#contact" },
    ],
  },
  {
    label: "About Us",
    href: "#craft",
    items: [
      { label: "The Sacred Art of Weaving", href: "#craft" },
      { label: "Tender Dawn Sorting", href: "#craft" },
      { label: "Cold-Chain Delivery", href: "#craft" },
      { label: "Heritage Manual & Bloom Guide", href: "#craft" },
    ],
  },
  {
    label: "Gallery",
    href: "#gallery",
    items: [
      { label: "Blessings From Our Patrons", href: "#gallery" },
      { label: "Wedding Muhurtham Stories", href: "#gallery" },
      { label: "Temple Festival Reviews", href: "#gallery" },
    ],
  },
  {
    label: "Contact",
    href: "#contact",
    items: [
      { label: "Book a Floral Consultation", href: "#contact" },
      { label: "WhatsApp Atelier Direct", href: "https://wa.me/919524112464" },
      { label: "Mylapore & Alwarpet Atelier", href: "#contact" },
    ],
  },
];

export default function Header() {
  return (
    <header className="header" id="top">
      <div className="wrap header-inner">
        <a href="#top" className="brand">
          <div className="mark">R</div>
          <div>
            <div className="brand-name">Rose Corner</div>
            <small>Own Brand • South Gate, 2015</small>
          </div>
        </a>

        <nav className="nav">
          {menus.map((m, idx) =>
            m.items ? (
              <div className="nav-item" key={m.label}>
                <a href={m.href} className={idx === 0 ? "on" : ""}>
                  {m.label}
                  <span className="nav-caret">▾</span>
                </a>
                <div className="dropdown" role="menu">
                  {m.items.map((it) => (
                    <a key={it.label} href={it.href} role="menuitem">{it.label}</a>
                  ))}
                </div>
              </div>
            ) : (
              <div className="nav-item" key={m.label}>
                <a href={m.href} className={idx === 0 ? "on" : ""}>{m.label}</a>
              </div>
            )
          )}
        </nav>

        <div className="hright">
          <a href="#contact" className="btn btn-grad btn-sm">Book Decoration</a>
        </div>
      </div>
    </header>
  );
}