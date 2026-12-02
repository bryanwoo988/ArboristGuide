# Arborist Study Guide · 树艺师学习指南 · Panduan Arboris

An interactive, offline-capable PWA companion to the **ISA *Arborists’ Certification Study Guide*** (Lilly, S.J. 2010, International Society of Arboriculture, ISBN 978-1-881956-69-3), in **English, 中文 (简体) and Bahasa Melayu**.

Live: <https://bryanwoo988.github.io/ArboristGuide/>

## What is in it

- **16 chapters** of study notes that follow the Guide’s chapters. Every paragraph has a page chip (e.g. `p. 119`); tap it to see the full citation.
- **17 interactive labs** (at least one per chapter), built in the PlantPhysiology style: a live picture you play with, a running explanation, and a **mission that earns a star**:
  trunk explorer, CODIT, twig detective, soil texture triangle + pH, drip irrigation planner, fertilizer prescription, right tree/right place, planting simulator, pruning cut lab (3-cut method), cable installation, diagnosis detective, IPM season simulator, tree risk triage, construction site planner, street tree diversity (10–20–30), felling notch builder and pre-climb inspection.
- **Practice:** chapter quizzes (≈100 original questions, each explained and cited), a timed 40-question mock exam, spaced-repetition flashcards (Leitner boxes), and mistake review.
- **Glossary** of every key term, and **search** across notes, terms and labs.
- **Bookmarks and notes** on any section or lab, with backup/restore to a JSON file.
- **Settings:** language (first launch asks, English by default), Match system / Light / Dark, the Woo Brothers **8 appearance themes** (Classic, Paper, Mint, Lavender · Midnight, OLED Black, Slate, Grape), text size, **QR code + share link**, version and update history.

## Sources and citations

- All notes are **summaries written in our own words**; no book text or figures are copied, and the PDF is not in this repository. Practice questions and diagrams are original; each cites the Guide pages it is based on.
- The Guide’s “Other Sources of Information” for each chapter and its recommended-resource list (pp. v–vii) are listed in the app (chapter footers and **Settings → Sources & citations**).
- **Exam blueprint** follows ISA’s [Certified Arborist Examination Outline](https://www.isa-arbor.com/Portals/0/Assets/PDF/Certification-Applications/Cert-Exam-Outline-CA.pdf) (Job Task Analysis 2022): 10 domains and weights, mapped to chapters; the mock exam is weighted by domain.
- **Web sources** (all clickable in the app, accessed 2026-12-02) fill topics whose Guide pages were blank in our scan and support some diagrams: ISA TreesAreGood brochures (New Tree Planting, Mature Tree Care, Pruning Mature Trees, Palms, Avoiding Tree Damage During Construction, Treatment of Trees Damaged by Construction, Recognizing Tree Risk), Penn State Extension (plant diagnostics), Purdue Extension FNR-550 (cabling and bracing), Clemson HGIC (lightning and trees), NC State Extension (construction and tree protection), and the USDA *Soil Survey Manual* (texture classes). The list lives in `WEB` in `js/sources.js`.
- Lab models marked **“Illustrative model”** (IPM populations, irrigation coverage, risk matrix, soil bars) show the Guide’s rules qualitatively; their numbers are not from the Guide.

### Pages that were blank in the source scan — please verify

The PDF used to build v1.0.0 had about 90 blank pages (image data lost in compression). Notes that cite these pages were written from the Guide’s table of contents, index and workbook prompts, and the app flags them with **⚑** and a “verify against the printed book” note:

| Printed pages | Topic |
|---|---|
| 20–21, 34–35, 52–53, 67, 80–81, 94–95, 114–115, 176–177, 196–197, 214–215, 231, 249, 270–271 | chapter openers / workbook pages |
| **99–110** | Ch. 7 planting holes, transplanting, palms, early care, staking, planting specs |
| **127–136** | Ch. 8 palm & specialty pruning, wound dressings, tools, timing, PGRs; Ch. 9 opening |
| **142–157** | Ch. 9 bracing, guying, propping, lightning protection; Ch. 10 general diagnosis |
| **220–225** | Ch. 13 tree protection zones, tunneling, grade changes |
| 296–298, 306–314, 319–320, 330–332, 337–338 | glossary, answers, index pages |

Notes on these pages that are confirmed by a linked published source no longer show ⚑; the citation pop-up says which source was used. The rest still show ⚑ until checked against a complete copy of the Guide (`GAPS` in `js/sources.js`).

## Project layout

```
index.html            shell, pre-paint theme script, home-screen counter
manifest.webmanifest  PWA manifest
sw.js                 offline service worker (cache prefix "arbor-")
css/app.css           design tokens, 8 looks, layout
js/app.js             router, views, settings, citations, notes/bookmarks
js/i18n.js            interface text (en/zh/ms)
js/store.js           preferences, progress, bookmarks, notes (localStorage)
js/practice.js        quizzes, mock exam, flashcards, mistakes
js/content/chNN.js    chapter notes, key terms, quiz questions (en/zh/ms)
js/labs/*.js          the 17 interactive labs
js/sources.js         bibliography, chapter reading lists, scan-gap pages
js/releases.js        release notes (what's new sheet)
js/whatsnew.js        shared Woo Brothers update sheet
js/qrcode.js          offline QR encoder
icons/                app icons, splash screens, share thumbnail
tools/                icon and service-worker build scripts
```

No build step for the app itself: plain ES modules served as static files.

## Publishing a change

1. Edit content or code.
2. Add a release entry at the top of `js/releases.js` (version, Malaysian date, UTC time, notes in en/zh/ms).
3. `node tools/build-sw.mjs` to refresh the offline cache list.
4. If the icon changed: `node tools/make-icons.cjs` (uses the pre-installed Playwright Chromium).
5. Commit and push; GitHub Pages serves the repository root.

Installed copies find the new version on open, on return to the screen and every 15 minutes, and offer “A new version is available — Update now / Later”.

## Woo Brothers app standards

Follows [APP-STANDARDS.md](https://github.com/bryanwoo988/woobrothers.my/blob/main/APP-STANDARDS.md): what’s-new sheet with version and time, update prompt, QR code + share link + version on the Settings page, cache cleanup limited to its own `arbor-` caches, and the home-screen open counter (`home-arboristguide`, cookie-free GoatCounter). The listing form for woobrothers.my is in [`docs/woobrothers-app-entry.md`](docs/woobrothers-app-entry.md).

Study aid only: follow the standards and regulations that apply where you work (e.g., ANSI A300, ANSI Z133).
