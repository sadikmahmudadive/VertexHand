# VertexHand

Website for **VertexHand** — custom Android & iOS apps, websites, e-commerce, ERP / CRM / POS / HRM / management systems, IoT & embedded, plus hosting and domains.

A scroll-driven 3D website built with [Next.js](https://nextjs.org/) (App Router, React 19) and [three.js](https://threejs.org/). One fixed 3D "clay" tech city sits behind the hero and a pinned five-step process: scrolling glides the camera from the city overview through Discover, Design, Build, Launch and Support, with a radar pulse, a tile light-wave, tiles growing into a skyline, light beams and an orbit ring. White content sections follow (what we build, projects, technology, FAQ, contact).

## Run

```bash
npm install
npm run dev      # http://localhost:5181
npm run build    # static export → out/ (deploy that folder anywhere: Vercel, Cloudflare Pages, GitHub Pages)
```

## Where things live

| Path | What |
|---|---|
| `app/layout.jsx` | HTML shell, page title/description, fonts |
| `app/page.jsx` | Puts the sections together, in order |
| `app/globals.css` | All styling (light theme) |
| `components/` | One component per section (`Hero`, `Process`, `About`, `Services`, `Projects`, `Faq`, …) plus `Scene` (3D canvas), `SmoothScroll` (Lenis) and `Reveal` (scroll-in animations) |
| `lib/scene.js` | The 3D diorama, camera stations and scroll-driven animation |
| `lib/projects.js` | **Project showcase data** — edit the `PROJECTS` array |
| `public/assets/` | Logos and project screenshots |

To add a project: copy an entry in `lib/projects.js`, put its screenshot in `public/assets/projects/` and set `image: "/assets/projects/your-file.webp"`.

Respects `prefers-reduced-motion`.
