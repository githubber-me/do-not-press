# DO NOT PRESS

A seven-act interactive browser catastrophe disguised as one very pressable
button. Every press escalates the incident through gravity failure, cursor
multiplication, an emergency broadcast, a browser-sized singularity, and a
temporal rewind.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Press `Escape` at any time to reset.

## Validate

```bash
npm run lint
npm run build
```

The experience respects reduced-motion preferences and includes a sound toggle.

## Deploy to Vercel

Import the parent Git repository into Vercel and use these project settings:

- Root Directory: `do-not-press`
- Framework Preset: `Next.js`
- Install, Build, and Output settings: leave at their detected defaults

Vercel will run `npm install` and `npm run build`. No application environment
variables are required. The generated production domain is used automatically
for Open Graph image URLs; `NEXT_PUBLIC_SITE_ORIGIN` remains available as an
optional explicit override.
