# Suii — landing page

The marketing site for [Suii](https://github.com/ramialkaro/suii), the
celebration app, live at **https://suii.ramialkaro.fi**. It ships before the app does.

The hero is not a screenshot or a video: it is the app's celebration
rebuilt in the browser. Tap the phone and the figure jumps, turns, lands,
sets off a shockwave and shouts, with a crowd synthesised live through the
Web Audio API. Same timings as the Flutter app, same figure geometry.

## Running it

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # → dist/
npm run preview
```

## How it is put together

```
index.html          Shell, meta tags, fonts
src/
  main.js           Router, EN/AR copy, page markup, reveal-on-scroll
  stage.js          The interactive celebration: animation, sparks, synthesised roar
  celebrant.js      GENERATED — mirrored from the app repo's tool/figure/
  style.css         The whole design system, in one hand-written sheet
public/
  favicon.svg
  _redirects        Client-side routing on Netlify
netlify.toml        Build, SPA fallback, security headers
```

Vanilla JS with a small client-side router — the same stack as the other
landing pages in this workspace. Vite and Tailwind are present for the
build pipeline; the styling itself is hand-written CSS with design tokens
on `:root`.

### Routes

`/` · `/privacy` · `/terms` · `/support`

All four render from `src/main.js`; the host must fall back to
`index.html` for unknown paths (`netlify.toml` and `public/_redirects`
both do this).

### The figure is generated

`src/celebrant.js` is not hand-written. The app repo owns the figure in
`tool/figure/figure.js`; its `sync_figure.py` writes both the Flutter
geometry and this file, so the site and the app can never disagree about
the celebrant. Edit it there, run the script, copy the result across.

### Notes

- **The sound is synthesised, never loaded.** `stage.js` builds the crowd
  from filtered noise and the shout from a swept sawtooth, so the page
  ships no audio file and needs no licence. The `AudioContext` is created
  on the first real tap, which keeps autoplay policy happy.
- **Reveal-on-scroll is progressive.** The opacity rules are scoped to
  `html.js`, so with JavaScript disabled every section is simply visible.
- **Arabic is a text-node pass.** `translatePage()` walks the rendered DOM
  and replaces the longest strings first, then flips `dir` to `rtl`.
- **Reduced motion still celebrates** — the shout appears, it just skips
  the travel.

## Deploying

Netlify, publishing `dist`, served at https://suii.ramialkaro.fi.

`netlify.toml` carries the build command, the SPA fallback and the
security headers; `public/_redirects` repeats the fallback so the routes
keep working if the site is ever moved to a host that only reads that
file.

The store listing already points at this domain for the privacy, support
and marketing URLs — see `docs/STORE_LISTING.md` in the app repo.

## Licence

Source: MIT. Artwork and copy: all rights reserved.
