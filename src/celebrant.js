// A stylized celebrant — silhouette, kit and boots, drawn from scratch.
// Deliberately not a likeness of any real person: no face, no number,
// no crest, no hair. Limbs are stroked so the pose reads at any size.
export const celebrantSVG = () => `
<svg viewBox="0 0 120 182" aria-hidden="true" focusable="false">
  <g class="legs"><path d="M51 98 46 138 42 172"/><path d="M69 98 74 138 78 172"/></g>
  <g class="arms"><path d="M47 46 37 72 33.5 95"/><path d="M73 46 83 72 86.5 95"/></g>
  <ellipse class="kit" cx="39" cy="175" rx="9.5" ry="4.6" transform="rotate(-7 39 175)"/>
  <ellipse class="kit" cx="81" cy="175" rx="9.5" ry="4.6" transform="rotate(7 81 175)"/>
  <circle class="body" cx="60" cy="21" r="11.5"/>
  <path class="body" d="M56 31h8v6h-8Z"/>
  <path class="kit" d="M60 34c-8.4 0-14.6 2.6-18.2 5.7-1.9 1.6-2.8 3.4-2.8 5.3l1.4 42.6c0 2.3 1.9 4.1 4.2 4.1h30.8c2.3 0 4.2-1.8 4.2-4.1L81 45c0-1.9-.9-3.7-2.8-5.3C74.6 36.6 68.4 34 60 34Z"/>
  <path class="body" d="M40.6 86h38.8l-1.4 20.2c-.1 1.7-1.5 3-3.2 3h-29.6c-1.7 0-3.1-1.3-3.2-3Z"/>
</svg>`
