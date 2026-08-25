# Art sources

`og.html` renders `public/og.png`, the social card. It is a page rather
than a static image so the figure stays generated from `src/celebrant.js`
instead of being redrawn by hand.

To regenerate after the figure or the wording changes:

```sh
python3 -m http.server 5192 --directory ..   # serve the repo root, so ../src resolves
# open http://localhost:5192/tool/og.html, screenshot #card at 1200 x 630,
# and save it over public/og.png
```

It lives here rather than in `public/` on purpose — anything in `public/`
is published, and this is a tool, not a page.
