# 🧢 TOPCAP — Boutique de casquettes / Cap Store

A **100% free** e-commerce store for selling caps (les casquettes), built so the
frontend talks **directly to the database** (Next.js Server Components + Server
Actions) — no separate backend server to host or pay for.

- 🌍 **Trilingual** — Arabic (RTL), French, English, with a live language switcher
- 🇩🇿 **Algeria-ready** — prices in **DZD**, all **58 wilayas** with delivery fees
- 💵 **Cash on Delivery** — customers order without any payment gateway
- 🛠️ **Admin panel** — add/edit/delete products, manage orders, no code needed
- 🖼️ **Image links only** — paste any image URL; no image hosting required
- 🎨 **Dark streetwear design** — bold, animated, fully responsive

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS ·
MongoDB Atlas · deploys free on Vercel.

---

## 1) Get it running locally

### a. Install dependencies
```bash
npm install
```

### b. Create a free MongoDB database
1. Go to **https://www.mongodb.com/atlas** → create a free account.
2. Create a **free M0 cluster** (choose a region close to Algeria, e.g. Paris).
3. **Database Access** → add a database user (remember the username + password).
4. **Network Access** → add IP `0.0.0.0/0` (allow from anywhere — needed for Vercel).
5. **Connect → Drivers** → copy the connection string. It looks like:
   `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

### c. Configure environment variables
Copy the example file and fill it in:
```bash
cp .env.example .env.local
```
Edit `.env.local`:
```env
MONGODB_URI="mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority"
MONGODB_DB="casquettes"
ADMIN_PASSWORD="choose-a-strong-password"
AUTH_SECRET="paste-a-long-random-string-here"
NEXT_PUBLIC_STORE_PHONE="213600000000"
```
Generate a strong `AUTH_SECRET`:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### d. Load demo caps (optional but recommended)
```bash
npm run seed
```
This adds 8 demo caps and creates the database indexes. Re-running won't duplicate.

### e. Start the dev server
```bash
npm run dev
```
- Store:  **http://localhost:3000**
- Admin:  **http://localhost:3000/admin**  (log in with `ADMIN_PASSWORD`)

---

## 2) Deploy to Vercel (free)

1. Push this folder to a **GitHub** repo.
2. Go to **https://vercel.com** → **Add New Project** → import your repo.
3. In **Settings → Environment Variables**, add the same 5 variables from
   `.env.local` (`MONGODB_URI`, `MONGODB_DB`, `ADMIN_PASSWORD`, `AUTH_SECRET`,
   `NEXT_PUBLIC_STORE_PHONE`).
4. Click **Deploy**. Done — your store is live.

> To seed the production database, run `npm run seed` locally **with your Atlas
> `MONGODB_URI`** in `.env.local` (it writes straight to the cloud DB), or just
> add products through the admin panel.

---

## 3) Using the admin panel

Go to `/admin` and log in.

- **Dashboard** — products count, orders, pending orders, revenue, recent orders.
- **Products** — *Add product* → fill the form. For images, **paste direct image
  URLs** (right-click any image on the web → "Copy image address"). The first
  image is the cover. You can add several. Mark *Feature on homepage* to show it
  in the Featured section.
- **Orders** — see every order, click a row for full details (items + address +
  a WhatsApp shortcut), and change the status with the dropdown. Revenue counts
  orders marked **delivered**.

---

## 4) Customizing

| What | Where |
|------|-------|
| Brand name / tagline | `src/lib/i18n/dictionaries.ts` → `common.brand` |
| Wilaya delivery prices | `src/lib/wilayas.ts` (edit the `price` of each) |
| Cap categories | `src/lib/categories.ts` |
| Colors / fonts / theme | `tailwind.config.ts` + `src/app/globals.css` |
| Translations (AR/FR/EN) | `src/lib/i18n/dictionaries.ts` |
| Default language | `src/lib/i18n/config.ts` → `DEFAULT_LOCALE` |
| Store phone (footer + WhatsApp) | `NEXT_PUBLIC_STORE_PHONE` env var |

---

## Project structure

```
src/
  app/
    (store)/          # storefront (home, products, cart, checkout, order)
    admin/            # admin panel (login, dashboard, products, orders)
  actions/            # server actions (createOrder, admin CRUD, auth)
  components/         # UI components (+ admin/ subfolder)
  lib/                # db, products, orders, auth, i18n, wilayas, format
  middleware.ts       # protects /admin routes
scripts/seed.mjs      # demo data + indexes
```

## Notes
- Product images use plain `<img>` so **any** URL works with zero config.
- All prices and delivery fees are recomputed **on the server** at checkout, so
  they can't be tampered with from the browser.
- The admin session is a signed, httpOnly cookie (JWT via `jose`).
