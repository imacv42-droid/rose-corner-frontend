import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import "dotenv/config";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;
const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL;

app.use(express.json());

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

// Serve the built React app in production
const dist = path.join(__dirname, "dist");
app.use(express.static(dist));
app.get("*", (req, res) => res.sendFile(path.join(dist, "index.html")));

app.listen(PORT, () => console.log(`Rose Corner running on http://localhost:${PORT}`));
