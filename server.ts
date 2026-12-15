import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const CANONICAL_SITE_URL = (process.env.APP_URL || 'https://raw.rabbitt.ai').replace(/\/$/, '');

interface DemoSubmission {
  id: string;
  name: string;
  email: string;
  company: string;
  role: string;
  companySize: string;
  monthlyAiSpend: string;
  interests: string[];
  preferredSlot: string;
  notes: string;
  attribution: {
    sourceCta: string;
    pagePath: string;
    utmSource: string;
    utmMedium: string;
    utmCampaign: string;
    referrer: string;
  };
  createdAt: string;
}

const demoSubmissions: DemoSubmission[] = [];

const FREE_EMAIL_DOMAINS = new Set([
  'gmail.com',
  'yahoo.com',
  'hotmail.com',
  'outlook.com',
  'icloud.com',
  'proton.me',
  'protonmail.com',
]);

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({limit: '64kb'}));

  app.use((_req, res, next) => {
    res.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader(
      'Content-Security-Policy',
      [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline'",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com data:",
        "img-src 'self' data: blob:",
        "connect-src 'self'",
      ].join('; ')
    );
    next();
  });

  app.get('/robots.txt', (_req, res) => {
    res.type('text/plain').send(
      [
        'User-agent: *',
        'Allow: /',
        'Disallow: /api/',
        `Sitemap: ${CANONICAL_SITE_URL}/sitemap.xml`,
      ].join('\n')
    );
  });

  app.get('/sitemap.xml', (_req, res) => {
    const routes = [
      '/',
      '/platform',
      '/modules',
      '/modules/build-and-run',
      '/modules/observe-and-trace',
      '/modules/optimise',
      '/modules/attribute',
      '/modules/secure',
      '/solutions',
      '/solutions/platform-ai',
      '/solutions/security',
      '/solutions/finops',
      '/integrations',
      '/pricing',
      '/security',
      '/docs',
      '/blog',
      '/demo',
      '/audit',
      '/privacy',
      '/terms',
    ];

    const urlEntries = routes
      .map(
        (route) =>
          `  <url>\n    <loc>${CANONICAL_SITE_URL}${route}</loc>\n    <lastmod>2026-12-15</lastmod>\n  </url>`
      )
      .join('\n');

    res
      .type('application/xml')
      .send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>`);
  });

  app.post('/api/demo', (req, res) => {
    const body = req.body ?? {};
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(200).json({status: 'ok', bookingId: 'req_filtered'});
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const company = typeof body.company === 'string' ? body.company.trim() : '';
    const role = typeof body.role === 'string' ? body.role.trim() : '';
    const companySize = typeof body.companySize === 'string' ? body.companySize.trim() : '';
    const monthlyAiSpend = typeof body.monthlyAiSpend === 'string' ? body.monthlyAiSpend.trim() : '';
    const preferredSlot = typeof body.preferredSlot === 'string' ? body.preferredSlot.trim() : '';
    const notes = typeof body.notes === 'string' ? body.notes.trim().slice(0, 2000) : '';
    const interests = Array.isArray(body.interests)
      ? body.interests.filter((item: unknown): item is string => typeof item === 'string').slice(0, 5)
      : [];

    const fieldErrors: Record<string, string> = {};
    if (!name) fieldErrors.name = 'Enter your full name.';
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      fieldErrors.email = 'Enter a valid email address.';
    }
    if (!company) fieldErrors.company = 'Enter your company name.';

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({status: 'error', fieldErrors});
      return;
    }

    const domain = email.split('@')[1] || '';
    const isWorkEmail = !FREE_EMAIL_DOMAINS.has(domain);
    const qualified =
      isWorkEmail &&
      (companySize === '50–250' ||
        companySize === '250–1,000' ||
        companySize === '1,000+' ||
        monthlyAiSpend === '$10k–$50k' ||
        monthlyAiSpend === '$50k+');

    const record: DemoSubmission = {
      id: `demo_${Date.now().toString(36)}`,
      name,
      email,
      company,
      role,
      companySize,
      monthlyAiSpend,
      interests,
      preferredSlot: preferredSlot || 'Next available engineering slot',
      notes,
      attribution: {
        sourceCta: typeof body.sourceCta === 'string' ? body.sourceCta.slice(0, 64) : 'direct',
        pagePath: typeof body.pagePath === 'string' ? body.pagePath.slice(0, 200) : '/demo',
        utmSource: typeof body.utmSource === 'string' ? body.utmSource.slice(0, 100) : '',
        utmMedium: typeof body.utmMedium === 'string' ? body.utmMedium.slice(0, 100) : '',
        utmCampaign: typeof body.utmCampaign === 'string' ? body.utmCampaign.slice(0, 100) : '',
        referrer: typeof body.referrer === 'string' ? body.referrer.slice(0, 200) : '',
      },
      createdAt: new Date().toISOString(),
    };

    demoSubmissions.push(record);

    res.status(200).json({
      status: 'ok',
      bookingId: record.id,
      qualified,
      preferredSlot: record.preferredSlot,
      isWorkEmail,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const {createServer} = await import('vite');
    const vite = await createServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, {index: false}));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`RAW by Rabbitt server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
