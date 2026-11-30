# VSV Code — Portfolio Website

React + Vite + TypeScript + Tailwind CSS v4, with Framer Motion and Lucide icons.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # preview the production build
```

## Edit your content (no code changes needed)

All content lives in `src/data/`:

| File | What it controls |
| --- | --- |
| `site.ts` | Email, WhatsApp, availability label, form endpoint, nav links |
| `team.ts` | Member bios, roles, skills, GitHub links, photos |
| `projects.ts` | Client projects and AI/ML projects |
| `content.ts` | Services, tech stack, process steps, expectations |

Look for `TODO` comments — those are facts only your team can confirm.

## Contact form

- **No setup:** the form opens the visitor's email app, addressed to `vsvcode2005@gmail.com`, with the inquiry pre-filled. The success message is *not* shown in this mode, because the site can't know whether the email was actually sent.
- **Recommended:** create a free form endpoint (e.g. Formspree or Web3Forms), set `VITE_FORM_ENDPOINT` in `.env`, and submissions go straight to your inbox. The success message appears only after the server confirms.
- A hidden honeypot field filters basic bots. Add your provider's captcha/spam settings for stronger protection. Never put secret keys in `VITE_` variables.

## Before going live

1. Replace `https://example.com` in `index.html`, `public/robots.txt`, `public/sitemap.xml` (or set `VITE_SITE_URL` and update the `index.html` tags) with your real domain.
2. Fill in the `TODO` items in `team.ts` and `projects.ts`.
3. Project previews are **mockups with fictional data**. Swap in real, client-approved screenshots if you want (add images to `public/` and extend `Projects.tsx`).
4. Add verified AI/ML projects to `aiProjects` in `projects.ts`.

## Deploy

Static site — deploy the `dist/` folder anywhere.

- **Vercel / Netlify:** import the repo; build command `npm run build`, output directory `dist`.
- **GitHub Pages / any host:** run `npm run build` and upload `dist/`.
- Serve over HTTPS.

## Structure

```
src/
  components/   Navbar, Hero, About, Services, Projects (+ case-study modal), Team,
                Sections (Tech, SEO, AI/ML, Process, Expectations), ContactForm, Footer
  data/         site, team, projects, content
public/         favicon, og-image, robots.txt, sitemap.xml
```
