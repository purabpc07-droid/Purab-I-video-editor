import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const ALLOWED_PROJECT_TYPES = new Set([
  'Video Editing',
  'Motion Graphics',
  'Color Grading',
  'Social Media Content',
  'REAL ESTATE EDITS',
  '3D & MOTION GRAPHICS',
  'CINEMATIC STORY EDITS',
  'AI-GENERATED EDITS',
  'PRESENTER-LED & INTERVIEW CONTENT',
  'MUSIC & TRANSITION EDITS',
  'PRODUCT EDITS',
  'Other Inquiry',
]);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const rateLimitStore = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateLimitStore.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateLimitStore.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimitStore.set(ip, recent);
  return false;
}

function isSafeWebhookUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null;
    }
    const hostname = parsed.hostname.toLowerCase();
    if (
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname === '::1' ||
      hostname === '169.254.169.254' ||
      hostname.startsWith('10.') ||
      hostname.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(hostname)
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function isEmailDeliveryConfigured(): boolean {
  const hasResend = Boolean(process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_FROM_EMAIL?.trim());
  const webhookRaw = process.env.CONTACT_WEBHOOK_URL?.trim();
  const hasWebhook = Boolean(webhookRaw && isSafeWebhookUrl(webhookRaw));
  return hasResend || hasWebhook;
}

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/contact/status', (_req: Request, res: Response) => {
    res.json({ configured: isEmailDeliveryConfigured() });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        configured: isEmailDeliveryConfigured(),
        error: 'Too many requests. Please wait a few minutes or reach out directly via WhatsApp or Email.',
      });
      return;
    }

    const fullName = sanitizeText(req.body?.fullName, 120);
    const email = sanitizeText(req.body?.email, 180);
    const projectType = sanitizeText(req.body?.projectType, 80);
    const message = sanitizeText(req.body?.message, 2500);

    const fieldErrors: Record<string, string> = {};
    if (fullName.length < 2) {
      fieldErrors.fullName = 'Please enter your full name.';
    }
    if (!EMAIL_PATTERN.test(email)) {
      fieldErrors.email = 'Please enter a valid email address.';
    }
    if (!ALLOWED_PROJECT_TYPES.has(projectType)) {
      fieldErrors.projectType = 'Please select a project type.';
    }
    if (message.length < 10) {
      fieldErrors.message = 'Please share at least a brief description of your project.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        ok: false,
        configured: isEmailDeliveryConfigured(),
        error: 'Please check the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'purab.bagele07@gmail.com';
    const webhookUrlRaw = process.env.CONTACT_WEBHOOK_URL?.trim();
    const safeWebhookUrl = webhookUrlRaw ? isSafeWebhookUrl(webhookUrlRaw) : null;

    if (!(resendApiKey && fromEmail) && !safeWebhookUrl) {
      res.status(503).json({
        ok: false,
        configured: false,
        error:
          'Automated email delivery is not configured on the server yet. Your message has not been sent—please use WhatsApp, Email, or Call below to send it directly.',
      });
      return;
    }

    try {
      if (resendApiKey && fromEmail) {
        const subject = `New Project Inquiry (${projectType}) — ${fullName}`;
        const html = `
          <div style="font-family:Inter,Arial,sans-serif;line-height:1.6;color:#111;">
            <h2 style="margin:0 0 12px;">New Portfolio Inquiry</h2>
            <p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Project Type:</strong> ${escapeHtml(projectType)}</p>
            <p><strong>Message:</strong><br/>${escapeHtml(message).replaceAll('\n', '<br/>')}</p>
          </div>
        `;
        const emailResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [toEmail],
            reply_to: email,
            subject,
            text: `Name: ${fullName}\nEmail: ${email}\nProject Type: ${projectType}\n\n${message}`,
            html,
          }),
        });

        if (!emailResponse.ok) {
          throw new Error('Upstream email provider returned a non-OK status');
        }
      } else if (safeWebhookUrl) {
        const webhookResponse = await fetch(safeWebhookUrl.toString(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName,
            email,
            projectType,
            message,
            submittedAt: new Date().toISOString(),
          }),
        });

        if (!webhookResponse.ok) {
          throw new Error('Configured webhook returned a non-OK status');
        }
      }

      res.status(200).json({
        ok: true,
        configured: true,
        message: 'Thank you for reaching out. Your inquiry has been delivered successfully.',
      });
    } catch {
      res.status(502).json({
        ok: false,
        configured: true,
        error:
          'We could not deliver your message automatically right now. Please try WhatsApp or Email directly below.',
      });
    }
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    const indexHtmlPath = path.resolve(distDir, 'index.html');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (req: Request, res: Response) => {
        if (req.path.startsWith('/api/')) {
          res.status(404).json({ error: 'Not found' });
          return;
        }
        res.sendFile(indexHtmlPath);
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
