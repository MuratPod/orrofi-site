# render-screens

Renders marketing PNGs from the public OrroFi prototype.

```bash
cd tools/render-screens
npm install
npx playwright install chromium
npm run render
```

Validate committed PNGs without re-rendering or rewriting the catalog:

```bash
npm run render:check
```

Output: `../../assets/screens/*.png` and `index.md`.

Config: `frames.json` (screen ids, flags, output filenames).

Frames with `"sanitizePlaceholders": true` use `placeholderSanitize` in the config to replace legal `[...]` markers in the DOM at render time (prototype source unchanged).

Screenshots crop `#phone` only so prototype chrome (theme/lang toggles) stays outside the frame.