# Muhammed Shereef K. — Developer Portfolio

Personal developer portfolio for **Muhammed Shereef K.** — **AI/ML & AI Full-Stack Developer | Healthcare AI**.

Live site: [https://shereef888k.github.io/](https://shereef888k.github.io/)

---

## Architecture & Design System

- **Theme**: Midnight Navy (`#080B14`) dark-first design paired with strategic high-contrast light editorial bands (`#F4F7FC`), Electric Blue (`#4D8DFF`), and Cyan (`#36D9E8`) accents.
- **Typography**: `Space Grotesk` / `Sora` for headings, `Inter` for body copy, and `JetBrains Mono` for technical metadata.
- **Motion & Graphics**:
  - **GSAP + ScrollTrigger** for scroll-linked parallax and timeline progression.
  - **Framer Motion** for component transitions, magnetic controls, 3D card tilt, and active navigation indicators.
  - **Lenis** smooth scrolling synchronized with GSAP.
  - Custom interactive 3D-projected neural lattice canvas (`NeuralLatticeCanvas`) and bespoke vector schematics (`ProjectVisualArt`), with full `prefers-reduced-motion` support.

---

## Sections

1. **Hero**: Synchronized with the official master resume (`AI/ML & AI Full-Stack Developer | Healthcare AI`), portrait frame, 3D-projected neural lattice canvas, availability badge (`Immediately Available · UAE Visit Visa · Dubai / UAE & International`), and direct Resume/Work actions.
2. **About**: Editorial summary, Yenepoya University BCA convocation highlight (`Jul 2023 – May 2026`), languages (`English`, `Hindi`, `Malayalam`), location (`Kasaragod, Kerala, India`), and engineering problem-solving approach.
3. **Skills**: Interactive domain filter across **Programming & Data**, **AI & Machine Learning**, **Backend & Full-Stack**, **Cloud Platforms**, **Healthcare Technology**, **Robotics & IoT**, and **Developer Tools**.
4. **Experience**: Interactive GSAP-driven career timeline covering **ShikshaVertex** (`Artificial Intelligence & Medical Coding Intern`, May 2026 – Oct 2026) and **QTest Solutions** (`AI Full Stack Intern`, Mar 2026 – May 2026) with verified certificate previews.
5. **Projects**: Healthcare AI priority showcase (**Medical Report Analyzer**, **Hospital AI System — Patient Triage & Department Guidance**, **Blood Support System**), **AI Admin Dashboard**, **IMDb Review Sentiment Classifier**, **Netflix Content Explorer**, and **Human Following Robot** (with 4 hardware build photos & 5 demonstration videos).
6. **Education, Achievements & Certifications**: Yenepoya University BCA details, **University NSS Best Volunteer Award 2025–26** ceremony gallery, and filterable gallery of **33 verified PDF credentials** (starting with the resume's highlighted certifications) with inline PDF preview.
7. **Contact**: Email (`shereef888k@gmail.com`) with one-click copy interaction, phone (`+91 9207101461`), LinkedIn, GitHub, Portfolio URL, and official Resume PDF (`public/Muhammed-Shereef-K-Resume.pdf`) download/preview.

---

## Tech Stack

- **Framework**: React 18 & TypeScript
- **Bundler**: Vite 6
- **Styling**: Tailwind CSS 4 (`@tailwindcss/vite`)
- **Animation**: GSAP (`gsap` + `ScrollTrigger`), Framer Motion 11, Lenis
- **Icons**: Lucide React + custom SVG assets
- **Asset Pipeline**: Sharp (`scripts/build-images.mjs`)

---

## Local Development & Production Build

Requires **Node.js 18+** (Node 20+ recommended).

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build dist/
npm run build

# Preview production build locally
npm run preview
```

To regenerate responsive WebP portraits and the Open Graph social preview image (`public/assets/og-image.jpg`):

```bash
node scripts/build-images.mjs
```

---

## GitHub Pages Deployment

Deployment is automated via `.github/workflows/deploy.yml`:

1. Push changes to the `main` branch.
2. GitHub Actions sets up Node.js 20, runs `npm ci`, executes `npm run build`, and deploys `./dist` to GitHub Pages (`base: './'` in `vite.config.ts`).
3. Ensure **Settings → Pages → Source** is set to **GitHub Actions** in your repository settings.

---

## Updating Content

All portfolio content is centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts).
The official resume PDF is located at `public/Muhammed-Shereef-K-Resume.pdf`.
