# DO NOT PRESS

A seven-act interactive browser catastrophe disguised as one very pressable
button.

The experience lives in `do-not-press/` and is deliberately asset-light: its
particle swarms, event horizon, interface collapse, procedural sound, and rewind
sequence are generated in the browser.

## Run it

```bash
cd do-not-press
npm install
npm run dev
```

Then open `http://localhost:3000` and make one bad decision seven times.

## Deploy to Vercel

Import this repository and set the Vercel project’s **Root Directory** to
`do-not-press`. Keep the detected Next.js, npm, build, and output settings.

## Checks

```bash
npm run lint
npm run build
```

Press `Escape` at any point for an emergency reset. Motion is reduced when the
operating system's reduced-motion preference is enabled, and sound can be muted
from the header.
