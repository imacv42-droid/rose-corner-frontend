const pillars = [
  { id: "pillar-dawn", n: "01", title: "Tender Dawn Sorting", body: "Each blossom is inspected for stem strength, symmetry, and petal fullness before threading." },
  { id: "pillar-cotton", n: "02", title: "Pure Cotton Core", body: "We reject synthetic cords. Our maalai utilize breathable hand-spun cotton cords that preserve moisture naturally." },
  { id: "pillar-ergonomics", n: "03", title: "Cushioned Ergonomics", body: "Neckbands are specifically feathered with soft rose linings to protect delicate bridal skin throughout long rituals." },
  { id: "pillar-drop", n: "04", title: "Timed Muhurtham Drop", body: "Delivered within 90 minutes of the ceremonial exchange in sealed cold transport." },
];

export default function Craftsmanship() {
  return (
    <section id="craft" className="section">
      <div className="wrap craft">
        <div className="ph craft-img">
          <img src="/images/craft-hands.jpg" alt="Hands threading jasmine" />
          <div className="caption">
            <small>Atelier heritage</small>
            <strong>40 Years of Agamic Floristry</strong>
          </div>
          <div className="cold" id="cold-chain">
            <b>❄ Cold Chain Delivery</b>
            <p>Temperature maintained at 12°C from Madurai &amp; Nilgiris farms straight to the mandapam stage.</p>
          </div>
        </div>
        <div>
          <span className="eyebrow">Artisan lineage</span>
          <h2>The Sacred Art of Botanical Weaving</h2>
          <p className="lead">A wedding garland is not merely ornamental—it is a sacred seal of devotion, blessed with the aroma of auspicious beginnings. Our atelier honors ancient South Indian knotting principles that keep blooms buoyant, fresh, and fragrance-rich for over eighteen continuous hours.</p>
          <div className="pillars">
            {pillars.map((p) => (
              <div className="pillar" id={p.id} key={p.id}>
                <span className="pn">{p.n}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
          <a href="#contact" className="more">Read Our Heritage Manual &amp; Bloom Guide →</a>
        </div>
      </div>
    </section>
  );
}