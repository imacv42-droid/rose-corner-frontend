import { useState } from "react";
import { useCart } from "../CartContext.jsx";

const API = import.meta.env.VITE_API_URL || "";
const WA_NUMBER = "919524112464";
const money = (n) => "₹" + Number(n).toLocaleString("en-IN");

function loadRazorpay() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve();
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = resolve;
    s.onerror = () => reject(new Error("Payment script load aagala"));
    document.body.appendChild(s);
  });
}

export default function Cart() {
  const { items, total, inc, dec, remove, clear, isOpen, setOpen } = useCart();
  const [form, setForm] = useState({ name: "", phone: "", address: "", pincode: "", date: "", notes: "" });
  const [pay, setPay] = useState("online");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });

  if (!isOpen) return null;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const orderText = (paidNote) => {
    const lines = items.map((i) => `${i.name} x${i.qty} = ${money(i.value * i.qty)}`).join("\n");
    return [
      "New order - Rose Corner",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Address: ${form.address}, ${form.pincode}`,
      `Delivery date: ${form.date}`,
      form.notes ? `Notes: ${form.notes}` : null,
      "",
      "Items:",
      lines,
      "",
      `Total: ${money(total)}`,
      `Payment: ${paidNote}`,
    ].filter((l) => l !== null).join("\n");
  };

  const sendToWhatsApp = (paidNote) => {
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(orderText(paidNote))}`, "_blank");
    clear();
    setOpen(false);
    setForm({ name: "", phone: "", address: "", pincode: "", date: "", notes: "" });
  };

  const payOnline = async () => {
    const orderRes = await fetch(`${API}/api/payment/order`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: items.map(({ id, qty }) => ({ id, qty })) }),
    });
    const order = await orderRes.json();
    if (!order.success) throw new Error(order.message || "Payment start aagala");

    const keyRes = await fetch(`${API}/api/payment/key`);
    const { keyId } = await keyRes.json();
    await loadRazorpay();

    const rz = new window.Razorpay({
      key: keyId,
      amount: order.amount,
      currency: order.currency,
      order_id: order.orderId,
      name: "Rose Corner",
      description: "Garland order",
      prefill: { name: form.name, contact: form.phone },
      theme: { color: "#de6b8b" },
      handler: async (resp) => {
        const v = await fetch(`${API}/api/payment/verify`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(resp),
        });
        const vd = await v.json();
        if (vd.success) {
          sendToWhatsApp(`PAID online (ID: ${resp.razorpay_payment_id})`);
        } else {
          setMsg({ type: "err", text: "Payment verify aagala. WhatsApp-la contact pannunga." });
        }
      },
      modal: { ondismiss: () => setBusy(false) },
    });
    rz.open();
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setMsg({ type: "", text: "" });
    if (!items.length) return setMsg({ type: "err", text: "Cart-la product illa." });
    if (!form.name || !form.phone || !form.address || !form.pincode || !form.date) {
      return setMsg({ type: "err", text: "Name, phone, address, pincode, delivery date venum." });
    }
    setBusy(true);
    try {
      if (pay === "online") await payOnline();
      else sendToWhatsApp("Cash on delivery");
    } catch (err) {
      setMsg({ type: "err", text: err.message || "Something went wrong." });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="cart-overlay" onClick={() => setOpen(false)}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Your cart">
        <div className="cart-head">
          <h3>Your Cart</h3>
          <button className="cart-x" onClick={() => setOpen(false)} aria-label="Close">×</button>
        </div>

        {items.length === 0 ? (
          <p className="cart-empty">Cart empty. Shop-la product-ah add pannunga.</p>
        ) : (
          <div className="cart-items">
            {items.map((i) => (
              <div className="cart-row" key={i.id}>
                <img src={i.img} alt="" />
                <div className="cart-info">
                  <strong>{i.name}</strong>
                  <small>{money(i.value)} each</small>
                  <div className="qty">
                    <button type="button" onClick={() => dec(i.id)}>−</button>
                    <span>{i.qty}</span>
                    <button type="button" onClick={() => inc(i.id)}>+</button>
                    <button type="button" className="cart-del" onClick={() => remove(i.id)}>Remove</button>
                  </div>
                </div>
                <b>{money(i.value * i.qty)}</b>
              </div>
            ))}
            <div className="cart-total"><span>Total</span><b>{money(total)}</b></div>
          </div>
        )}

        <form className="checkout" onSubmit={onSubmit} noValidate>
          <h4>Delivery details</h4>
          <div className="grid2">
            <input name="name" placeholder="Full name *" value={form.name} onChange={onChange} />
            <input name="phone" placeholder="Phone *" value={form.phone} onChange={onChange} />
            <input className="full" name="address" placeholder="Full address *" value={form.address} onChange={onChange} />
            <input name="pincode" placeholder="Pincode *" value={form.pincode} onChange={onChange} />
            <input name="date" type="date" value={form.date} onChange={onChange} />
            <textarea className="full" name="notes" placeholder="Notes (colour, muzham, etc.)" value={form.notes} onChange={onChange} />
          </div>

          <h4>Payment</h4>
          <label className="radio">
            <input type="radio" name="pay" value="online" checked={pay === "online"} onChange={() => setPay("online")} />
            Pay online (UPI / Card / Netbanking)
          </label>
          <label className="radio">
            <input type="radio" name="pay" value="cod" checked={pay === "cod"} onChange={() => setPay("cod")} />
            Cash on delivery / pay via WhatsApp
          </label>

          {msg.text && <div className={`cart-msg ${msg.type}`}>{msg.text}</div>}

          <button type="submit" className="btn btn-grad cart-submit" disabled={busy || !items.length}>
            {busy ? "Please wait..." : pay === "online" ? `Pay ${money(total)}` : "Place order on WhatsApp"}
          </button>
          <button type="button" className="cart-clear" onClick={clear} disabled={!items.length}>Clear cart</button>
        </form>
      </aside>
    </div>
  );
}
