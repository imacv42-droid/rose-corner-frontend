const services = [
  { id: "svc-bridal", img: "/images/maharani-pair.jpg", tag: "Heritage Masterpiece", title: "Royal Vivaham & Bridal Garlands", body: "Bespoke bridal and groom sets woven with Dutch roses, delicate baby's breath, and pure Madurai malli. Balanced lightweight designs for ceremonial comfort.", meta: "Pairs & twinning sets", cta: "View Weaves →", href: "#shop" },
  { id: "svc-maalai", img: "/images/ceremonial-maalai.jpg", tag: "Tradition", title: "Ceremonial Maalai", body: "Curated designs for Kaathu Kuthu (Ear Piercing), Pon Alaipu, Mapillai Alaipu, Sadangu, and Manjal Neeratu celebrations with customized sizing.", meta: "Specialized rituals", cta: "Custom Orders →", href: "#contact" },
  { id: "svc-temple", img: "/images/temple-thoranam.jpg", tag: "Temple Grade", title: "Temple & Saami Simmaasanam", body: "Reverent temple gopuram thoranam weaves, deity diamond rose jada, utsavar vahana garlands, and opulent floral thrones crafted with fresh sacred tulasi.", meta: "Sacred sanctum", cta: "Temple Inquiries →", href: "#contact" },
  { id: "svc-mandapam", img: "/images/mandapam-stage.jpg", tag: "Architecture", title: "Stage & Mandapam Scenography", body: "Large-scale botanical setups, floral ceilings, brass urli pathways, and bespoke reception backdrops engineered by our floral architects.", meta: "Turnkey event decor", cta: "Request Proposal →", href: "#contact" },
  { id: "svc-cradle", img: "/images/cradle-decor.jpg", tag: "Blessings", title: "Seemantham & Cradle Decor", body: "Delicate floral cradles, traditional thottil alankaram, valaikappu bangles backdrop, and fragrant swings tailored with soft hypoallergenic blossoms.", meta: "Baby welcoming", cta: "Explore Themes →", href: "#contact" },
  { id: "svc-puja", img: "/images/puja-altar.jpg", tag: "Subscription", title: "Daily Deity & Puja Subscriptions", body: "Recurring dawn deliveries for ancestral portraits, home sanctums, and neighborhood temples. Consistent freshness delivered before morning prayers.", meta: "Daily & Friday plans", cta: "Subscribe →", href: "#contact" },
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <div className="head">
          <div>
            <span className="eyebrow">Occasion specialties</span>
            <h2>Authentic Ceremonial Adornments</h2>
          </div>
          <p>From auspicious baby milestones to grand royal vivaham mandapams, our master florists preserve classical South Indian temple threading traditions.</p>
        </div>
        <div className="grid3">
          {services.map((s) => (
            <article className="card" id={s.id} key={s.id}>
              <div className="ph card-ph">
                <img src={s.img} alt={s.title} />
                <span className="tag">{s.tag}</span>
              </div>
              <div className="card-body">
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <div className="card-foot">
                  <span>{s.meta}</span>
                  <a href={s.href}>{s.cta}</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}