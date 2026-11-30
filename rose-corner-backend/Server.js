import express from "express";
import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 3000;
const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL;
// Set to your Vercel site, e.g. https://rose-corner.vercel.app (or * while testing)
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "*";

app.use(express.json());

// CORS: lets the frontend (Vercel) call this API from the browser
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", ALLOWED_ORIGIN);
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.get("/", (req, res) => {
  res.json({ status: "Rose Corner API running" });
});

// Consultation form -> Apps Script -> Google Sheet "Responses"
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

app.listen(PORT, () => console.log(`Rose Corner API running on port ${PORT}`));