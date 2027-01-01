# Ayan Sheikh — Portfolio

Personal software engineering and creative editing portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Highlights

- **Engineering Showcase (`#engineering`)**: Highlights open-source systems and applied AI projects (`ClipFlow AI`, `Stremiow`, `TransitLens AI`, `Project Unfiber`) with direct GitHub links.
- **Film & Reels Showcase (`#work`)**: Tabbed showcase of commercial reels and film edits with accessible embeds.
- **Contact Inquiry API (`POST /api/contact`)**: Server-side payload validation (`src/lib/contact.ts`) with optional webhook delivery (`CONTACT_WEBHOOK_URL`) and an honest `mailto:` draft fallback when no mail relay is configured.
- **SEO, Accessibility & Healthcheck**: Includes skip-to-main-content navigation, OpenGraph/Twitter metadata, dynamic `robots.txt` / `sitemap.xml` (`NEXT_PUBLIC_SITE_URL`), `GET /api/health`, and GitHub Actions CI.

## Local Development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Optional Webhook Delivery

To forward contact form submissions to a server-side webhook (e.g., Formspree or a custom endpoint) instead of falling back to `mailto:`, set:

```bash
CONTACT_WEBHOOK_URL=https://your-webhook-endpoint.example/submit
```

## Verification

```bash
npm test
npm run lint
npx tsc --noEmit
npm run build
```
