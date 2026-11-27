# Kalfred Multi-Investment Ltd — Landing Page

React + Vite + Tailwind CSS v4 rebuild of the Figma Make site.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Images

Add these two files to `public/` (export them from your Figma file):

- `public/hero.jpg` — the port / truck background photo
- `public/logo.png` — the KM logo

Until then, the hero shows a plain navy background and the logo falls back to a "KM" wordmark.

## Structure

```
src/
  data.js              # all text content: nav, stats, services, steps, email
  index.css            # Tailwind import + brand colors / font (@theme)
  App.jsx
  components/
    Header.jsx         # nav + mobile menu
    Hero.jsx
    About.jsx          # "Who we are"
    Services.jsx       # "What we do" grid
    Process.jsx        # "How it works"
    Contact.jsx        # orange CTA (mailto)
    Footer.jsx
    ui.jsx             # Eyebrow label, Logo
```

Brand colors live in `src/index.css` (`brand`, `navy`, `ink`, `cream`) and are used as Tailwind classes like `bg-brand` and `text-ink`.
