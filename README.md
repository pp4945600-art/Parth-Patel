# Parth Patel — Portfolio v2 (React.js)

A one-page portfolio built with **React 18 + Vite + Framer Motion**.

**Concept: "Wireframe → Website."** The site loads as a blueprint and *renders* into the
finished design. A switch in the menu flips the whole portfolio back to wireframe view.

## New in v2
- **Reactive name** — each letter of the name widens and thickens near the cursor (Archivo variable font). Outlined letters fill in.
- **Living blueprint grid** — canvas dot field in the hero that drifts and is pushed away from the pointer (`GridField.jsx`).
- **Horizontal work gallery** — on wide screens the Work section pins and scrolls sideways, switching to each project's colours (`Work.jsx`). Phones get a stacked layout.
- **Command menu** — `Ctrl/⌘ + K` or `/` to jump to sections, copy email, download the resume, open projects (`CommandPalette.jsx`).
- **Draggable skills** — throw the skill chips around; they spring back.
- **Velocity marquee** — two rows of client names that speed up with scrolling and reverse when you scroll up.
- **Scramble text** — nav links and section labels decode on view and hover (`Scramble.jsx`).
- **Cursor labels** — the cursor turns into a label ("Open site ↗", "Drag me", "Preview").
- **Live clock** — current time in Vadodara (IST) in the hero.

## Run it

```bash
npm install
npm run dev        # open http://localhost:5173
npm run build      # production files go to /dist
```

## Edit your content
Everything (text, skills, jobs, projects, client sites, education, contact) is in
**`src/data.js`**. Change it there — no need to touch the components.

## Deploy (free)
- **Vercel:** push this folder to GitHub → import on vercel.com → Deploy (auto-detects Vite).
- **Netlify:** build command `npm run build`, publish directory `dist`.

## Structure
```
src/
  App.jsx            page layout, loader + wireframe state, scroll progress
  data.js            ALL content
  wire.js            wireframe-mode context
  styles.css         design system + wireframe mode
  components/
    Loader.jsx       "rendering" intro screen
    Cursor.jsx       custom cursor with live x/y readout (desktop only)
    Nav.jsx          floating nav, active-section highlight, mobile menu, wireframe switch
    Hero.jsx         split-letter name, rotating words, self-building browser mock
    ProjectMock.jsx  CSS-drawn mini preview of each project
    Magnetic.jsx     magnetic buttons
    Marquee.jsx      infinite client-name strip
    About.jsx        scroll-lit paragraph + animated counters
    Skills.jsx       filterable skill groups (animated tabs)
    Experience.jsx   timeline that fills as you scroll
    Work.jsx         featured projects with 3D tilt + parallax
    Clients.jsx      14 client sites list
    Learning.jsx     education + academic projects
    Resume.jsx       resume preview (page images), full-screen viewer, PDF download
    Contact.jsx      big CTA, copy-email, WhatsApp, footer
```

## Update your resume
Replace the files in **`public/resume/`**:
- `Parth-Patel-Resume.pdf` — the file people download
- `page-1.webp`, `page-2.webp` — the preview images (export each PDF page as an image, about 1240px wide)

The preview uses images rather than an embedded PDF so it shows correctly on every phone.

## Animations
Preloader, letter-by-letter name reveal, typing URL bar, wireframe-to-render transitions,
magnetic buttons, 3D tilt on hover, parallax previews, scroll-linked text and timeline,
number counters, layout-animated skill tabs, marquee, scroll progress bar, custom cursor.
All motion turns off automatically for visitors who set "reduce motion" on their device.

## Tips
- Add a photo: replace the `PP` avatar in `About.jsx` with an `<img>` from `/public`.
- Real screenshots: swap `<ProjectMock>` in `Work.jsx` for `<img src="/shots/saffair.jpg">`.
