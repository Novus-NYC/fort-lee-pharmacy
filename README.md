# Fort Lee Pharmacy & Surgicals · 포트리 약국

## 🚀 Overview

This website is the official online presence for Fort Lee Pharmacy & Surgicals, a neighborhood pharmacy in Fort Lee, New Jersey that serves customers in Korean and English. It helps visitors see the pharmacy's services, check whether it is open, call, and find the store.

- **Address:** 1562 Lemoine Avenue, Fort Lee, NJ 07024
- **Phone:** 201-346-9202 · **Fax:** 201-346-9212
- **Email:** fortleepharmacy@gmail.com
- **Hours:** Mon–Fri 9:00 AM–6:00 PM · Sat 9:00 AM–4:00 PM · Sun closed
- **Services:** prescriptions, walk-in vaccines, free delivery, over-the-counter medicine and Korean health supplements, medical supplies, household and personal care

---

## 🛠 Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Hosted on Vercel

---

## 📂 Project Structure

- `src/app` → App Router (homepage, layout, globals, icons)
- `src/app/pages` → Site pages (Services, About, Contact)
- `src/app/_components` → Page sections
- `src/lib/components` → Shared UI components (Navbar, Footer)
- `src/lib/site-data.ts` → Business details, hours, services and reviews
- `public` → Static assets

---

## 🧑‍💻 Development

Install dependencies:

```bash
npm install
```

Run locally:

```bash
npm run dev
```

Check before opening a pull request:

```bash
npm run lint
npm run typecheck
npm run build
```
