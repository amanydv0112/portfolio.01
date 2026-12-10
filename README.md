# Aman Yadav — Personal site (MERN)

React + Vite front end, Express + MongoDB API for the contact form.

## Run locally

```bash
npm install            # installs client + server (npm workspaces)
cp server/.env.example server/.env   # optional; defaults point at local MongoDB
npm run dev            # client → http://localhost:5173, API → http://localhost:5000
```

Requires MongoDB running locally (`brew services start mongodb-community`) or set `MONGODB_URI` to an Atlas connection string.

## Edit content

All copy lives in **`client/src/content/site.ts`**: name, links, case studies, bio, timeline, capabilities.
Search for `TODO` for things to fill in (LinkedIn/GitHub URLs, repo links, Fynd outcomes).
Your résumé is served from `client/public/resume.pdf`.

## Read contact messages

```bash
mongosh aman-portfolio --eval 'db.messages.find().sort({createdAt:-1})'
```

## API

| Method | Path | Notes |
|---|---|---|
| GET | `/api/health` | `{ ok, db: "up" \| "down" }` |
| POST | `/api/contact` | `{ name, email, message }` → 201 · 400 field errors · 429 rate-limited (5 / 15 min / IP) · 503 if DB down |

## Deploy

- **Database:** MongoDB Atlas (free tier). Copy the connection string.
- **API:** Render / Railway web service, root `server`, start `npm start`. Env: `MONGODB_URI`, `CLIENT_ORIGIN=https://your-site.vercel.app`. (`PORT` is supplied by the host.)
- **Client:** Vercel / Netlify, root `client`, build `npm run build`, output `dist`. Env: `VITE_API_URL=https://your-api.onrender.com`.

## Motion

Shared values live in `client/src/lib/motion.ts` (ease `[0.22, 1, 0.36, 1]`). Only `transform` and `opacity` are animated. `prefers-reduced-motion` is honoured by `MotionConfig reducedMotion="user"`, `initial={false}` on reveals and the hero, and a global CSS fallback.
