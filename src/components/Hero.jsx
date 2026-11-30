export default function Hero() {
  return (
    <>
      <section className="hero">
        <img className="hero-bg" src="/images/hero.jpg" alt="Garland and brass lamp" />
        <div className="hero-shade" />
        <div className="wrap hero-copy">
          <span className="pill">★ Temple-grade pure floristry • Est. 1984</span>
          <h1>Sacred Blooms,<em>Timeless Ceremonies.</em></h1>
          <p className="lead">
            Bespoke handcrafted ceremonial maalai, deity simmaasanam adornments, and luxury
            wedding stage architecture woven with freshly harvested blossoms and time-honored
            South Asian heritage.
          </p>
          <div className="ctas">
            <a href="#shop" className="btn btn-grad">Explore Garland Collections →</a>
            <a href="#contact" className="btn btn-white">Book Event Consultation</a>
          </div>
          <div className="wa">
            <a href="https://wa.me/919524112464" className="btn btn-wa">Quick WhatsApp Order</a>
          </div>
          <div className="mini">
            <span>☀ 4:00 AM Fresh Harvest Batch</span>
            <span>✓ Zero Preservative Bath Guarantee</span>
            <span>🚚 Muhurtham Venue Cold-Chain Express</span>
          </div>
        </div>
      </section>
      <div className="strip">
        <div className="wrap strip-grid">
          <Item title="Dawn Harvest Guarantee" sub="Blossoms picked at 4:00 AM" />
          <Item title="100% Handcrafted Weave" sub="Zero artificial plastic wires" />
          <Item title="Weight & Length Tailored" sub="Customized in Muzham or Feet" />
          <Item title="Punctual Muhurtham Delivery" sub="Insulated temperature-safe courier" />
        </div>
      </div>
    </>
  );
}

function Item({ title, sub }) {
  return (
    <div className="strip-item">
      <div className="strip-ico">◷</div>
      <div>
        <strong>{title}</strong>
        <small>{sub}</small>
      </div>
    </div>
  );
}
