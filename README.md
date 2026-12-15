# Ricardo's Custom Web App Portfolio

Professional Google Apps Script portfolio and interactive demo gallery — an independent project separate from AI Personal Assistant.

## Five guided prototypes

Open `Index.html` directly in a browser for the self-contained gallery. The first four cards run the existing event and meal forms with fictional, in-memory responses. Daylist is a standalone task planner for a neighborhood book fair. No account, Sheet or network access is needed for local playback.

Each tour starts on opening a card. A brief mouse pass is ignored. Continuous mouse movement for 250 ms over at least 12 pixels pauses playback. Clicks, touch, wheel and keyboard activity pause it immediately. After eight idle seconds, a fresh frame reconstructs the demonstration up to the interrupted step. **My version** switches back to the most recently interrupted frame. **Pause** keeps automatic playback off until **Play tour**. Closing a demo discards the session. Reduced-motion users start paused. The tour points out download and clipboard actions without invoking them.

Edit the sources in `guided/` and `demos/`, then run `node scripts/build-guided.cjs` to regenerate the root gallery. Run `node scripts/build-demo-suite.cjs` for the separate four-form Apps Script backend. Test with `node test.cjs`, `node test-demos.cjs` and `python scripts/test-guided.py` (Playwright with Chromium, optional CHROME executable path).

Hosted gallery configuration can provide titles and descriptions in the original four positions plus Daylist as row five in display order. Verified external destinations appear separately. Gallery previews and walkthroughs always use local sample data. Existing hosted projects require a separate release.

## Start here

- [CONTINUE.md](CONTINUE.md) — simple instruction to resume this project in ChatGPT Work
- [docs/WORK_IMPLEMENTATION_PROMPT.md](docs/WORK_IMPLEMENTATION_PROMPT.md) — approved public-safe implementation requirements
- [GitHub Issues](https://github.com/rbarrios815/custom-web-app-portfolio/issues) — project tasks

## Original scope

A responsive 2×2 gallery of four fully clickable real app homepage screenshots (Christmas Demo, Thanksgiving Demo, Baby Decker, Baby Rafa Flores), sourced from four existing Google Apps Script web apps. Separate Google Sheet-backed configuration, public demo validation, Email Me and Text Me buttons, accessibility, desktop/mobile QA, and deployment verification.

### Approved public-demo data architecture

- **Keep this repository public.** Ricky approved public visibility.
- The four displayed apps — Christmas Demo, Thanksgiving Demo, Baby Decker, and Baby Rafa Flores — must each use a verified non-identifying demo-only Sheet (or an already-synthetic Sheet).
- **Preserve originals:** if an existing source Sheet holds real records, create and connect a sanitized demo copy instead of wiping or overwriting it.
- The separate portfolio configuration Sheet remains the gallery's source of truth.
- The detailed [Work implementation prompt](docs/WORK_IMPLEMENTATION_PROMPT.md) and [issue #1](https://github.com/rbarrios815/custom-web-app-portfolio/issues/1) are canonical.
- The original private handoff remains archived for source discovery until the public demo links and datasets have been checked; it is not a requirement to privatize this repository.
