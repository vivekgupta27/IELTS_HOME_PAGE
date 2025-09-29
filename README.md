# IELTS Edge — Home Page (React + Vite + Tailwind)

A modern, responsive homepage for a fictional IELTS institute. Built with React (Vite) and Tailwind CSS with a clean, modular component structure.

## Tech Stack
- React 18 + Vite
- Tailwind CSS v4 (via `@tailwindcss/postcss`)

## Getting Started
```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure
```
src/
  components/
    Navbar.jsx
    Hero.jsx
    Features.jsx
    Testimonials.jsx
    BrandPartners.jsx
    CTA.jsx
    Footer.jsx
  App.jsx
  index.css
```

## Design Highlights
- Classic-yet-modern visual system:
  - Neutral base (white/slate) with a strong brand accent (`--brand-600` / `--brand-700`).
  - Clear hierarchy via larger headings and generous line-heights.
- Modular components and utilities:
  - Reusable helpers in `src/index.css` (`container-responsive`, `.btn-*`, card styles).
  - Sections are self-contained components for easy maintenance.
- Refined Navbar and Hero:
  - Sticky navbar with subtle blur and hover underlines.
  - Straightforward hero message with solid accent (no gradient text) for readability.
- Features grid:
  - Four balanced cards with soft borders, hover elevation, and crisp icons.
- Testimonials (static):
  - Six concise student reviews in a responsive 1/2/3-column grid.
- Brand partners strip:
  - Continuous left-to-right marquee, larger brand names, masked edges, adjustable speed.
- CTA and Footer:
  - Strong, readable CTA; footer with clear links and contact details.
- Accessibility and responsiveness:
  - Large tap targets, focus on contrast, mobile-first responsive grids.

## Notes
- This is a static front-end; anchor links navigate within the page.
- Replace placeholder images/brand names with your own assets when available.

## GitHub
```bash
git init
git add .
git commit -m "feat: IELTS Edge homepage"
# Create a new GitHub repo (no README), then:
git branch -M main
git remote add origin https://github.com/<your-username>/ielts-edge-homepage.git
git push -u origin main
```

## License
MIT
