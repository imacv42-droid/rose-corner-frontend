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

const svg = (d) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d}
  </svg>
);

const UserIcon = svg(<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>);
const HeartIcon = svg(<path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z" />);
const BagIcon = svg(<><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></>);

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

        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span></span><span></span><span></span>
        </button>

        <div className="hright">
          <a href="#contact" className="icon-btn" aria-label="Profile" title="Profile">
            {UserIcon}
          </a>

          <div className="wish-wrap">
            <button
              type="button"
              className="icon-btn"
              aria-label={`Wishlist, ${items.length} items`}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              {HeartIcon}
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
            className="icon-btn"
            aria-label={`Cart, ${cart.count} items`}
            onClick={() => cart.setOpen(true)}
          >
            {BagIcon}
            <span className="wish-count">{cart.count}</span>
          </button>

        </div>
      </div>
      {open && <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
        {menus.map((menu) => <a key={menu.label} href={menu.href} onClick={close}>{menu.label}</a>)}
      </nav>}
    </header>
  );
}
