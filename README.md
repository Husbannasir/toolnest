# ToolNest — AdSense-focused utility website starter

A responsive Next.js App Router starter with six working browser-side tools, basic SEO metadata, sitemap, robots.txt, and essential information pages.

## Requirements
- Node.js 20.9+
- npm

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Before deploying
1. Replace `ToolNest` if you choose another brand.
2. Replace `https://toolnest.vercel.app` in the environment with your actual Vercel URL.
3. Replace `hello@YOUR-DOMAIN.com` with a real monitored email address.
4. Rewrite and verify the Privacy Policy and Terms for the actual services, analytics, cookies, and advertising you use.
5. Test every calculator on mobile and desktop.
6. Run `npm run build`.

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: Next.js. Build command: `npm run build`.
4. Add environment variable:
   `NEXT_PUBLIC_SITE_URL=https://YOUR-PROJECT.vercel.app`
5. Deploy, then verify `/robots.txt` and `/sitemap.xml`.

## AdSense readiness — not an approval guarantee
- Do not add ad code until you have an AdSense publisher account and the correct site-specific code.
- Keep ad slots clearly separate from tool controls and navigation.
- Add genuinely useful, original explanatory content to each tool page; avoid thin or copied text.
- Publish accurate About, Contact, Privacy, and Terms pages.
- Add a real contact email and update privacy disclosures to match actual data collection, analytics, cookies, and ad partners.
- Set up Google Search Console and submit the sitemap.
- Do not buy traffic, click your own ads, encourage ad clicks, or place ads in a way that can be mistaken for tool buttons.

## Current MVP tools
- Age Calculator
- Percentage Calculator
- Word Counter
- Unit Converter (length, weight, temperature)
- BMI Calculator (adult estimate only)
- Discount Calculator

This starter is a foundation. It does not include AdSense code, analytics, a consent-management platform, or a backend/database.
