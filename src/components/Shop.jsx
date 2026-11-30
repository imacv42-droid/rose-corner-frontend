import { useState } from "react";

const filters = ["All Signature Maalai", "Kalyana Vivaham", "Pon Alaipu & Reception", "Cardamom & Lotus", "Temple Simmaasanam"];

const products = [
  { id: "prod-maharani", img: "/images/maharani-product.jpg", badge: "Pair Set", filter: "Kalyana Vivaham", name: "Maharani Rose & Malligai Pair", tags: ["Pure Madurai Malli", "Red Dutch Rose"], desc: "Dense layered petals interwoven with tender jasmine buds and hand-tied metallic gold thread tassels.", price: "₹14,500", priceNote: "Starting from", unit: "/ Pair", cta: "Order Pair" },
  { id: "prod-pon-alaipu", img: "/images/pon-alaipu.jpg", badge: "Aromatic", filter: "Cardamom & Lotus", name: "Pon Alaipu Royal Cardamom Weave", tags: ["Idukki Cardamom", "Lotus Bud"], desc: "Hand-threaded first-grade green cardamom strung with fresh lotus flowers and gold ribbon rosettes.", price: "₹8,900", priceNote: "Single piece", unit: "", cta: "Order Now" },
  { id: "prod-kaathu-kuthu", img: "/images/kaathu-kuthu.jpg", badge: "Featherlight", filter: "Pon Alaipu & Reception", name: "Kaathu Kuthu Petite Maalai", tags: ["Under 180 grams", "Gentle Petals"], desc: "Ultralight formulation safe for tender baby shoulders, adorned with non-irritating petals and soft silk tassels.", price: "₹3,400", priceNote: "Custom muzham", unit: "", cta: "Order Now" },
  { id: "prod-simmaasanam", img: "/images/simmaasanam.jpg", badge: "Sacred", filter: "Temple Simmaasanam", name: "Simmaasanam Temple Tulasi Weave", tags: ["Pure Krishna Tulasi", "6 Muzham Reach"], desc: "Conducted according to strict agamic purity rules, with thick tulasi braids and vibrant marigold crown knots.", price: "₹6,200", priceNote: "Alankaram unit", unit: "", cta: "Order Now" },
];

export default function Shop() {
  const [active, setActive] = useState(filters[0]);
  const visible = active === filters[0] ? products : products.filter((p) => p.filter === active);

  return (
    <section id="shop" className="section shop">
      <div className="wrap">
        <div className="center">
          <span className="eyebrow">Artisanal masterworks</span>
          <h2>The Signature Garland Collection</h2>
          <p>Every maalai is individually knotted using natural organic cotton threads. Never chilled with harmful preservatives, ensuring radiant aromatic purity throughout your sacred muhurtham.</p>
        </div>

        <div className="chips">
          {filters.map((f) => (
            <button key={f} className={`chip ${active === f ? "on" : ""}`} onClick={() => setActive(f)}>{f}</button>
          ))}
        </div>

        <div className="grid4">
          {visible.map((p) => (
            <article className="prod" id={p.id} key={p.id}>
              <div className="ph prod-ph">
                <img src={p.img} alt={p.name} />
                <span className="tag">{p.badge}</span>
                <span className="fav">♡</span>
              </div>
              <div className="prod-body">
                <div className="chips2">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="price">
                  <small>{p.priceNote}</small>
                  <b>{p.price} <span className="unit">{p.unit}</span></b>
                </div>
                <div className="btns">
                  <a className="btn btn-ghost" href="#contact">Customize</a>
                  <a className="btn btn-grad" href="#contact">{p.cta}</a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="fitting" id="fitting">
          <div>
            <h4>Looking for Bespoke Heights or Floral Palette Twinning?</h4>
            <p>We match the garland weave to the bride's saree border color and the groom's sherwani or angavastram gold zari.</p>
          </div>
          <a href="#contact" className="btn btn-grad">Schedule Atelier Fitting</a>
        </div>
      </div>
    </section>
  );
}