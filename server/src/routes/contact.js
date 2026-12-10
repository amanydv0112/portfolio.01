import { Router } from 'express';
import { z } from 'zod';
import mongoose from 'mongoose';
import { Message } from '../models/Message.js';
import { contactLimiter } from '../middleware/rateLimit.js';

const schema = z.object({
  name: z.string().trim().min(1, 'Please enter your name').max(80),
  email: z.string().trim().email('Please enter a valid email').max(254),
  message: z
    .string()
    .trim()
    .min(10, 'Message should be at least 10 characters')
    .max(2000, 'Message is too long'),
  // Honeypot: real users never fill this hidden field.
  company: z.string().optional(),
});

export const contactRouter = Router();

contactRouter.post('/', contactLimiter, async (req, res, next) => {
  const parsed = schema.safeParse(req.body ?? {});
  if (!parsed.success) {
    return res.status(400).json({ ok: false, errors: parsed.error.flatten().fieldErrors });
  }

  const { company, ...data } = parsed.data;
  // Pretend success for bots so they don't retry.
  if (company) return res.status(201).json({ ok: true });

  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ ok: false, error: 'Messages are unavailable right now. Please email me instead.' });
  }

  try {
    await Message.create(data);
    return res.status(201).json({ ok: true });
  } catch (err) {
    return next(err);
  }
});
