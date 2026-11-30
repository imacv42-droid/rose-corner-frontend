import { useState } from "react";

const empty = { name: "", phone: "", email: "" };

export default function ConsultForm() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setStatus({ type: "err", text: "Please fill in name, email and phone." });
      return;
    }

    setSending(true);
    setStatus({ type: "", text: "Sending..." });

    try {
      const res = await fetch("/api/consult", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus({ type: "ok", text: "Thank you! Our floral curator will contact you within 2 hours." });
        setForm(empty);
      } else {
        setStatus({ type: "err", text: data.message || "Something went wrong. Please try again." });
      }
    } catch {
      setStatus({ type: "err", text: "Network error. Please try again or WhatsApp us directly." });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="consult">
      <div className="wrap consult-grid">
        <div>
          <span className="eyebrow light">Bespoke consultations</span>
          <h2>Planning an Auspicious Celebration?</h2>
          <p className="lead">Connect directly with our master florists. Share your ceremonial date, attire color swatches, or temple specifications for a curated floral recommendation and transparent estimate.</p>
          <div className="contact-line">
            <div className="ci">☎</div>
            <div><small>Direct atelier helpline</small><span>+91 95241 12464 / +91 8015730107</span></div>
          </div>
          <div className="contact-line">
            <div className="ci">⌂</div>
            <div><small>Flagship floral atelier</small><span>South Gate • Near By Suganya Hotel, Madurai</span></div>
          </div>
          <a href="https://wa.me/919524112464" className="btn btn-outline">💬 WhatsApp Atelier Direct</a>
        </div>

        <div className="formcard">
          <h3>Book a Floral Consultation</h3>
          <p className="sub">Our lead floral curator will respond within 2 hours with customized options.</p>
          <form onSubmit={onSubmit} noValidate>
            <div className="fgrid">
              <div>
                <label htmlFor="name">Your Full Name</label>
                <input id="name" name="name" value={form.name} onChange={onChange} placeholder="e.g. Enter Your Name" />
              </div>
              <div>
                <label htmlFor="phone">WhatsApp / Contact Number</label>
                <input id="phone" name="phone" type="tel" value={form.phone} onChange={onChange} placeholder="Mobile Number" />
              </div>
              <div className="full">
                <label htmlFor="email">Email Address</label>
                <input id="email" name="email" type="email" value={form.email} onChange={onChange} placeholder="Enter Your Gmail Address" />
              </div>
            </div>
            <button type="submit" className="btn btn-grad submit" disabled={sending}>
              {sending ? "Sending..." : "Submit Consultation Request"}
            </button>
            <div className={`status ${status.type}`} role="status">{status.text}</div>
          </form>
          <div className="note">Zero obligation • Complimentary palette matching consultation</div>
        </div>
      </div>
    </section>
  );
}
