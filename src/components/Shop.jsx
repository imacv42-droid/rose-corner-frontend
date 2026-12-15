import { useMemo, useState } from "react";
import { useWishlist } from "../WishlistContext.jsx";
import { useCart } from "../CartContext.jsx";

const filters = ["All Signature Maalai", "Kalyana Vivaham", "Pon Alaipu & Reception", "Cardamom & Lotus", "Temple Simmaasanam"];

const products = [
  { id: "prod-maharani", img: "/images/maharani-product.jpg", badge: "Pair Set", filter: "Kalyana Vivaham", name: "Maharani Rose & Malligai Pair", tags: ["Pure Madurai Malli", "Red Dutch Rose"], desc: "Dense layered petals interwoven with tender jasmine buds and hand-tied metallic gold thread tassels.", price: "₹14,500", value: 14500, priceNote: "Starting from", unit: "/ Pair" },
  { id: "prod-pon-alaipu", img: "/images/pon-alaipu.jpg", badge: "Aromatic", filter: "Cardamom & Lotus", name: "Pon Alaipu Royal Cardamom Weave", tags: ["Idukki Cardamom", "Lotus Bud"], desc: "Hand-threaded first-grade green cardamom strung with fresh lotus flowers and gold ribbon rosettes.", price: "₹8,900", value: 8900, priceNote: "Single piece", unit: "" },
  { id: "prod-kaathu-kuthu", img: "/images/kaathu-kuthu.jpg", badge: "Featherlight", filter: "Pon Alaipu & Reception", name: "Kaathu Kuthu Petite Maalai", tags: ["Under 180 grams", "Gentle Petals"], desc: "Ultralight formulation safe for tender baby shoulders, adorned with non-irritating petals and soft silk tassels.", price: "₹3,400", value: 3400, priceNote: "Custom muzham", unit: "" },
  { id: "prod-simmaasanam", img: "/images/simmaasanam.jpg", badge: "Sacred", filter: "Temple Simmaasanam", name: "Simmaasanam Temple Tulasi Weave", tags: ["Pure Krishna Tulasi", "6 Muzham Reach"], desc: "Conducted according to strict agamic purity rules, with thick tulasi braids and vibrant marigold crown knots.", price: "₹6,200", value: 6200, priceNote: "Alankaram unit", unit: "" },
];

export default function Shop() {
  const [active, setActive] = useState(filters[0]);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const { has, toggle } = useWishlist();
  const { add, items } = useCart();
  const visible = useMemo(() => {
    const matching = products.filter((p) =>
      (active === filters[0] || p.filter === active) &&
      `${p.name} ${p.desc} ${p.tags.join(" ")}`.toLowerCase().includes(query.trim().toLowerCase())
    );
    if (sort === "price-low") matching.sort((a, b) => a.value - b.value);
    if (sort === "price-high") matching.sort((a, b) => b.value - a.value);
    return matching;
  }, [active, query, sort]);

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

        <div className="shop-tools">
          <label className="shop-search">
            <span className="sr-only">Search garlands</span>
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search garlands..." />
          </label>
          <label className="shop-sort">Sort by
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
            </select>
          </label>
        </div>

        <div className="grid4">
          {visible.map((p) => {
            const saved = has(p.id);
            const inCart = items.some((i) => i.id === p.id);
            return (
              <article className="prod" id={p.id} key={p.id}>
                <div className="ph prod-ph">
                  <img src={p.img} alt={p.name} />
                  <span className="tag">{p.badge}</span>
                  <button
                    type="button"
                    className={`fav ${saved ? "on" : ""}`}
                    aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
                    aria-pressed={saved}
                    onClick={() => toggle({ id: p.id, name: p.name, img: p.img, price: p.price })}
                  >
                    {saved ? "♥" : "♡"}
                  </button>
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
                    <button
                      type="button"
                      className="btn btn-grad"
                      onClick={() => add({ id: p.id, name: p.name, img: p.img, price: p.price, value: p.value })}
                    >
                      {inCart ? "Added ✓" : "Add to cart"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {visible.length === 0 && <p className="shop-empty" role="status">No garlands match your search. Try another name or collection.</p>}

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
