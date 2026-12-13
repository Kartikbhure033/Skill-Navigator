# Skill Navigator

Skill Navigator uses React, React Router, and Tailwind CSS for the frontend. The Express backend follows MVC and uses MongoDB for accounts, password-reset records, and login sessions.

## Run locally

Use Node.js 22.12 or newer. Copy `.env.example` to `.env` and set `MONGODB_URI` to a local MongoDB instance or your Atlas connection string. Set `JWT_SECRET` to a random signing secret with at least 32 bytes. The app creates the collections and indexes on first use.

```powershell
node -p "require('crypto').randomBytes(32).toString('hex')"
```

```powershell
npm.cmd ci
npm.cmd run dev:api
```

In a second terminal, run `npm.cmd run dev` and open the URL Vite prints. Vite proxies `/api` to Express on port 3001.

For production, run `npm.cmd run build` and `npm.cmd start`. Express serves the React app and API on the same origin. Set `HOST` and `PORT` as needed. With `NODE_ENV=production`, serve the site over HTTPS so the browser can use its secure session cookie.

## Structure

- `backend/routes/` maps API URLs to controllers.
- `backend/controllers/` handles account and playlist requests.
- `backend/models/` reads and writes users and sessions in MongoDB.
- `backend/services/` handles credentials, reset email, and YouTube.
- `frontend/src/pages/` and `frontend/src/components/` contain the React JSX views. React Router keeps existing addresses such as `/signup.html`, `/loginin.html`, and `/display.html?skill=react`. They use one Vite HTML entry point.
- `frontend/src/styles/` contains Tailwind utilities and the page-specific styles for the original design. The roadmap JSON files live under `backend/roadmaps/`.

## Service configuration

- **Authentication** uses a signed JWT in an HTTP-only, SameSite cookie. MongoDB stores account names and emails with salted password hashes, hashed session IDs for revocation, and hashed password-reset tokens. Existing Firebase users need a migration or must register again.
- **Password reset** requires `SMTP_URL`, `MAIL_FROM`, and `APP_ORIGIN`. Use your public frontend URL for `APP_ORIGIN` so reset links reach the right site. The link expires after 30 minutes.
- **YouTube** uses the backend-only `YOUTUBE_API_KEY` for live playlist results. Restrict the key to YouTube Data API v3. With no key, the roadmap shows curated video cards.
