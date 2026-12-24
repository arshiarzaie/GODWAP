import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_CHALLENGE_IDS = [
  'ch-sum-positives',
  'ch-second-largest',
  'ch-reverse-words',
  'ch-codevibe-seq',
  'ch-missing-number',
  'ch-anagram',
  'ch-compress-text',
  'ch-two-sum',
  'ch-valid-brackets',
  'ch-binary-search',
  'pj-password-strength',
  'pj-cart-calculator',
  'pj-slug-generator',
  'pj-query-parser',
  'pj-paginator',
  'pj-rate-limiter',
  'pj-search-ranker',
  'pj-merge-inventory',
];

async function createServer() {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  app.post('/api/roadmap', async (req, res) => {
    const rawGoal = typeof req.body?.goal === 'string' ? req.body.goal.trim() : '';
    if (!rawGoal || rawGoal.length < 3 || rawGoal.length > 300) {
      res.status(400).json({ error: 'لطفاً هدف یادگیری را بین ۳ تا ۳۰۰ کاراکتر وارد کنید.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error: 'کلید GEMINI_API_KEY روی سرور تنظیم نشده است. لطفاً از مسیرهای آماده آفلاین استفاده کنید یا کلید را در Settings > Secrets تنظیم کنید.',
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        store: false,
        system_instruction:
          'You are an expert 80/20 software engineering mentor for Persian-speaking developers on GODWAP. Given a learning goal, generate a practical 6-week 80/20 roadmap where each week teaches the highest-leverage 20% concepts that unlock 80% of real-world results. Write label, tagline, title, and miniProject in natural, concise Persian (Farsi), while keeping coreConcept in concise English technical keywords. For each week, pick one most relevant relatedChallengeId strictly from the provided list.',
        input: `Goal: ${rawGoal}\nAvailable practice challenge IDs: ${ALLOWED_CHALLENGE_IDS.join(', ')}`,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              label: { type: 'string', description: 'Short track title, 2-4 words.' },
              tagline: { type: 'string', description: 'One concise Persian sentence summarizing the 80/20 focus.' },
              milestones: {
                type: 'array',
                items: {
                  type: 'object',
                  properties: {
                    week: { type: 'integer' },
                    title: { type: 'string', description: 'Persian week title.' },
                    coreConcept: { type: 'string', description: '3-4 concise English technical terms separated by commas.' },
                    miniProject: { type: 'string', description: 'Short practical Persian mini-project idea.' },
                    xp: { type: 'integer' },
                    relatedChallengeId: { type: 'string' },
                  },
                  required: ['week', 'title', 'coreConcept', 'miniProject', 'xp'],
                },
              },
            },
            required: ['label', 'tagline', 'milestones'],
          },
        },
      });

      const rawJson = interaction.output_text?.trim();
      if (!rawJson) {
        res.status(502).json({ error: 'پاسخ معتبری از سرویس هوش مصنوعی دریافت نشد.' });
        return;
      }

      const parsed = JSON.parse(rawJson) as {
        label?: string;
        tagline?: string;
        milestones?: Array<{
          week?: number;
          title?: string;
          coreConcept?: string;
          miniProject?: string;
          xp?: number;
          relatedChallengeId?: string;
        }>;
      };

      const slug = `custom-${Date.now()}`;
      const milestones = (parsed.milestones ?? []).slice(0, 6).map((m, idx) => ({
        id: `${slug}-w${idx + 1}`,
        week: typeof m.week === 'number' ? m.week : idx + 1,
        title: String(m.title ?? `هفته ${idx + 1}`),
        coreConcept: String(m.coreConcept ?? 'core fundamentals'),
        miniProject: String(m.miniProject ?? 'تمرین عملی هفته'),
        xp: typeof m.xp === 'number' && m.xp >= 15 && m.xp <= 80 ? m.xp : 25 + idx * 5,
        relatedChallengeId:
          m.relatedChallengeId && ALLOWED_CHALLENGE_IDS.includes(m.relatedChallengeId)
            ? m.relatedChallengeId
            : ALLOWED_CHALLENGE_IDS[idx % ALLOWED_CHALLENGE_IDS.length],
      }));

      if (milestones.length === 0) {
        res.status(502).json({ error: 'ساختار نقشه راه خالی بود. دوباره تلاش کنید.' });
        return;
      }

      res.json({
        track: {
          id: slug,
          label: parsed.label || rawGoal.slice(0, 28),
          tagline: parsed.tagline || `نقشه راه ۸۰/۲۰ اختصاصی برای: ${rawGoal}`,
          milestones,
        },
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unknown error';
      res.status(502).json({ error: `خطا در تولید نقشه راه: ${msg}` });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: 'spa',
    });

    // Stub vite-plugin-pwa dev SW entry so cached pages never trigger HMR send errors when HMR is off
    app.get('/@vite-plugin-pwa/pwa-entry-point-loaded', (_req, res) => {
      res.status(200).type('application/javascript').send('export default function registerDevSW() {}\n');
    });

    // Prevent @vite/client from opening a broken HMR WebSocket or throwing SendBeforeConnectError when HMR is disabled
    app.get('/@vite/client', async (_req, res, next) => {
      try {
        const result = await vite.transformRequest('/@vite/client');
        if (!result) {
          next();
          return;
        }
        const code = !vite.config.server.hmr
          ? result.code
              .replace('transport.connect(createHMRHandler(handleMessage));', '/* HMR disabled */')
              .replace('else throw new SendBeforeConnectError("send was called before connect");', 'else return;')
              .replace('else throw new SendBeforeConnectError("invoke was called before connect");', 'else return;')
          : result.code;
        res.status(200).type('application/javascript').send(code);
      } catch (err) {
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build not found. Run npm run build first.');
      }
    });
  }

  const httpServer = http.createServer(app);
  httpServer.listen(port, '0.0.0.0', () => {
    console.log(`GODWAP server running on http://localhost:${port}`);
  });
}

void createServer();
