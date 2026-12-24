# Shivam Ghate — Python & AI Engineering Portfolio

A premium, responsive React + Vite portfolio presenting Shivam's experience in Python development, data analytics and AI/ML, alongside his progression towards Python backend and Agentic AI engineering.

## Highlights

- Dark editorial design with emerald accents and responsive layouts
- Animated section reveals, responsive navigation and project cards
- Profile, experience, skills, selected projects, research and contact sections
- Résumé PDF served from `public/resume.pdf`
- Direct links to GitHub, LinkedIn, live projects and research publication
- Accessibility-minded reduced-motion support and semantic section navigation

## Tech stack

- React 18
- Vite 5
- Framer Motion
- Lucide React
- Custom CSS

## Run locally

Install Node.js 18+ (Node 20 LTS recommended), then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The deployable site is generated in `dist/`.

## Deploy

**Vercel:** Import the GitHub repository, choose the Vite framework preset, set build command to `npm run build` and output directory to `dist`.

**Netlify:** Build command `npm run build`; publish directory `dist`.

## Personalisation checklist before publishing

1. Replace the initials-based hero/profile mark with Shivam's approved portrait in `src/App.jsx` and `public/` if desired.
2. Confirm every project demo and repository URL is public and current.
3. Confirm contact details and résumé are up to date.
4. Add screenshots or short demo clips for the strongest projects.
5. Update the project cards when the Agentic AI capstone is ready; the learning section intentionally describes it as a current focus, not completed work.

## Content accuracy

Experience, education, skills and project descriptions are based on the supplied résumé and previously supplied project details. Technologies are listed as skills or project stack items only where supported by those details. The portfolio does not claim years of experience or completed Agentic AI production systems.
