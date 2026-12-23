# Craven Sites (`cravensites.com` & `cravensites.co.uk`)

Bespoke web design and full-stack Next.js 16 engineering studio website for **Craven Sites**.

## Local Development

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Domain Setup & `.co.uk` Mirroring (301 Redirect)

This project is pre-configured so **`cravensites.com`** is the primary canonical domain and **`cravensites.co.uk`** (plus `www.cravensites.co.uk` and `www.cravensites.com`) permanently 301-redirects to `https://cravensites.com`, preserving all URL paths and query parameters.

### 1. Application-Level Redirects (Already Configured)
- [`next.config.ts`](./next.config.ts) defines host-based `301` redirects from `cravensites.co.uk`, `www.cravensites.co.uk`, and `www.cravensites.com` to `https://cravensites.com/:path*`.
- [`app/layout.tsx`](./app/layout.tsx), [`app/sitemap.ts`](./app/sitemap.ts), and [`app/robots.ts`](./app/robots.ts) set `https://cravensites.com` as the canonical URL and include `https://cravensites.co.uk` in `sameAs` JSON-LD structured data.

### 2. Connecting Both Domains on Vercel
When you deploy this folder to Vercel:
1. Go to your Vercel project **Settings → Domains**.
2. Add **`cravensites.com`** as your primary production domain (and `www.cravensites.com` redirecting to `cravensites.com`).
3. Add **`cravensites.co.uk`** and **`www.cravensites.co.uk`**:
   - Select **Redirect to Another Domain** → `cravensites.com` with **`301 Permanent Redirect`** (or attach it directly to Production and `next.config.ts` will serve the exact same `301` redirect automatically).
4. At your domain registrar for **both** `cravensites.com` and `cravensites.co.uk`, point DNS to Vercel:
   - **Apex (`@`)**: `A` record → `76.76.21.21`
   - **`www`**: `CNAME` record → `cname.vercel-dns.com`
