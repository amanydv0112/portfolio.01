import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import mongoose from 'mongoose';
import { connectDB } from './db.js';
import { contactRouter } from './routes/contact.js';

const PORT = Number(process.env.PORT) || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/aman-portfolio';
const origins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

const app = express();
app.set('trust proxy', 1); // correct client IPs behind Render/Vercel proxies for rate limiting
app.use(helmet());
app.use(cors({ origin: origins, methods: ['GET', 'POST'] }));
app.use(express.json({ limit: '10kb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, db: mongoose.connection.readyState === 1 ? 'up' : 'down' });
});

app.use('/api/contact', contactRouter);

app.use((_req, res) => res.status(404).json({ ok: false, error: 'Not found' }));

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ ok: false, error: 'Invalid JSON' });
  }
  console.error('[server]', err);
  res.status(500).json({ ok: false, error: 'Something went wrong. Please try again.' });
});

connectDB(MONGODB_URI).catch((err) => {
  console.error('[db] connection failed:', err.message);
});

app.listen(PORT, () => console.log(`[server] listening on http://localhost:${PORT}`));
