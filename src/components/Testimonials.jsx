const reviews = [
  { id: "review-kavitha", quote: "Our wedding garlands arrived at Mayor Ramanathan Chettiar Hall at precisely 5:15 AM for our 6:00 AM muhurtham. The roses were dewy and crisp, and the scent of the Madurai jasmine filled the entire mandapam stage. Incredible craftsmanship!", name: "Kavitha & Arvind", meta: "Wedding at MRC Nagar • Chennai", initial: "K", tone: "pink" },
  { id: "review-meenakshi", quote: "For my daughter's Kaathu Kuthu, I was worried regular garlands would be too heavy or prickly for her skin. Rose Corner custom designed a featherlight baby garland with soft rosebuds. She wore it happily throughout the rituals.", name: "Meenakshi Sundaram", meta: "Family celebration • Coimbatore", initial: "M", tone: "pink" },
  { id: "review-natarajan", quote: "As temple trustees, we have relied on Rose Corner for our annual Brahmotsavam and deity simmaasanam thoranam for the past 7 years. The reverence, fresh tulasi strands, and architectural majesty they bring are unmatched.", name: "Dr. R. Natarajan", meta: "Temple heritage committee trustee", initial: "R", tone: "green" },
];

export default function Testimonials() {
  return (
    <section id="gallery" className="section testi">
      <div className="wrap">
        <div className="head">
          <div>
            <span className="eyebrow">Muhurtham memories</span>
            <h2>Blessings From Our Patrons</h2>
          </div>
          <div className="rating">★★★★★ 4.9 / 5 • Over 4,200+ Ceremonies</div>
        </div>
        <div className="grid3">
          {reviews.map((r) => (
            <div className="tcard" id={r.id} key={r.id}>
              <div className="stars">★★★★★</div>
              <q>{r.quote}</q>
              <div className="who">
                <div className={`av ${r.tone}`}>{r.initial}</div>
                <div>
                  <strong>{r.name}</strong>
                  <small>{r.meta}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}