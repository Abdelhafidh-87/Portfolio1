# AMINE.DEV — Software Engineer Portfolio

A responsive, dark editorial-style portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Lucide. Personal content and project details live in one configuration file; contact messages are delivered server-side through Resend only when email credentials are configured.

## Requirements

- Node.js 20.9 or newer
- npm
- PostgreSQL for the database-backed `/api/health` check

## Local setup

```bash
npm install
cp .env.example .env.local
# Set DATABASE_URL to your PostgreSQL instance
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The portfolio page itself is statically rendered. The health endpoint checks the configured PostgreSQL connection through Drizzle. If you use the database schema in this starter, apply changes with `npx drizzle-kit push`.

## Personalize the portfolio

Edit **`src/data/portfolio.ts`** to update the name, headline, biography, social links, skills, interests, education dates/description, experience entries, and project details. The five featured project cards are driven by the `projects` array in that same file. Each project has its own GitHub placeholder URL and can optionally include a `demoUrl`; a live-demo button is hidden unless a URL is explicitly configured.

Replace `YOUR_USERNAME` and `YOUR_EMAIL@example.com` before publishing. Add only verified education dates, employment, certifications, and contributions. The experience array is intentionally empty until real entries are supplied.

## Contact form (Resend)

The contact endpoint is `POST /api/contact`. The form performs browser and server validation, uses a visually-hidden honeypot and minimum completion time, and reports a clear setup error instead of claiming success when delivery is not configured.

To enable delivery, set these server-only environment variables in `.env.local` or your deployment provider:

```dotenv
RESEND_API_KEY=re_...
CONTACT_TO_EMAIL=you@example.com
CONTACT_FROM_EMAIL=Portfolio <portfolio@your-verified-domain.com>
```

The `CONTACT_FROM_EMAIL` domain must be verified with Resend. The sender and API key are never exposed to the browser. Without all three values, submissions are not sent and the form directs visitors to the configured `mailto:` link.

## Deployment on Vercel

1. Push the repository to GitHub and import it into Vercel.
2. Add a managed PostgreSQL `DATABASE_URL` in Vercel project settings (the `/api/health` endpoint needs it).
3. Add the three Resend variables above if you want the contact form to deliver email. Otherwise, leave them unset; the form will explain that direct email is available.
4. Optionally set `SITE_URL` to the deployed origin for canonical and Open Graph URLs.
5. Replace all portfolio placeholders in `src/data/portfolio.ts` and deploy. No local-only runtime dependencies or hardcoded secrets are used.

Vercel uses the standard Next.js build command (`npm run build`). For production metadata, use your real profile and contact details before launch.
