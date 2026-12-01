import { useState } from "react";
import "./Header.css";
import { useWishlist } from "../WishlistContext.jsx";
import { useCart } from "../CartContext.jsx";

const menus = [
  { label: "Home", href: "#top" },
  {
    label: "Services",
    href: "#services",
    items: [
      { label: "Royal Vivaham & Bridal Garlands", href: "#svc-bridal" },
      { label: "Ceremonial Maalai", href: "#svc-maalai" },
      { label: "Temple & Saami Simmaasanam", href: "#svc-temple" },
      { label: "Stage & Mandapam Scenography", href: "#svc-mandapam" },
      { label: "Seemantham & Cradle Decor", href: "#svc-cradle" },
      { label: "Daily Deity & Puja Subscriptions", href: "#svc-puja" },
    ],
  },
  {
    label: "Garland Collections & Shop",
    href: "#shop",
    items: [
      { label: "Maharani Rose & Malligai Pair", href: "#prod-maharani" },
      { label: "Pon Alaipu Royal Cardamom Weave", href: "#prod-pon-alaipu" },
      { label: "Kaathu Kuthu Petite Maalai", href: "#prod-kaathu-kuthu" },
      { label: "Simmaasanam Temple Tulasi Weave", href: "#prod-simmaasanam" },
      { label: "Bespoke Heights & Palette Fitting", href: "#fitting" },
    ],
  },
  {
    label: "Event Decoration",
    href: "#services",
    items: [
      { label: "Stage & Mandapam Decor", href: "#svc-mandapam" },
      { label: "Seemantham & Cradle Decor", href: "#svc-cradle" },
      { label: "Temple Thoranam", href: "#svc-temple" },
      { label: "Brass Urli & Floral Pathway", href: "#svc-mandapam" },
      { label: "Request a Proposal", href: "#contact" },
    ],
  },
  {
    label: "About Us",
    href: "#craft",
    items: [
      { label: "The Sacred Art of Weaving", href: "#craft" },
      { label: "Tender Dawn Sorting", href: "#pillar-dawn" },
      { label: "Cold-Chain Delivery", href: "#cold-chain" },
      { label: "Heritage Manual & Bloom Guide", href: "#craft" },
    ],
  },
  {
    label: "Gallery",
    href: "#gallery",
    items: [
      { label: "Kavitha & Arvind — Wedding", href: "#review-kavitha" },
      { label: "Meenakshi Sundaram — Family", href: "#review-meenakshi" },
      { label: "Dr. R. Natarajan — Temple", href: "#review-natarajan" },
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
  const { items, remove, clear } = useWishlist();
  const cart = useCart();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header" id="top">
      <div className="wrap header-inner">
        <a href="#top" className="brand" aria-label="Rose Corner home">
          <img className="brand-logo" src="/images/logo.png" alt="Rose Corner logo" />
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
          <div className="wish-wrap">
            <button
              type="button"
              className="wish-btn"
              aria-label={`Wishlist, ${items.length} items`}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              ♡
              <span className="wish-count">{items.length}</span>
            </button>

            {open && (
              <div className="wish-panel">
                <h4>Your Wishlist</h4>
                {items.length === 0 ? (
                  <p className="wish-empty">Products-la ♡ heart click pannunga, idhu inga save aagum.</p>
                ) : (
                  items.map((i) => (
                    <div className="wish-row" key={i.id}>
                      <img src={i.img} alt="" />
                      <div>
                        <a href={`#${i.id}`} onClick={close}>{i.name}</a>
                        <small>{i.price}</small>
                      </div>
                      <button type="button" className="wish-remove" aria-label="Remove" onClick={() => remove(i.id)}>×</button>
                    </div>
                  ))
                )}
                {items.length > 0 && (
                  <div className="wish-foot">
                    <button type="button" className="wish-clear" onClick={clear}>Clear all</button>
                    <a className="btn btn-grad btn-sm" href="#contact" onClick={close}>Enquire</a>
                  </div>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            className="wish-btn"
            aria-label={`Cart, ${cart.count} items`}
            onClick={() => cart.setOpen(true)}
          >
            🛍
            <span className="wish-count">{cart.count}</span>
          </button>

          <a href="#contact" className="btn btn-grad btn-sm">Book Decoration</a>
        </div>
      </div>
    </header>
  );
}