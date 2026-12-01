# VertexHand

Website & CMS for **VertexHand** — custom Android & iOS apps, websites, e-commerce, ERP / CRM / POS / HRM / management systems, IoT & embedded, plus hosting and domains.

A scroll-driven 3D website built with [Next.js](https://nextjs.org/) (App Router, React 19) and [three.js](https://threejs.org/), paired with a full **Admin Panel (`/admin`)** backed by **Firebase Authentication**, **Cloud Firestore**, and **Cloudinary** media storage.

## Run

```bash
npm install
cp .env.example .env.local   # fill in Firebase + Cloudinary keys
npm run dev                  # http://localhost:5181 (Admin: http://localhost:5181/admin)
npm run build                # Next.js production build (deploy to Vercel)
```

## Admin Panel (`/admin`)

- **Default credentials:** `admin@mail.com` / `123456789`
  - When Firebase Auth is configured (with **Email/Password** sign-in enabled in Firebase Console), logging in with the default credentials automatically provisions `admin@mail.com` on first sign-in and registers the admin profile in Firestore (`/admins/{uid}`).
  - You can update the Firebase Auth password anytime from **Account & Setup** inside `/admin`.
  - Without `.env.local` configured yet, `/admin` runs in **Local Preview Mode** (saving edits to `localStorage`) so you can test every editor immediately.
- **What you can manage:** SEO & Brand (title, description, theme color, dark/light logos, favicon), Theme & 3D Diorama colors/toggles, Navigation links & CTAs, Hero, Pinned 5-step Process, About features & SVG icons, Services & SVG icons, Projects & Filter Categories (with Cloudinary screenshot uploads & Media Library), Technology Stack chips, Statement banner, FAQ accordion, Contact / Finale CTAs, and Footer columns.

## Firebase & Cloudinary Setup

1. Copy [`.env.example`](.env.example) to `.env.local` and set your Firebase web config (`NEXT_PUBLIC_FIREBASE_*`) and Cloudinary credentials (`NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`).
2. In Firebase Console:
   - Enable **Authentication → Sign-in method → Email/Password**.
   - Create a **Cloud Firestore** database.
   - Deploy security rules: `firebase deploy --only firestore:rules` (review `firestore.rules` first).
3. On Vercel, add the same environment variables in **Project Settings → Environment Variables**.

## Where things live

| Path | What |
|---|---|
| `app/layout.jsx` | Dynamic metadata/viewport from Firestore, fonts, HTML shell |
| `app/page.jsx` | Server-rendered homepage fetching live Firestore content |
| `app/admin/` | Admin panel route (`/admin`) and scoped styles |
| `app/api/cloudinary/` | Firebase-token-protected Cloudinary upload & delete Route Handlers |
| `components/` | Homepage sections (`SiteShell`, `Hero`, `Process`, `About`, `Services`, `Projects`, `Stack`, `Statement`, `Faq`, `Finale`, `Footer`, `Scene`, `Reveal`) |
| `components/admin/` | Admin dashboard, section editors, Projects editor, Cloudinary Media Library, Account & Setup |
| `lib/defaultContent.js` | Complete site content schema & factory defaults |
| `lib/firebase.js` | Firebase App, Auth, and Firestore initialization |
| `lib/contentStore.js` | Client Firestore real-time reads, writes, and media catalog |
| `lib/serverContent.js` | Server-side Firestore REST reader for SSR & SEO metadata |
| `lib/scene.js` | The 3D diorama, camera stations and scroll-driven animation |
| `firestore.rules` | Prototype Cloud Firestore Security Rules |
