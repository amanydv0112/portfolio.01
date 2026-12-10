import rateLimit from 'express-rate-limit';

// 5 contact submissions per IP every 15 minutes.
export const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { ok: false, error: 'Too many messages. Please try again later.' },
});
