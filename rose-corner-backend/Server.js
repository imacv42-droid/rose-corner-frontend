import express from "express";
import crypto from "crypto";
import Razorpay from "razorpay";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 3000;
const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "*";
const PRODUCT_PRICES = {
  "prod-maharani": 14500,
  "prod-pon-alaipu": 8900,
  "prod-kaathu-kuthu": 3400,
  "prod-simmaasanam": 6200,
};

const rzp =
  process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET
    ? new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET })
    : null;

app.use(express.json());

// CORS: lets the Vercel frontend call this API from the browser
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", ALLOWED_ORIGIN);
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.get("/", (req, res) => {
  res.json({ status: "Rose Corner API running", payments: !!rzp });
});

// Consultation form -> Apps Script -> Google Sheet
app.post("/api/consult", async (req, res) => {
  const name = String(req.body?.name || "").trim();
  const email = String(req.body?.email || "").trim();
  const phone = String(req.body?.phone || "").trim();

  if (!name || !email || !phone) {
    return res.status(400).json({ success: false, message: "Name, email and phone are required." });
  }
  if (!APPS_SCRIPT_URL) {
    return res.status(500).json({ success: false, message: "Server is not configured." });
  }

  try {
    const url = APPS_SCRIPT_URL + "?" + new URLSearchParams({ name, email, phone });
    const upstream = await fetch(url, { method: "GET", redirect: "follow" });
    const data = await upstream.json();
    return res.status(data.success ? 200 : 502).json({ success: !!data.success });
  } catch (err) {
    console.error("Apps Script error:", err);
    return res.status(502).json({ success: false, message: "Could not save your request." });
  }
});

// Razorpay: public key for the checkout popup
app.get("/api/payment/key", (req, res) => {
  res.json({ keyId: process.env.RAZORPAY_KEY_ID || "" });
});

// Razorpay: calculate the order total from the server's product price list.
app.post("/api/payment/order", async (req, res) => {
  if (!rzp) {
    return res.status(500).json({ success: false, message: "Online payment not configured. Cash on delivery select pannunga." });
  }
  const items = req.body?.items;
  if (!Array.isArray(items) || !items.length || items.length > 50) {
    return res.status(400).json({ success: false, message: "Invalid cart." });
  }
  let amount = 0;
  for (const item of items) {
    const id = String(item?.id || "");
    const qty = Number(item?.qty);
    if (!Object.hasOwn(PRODUCT_PRICES, id) || !Number.isInteger(qty) || qty < 1 || qty > 20) {
      return res.status(400).json({ success: false, message: "Invalid cart item." });
    }
    amount += PRODUCT_PRICES[id] * qty;
  }
  try {
    const order = await rzp.orders.create({
      amount: amount * 100, // paise
      currency: "INR",
      receipt: "rc_" + Date.now(),
    });
    return res.json({ success: true, orderId: order.id, amount: order.amount, currency: order.currency });
  } catch (err) {
    console.error("Razorpay order error:", err);
    return res.status(502).json({ success: false, message: "Could not start payment." });
  }
});

// Razorpay: verify the payment signature after the customer pays
app.post("/api/payment/verify", (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {};
  if (!process.env.RAZORPAY_KEY_SECRET || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ success: false });
  }
  const expected = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(razorpay_order_id + "|" + razorpay_payment_id)
    .digest("hex");
  return res.json({ success: expected === razorpay_signature });
});

app.listen(PORT, () => console.log(`Rose Corner API running on port ${PORT}`));
