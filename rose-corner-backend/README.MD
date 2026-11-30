# Rose Corner Backend

Express API for the Rose Corner consultation form.

- `POST /api/consult` with `{ name, email, phone }` → saves to Google Sheet via Apps Script.

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env` and set `APPS_SCRIPT_URL`.
3. `npm start`

## Deploy (Render)
- Build Command: `npm install`
- Start Command: `npm start`
- Env vars: `APPS_SCRIPT_URL`, `ALLOWED_ORIGIN`