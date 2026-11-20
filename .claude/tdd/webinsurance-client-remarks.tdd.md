# TDD Evidence Report — WebInsurance client remarks 2–5

**Date:** 2026-11-19
**Branch:** development
**Source plan:** inline `/ecc:plan` output in session (no `*.plan.md` artifact was written)

## TDD deviation — declared up front

This repository has **no test infrastructure**: `package.json` scripts are only
`dev` / `build` / `start` / `lint`, there are zero `*.test.*` / `*.spec.*` files and no
Jest, Vitest or Playwright config. The user was asked (Step 0) and chose to implement
without introducing a new test stack.

Consequently **no automated RED gate was run**. There are no failing-then-passing
automated tests to cite. Validation was done with the checks the project actually has
(`yarn lint`, `yarn build`) plus scripted DOM assertions and screenshots against the
running dev server. This report does not claim PASS for any test that was not executed.

## User journeys

1. As a visitor, I want the `webinsurance.ro` wordmark to look identical everywhere, so the brand reads as one identity.
2. As a visitor on *Import Auto WEBCAR.eu*, I want the headline laid out on 3 readable lines, so the offer is easy to scan.
3. As a visitor, I want "Pas 1" / "Pas 2" and their explanatory text outside the clickable area, so only the action itself is a button.
4. As a visitor, I want the distributing agent's name and RAF code, so I know who is legally responsible.

## Task report

### Task 1 — Footer wordmark uses the real logo (remark 2)
- **Summary:** `components/layout/footer/index.tsx` rendered the wordmark as `<h3>webinsurance.ro</h3>` in Geist sans beside the gold cube icon. Replaced with the serif logo asset `/images/logo-webinsurance.png`, the same asset the header uses.
- **Command:** `yarn lint` / `yarn build` / browser screenshot of footer at localhost:3005
- **Result:** lint `Done in 1.65s`, build `Done in 11.46s`, footer screenshot shows the serif wordmark matching the header.
- **Guarantee:** the wordmark is now one image asset in header, footer and the WEBCAR page — no font can diverge.

### Task 2 — Hero on exactly 3 lines (remark 3)
- **Summary:** `app/solutii-webcar/page.tsx` h1 reduced from `text-3xl/4xl/5xl` to `text-2xl/3xl/4xl`, constrained to `max-w-3xl`, and split into three `sm:block` spans forcing the client's line breaks.
- **Command:** DOM assertion in the running page:
  `document.querySelector('h1').innerText`
- **Output:**
  ```
  h1_fontSize: "36px"
  h1_text: "Alege-ți mașina perfectă pe WEBCAR.eu,\napoi întoarce-te pe WebInsurance.ro\nsă o asiguri instant și să câștigi bonusuri!"
  ```
- **Guarantee:** at >=640px the headline renders on exactly the 3 lines the client specified. Below 640px it wraps naturally (3 lines is not achievable at 375px without unreadable text) — intentional.

### Task 3 — Step labels lifted out of the buttons (remark 4)
- **Summary:** each grid cell became a plain `<div>` holding: label `<p>` above, the `<a>`/`<Link>` button (logo row only), helper `<p>` below.
- **Command:** DOM assertion on the running page, checking `.closest('a')` for each text node.
- **Output:**
  ```
  pas1_inside_link:   false
  pas2_inside_link:   false
  helper_inside_link: false
  ```
- **Guarantee:** only the "Explorează WEBCAR" / "Intră în contul webinsurance.ro" rows are clickable; the step labels and footnotes are not part of any link.

### Task 4 — Agent data (remark 5)
- **Summary:** regulatory paragraph in the footer rewritten from `Cod RAF "Horea Gal"` to name the agent and the real code.
- **Command:** browser screenshot of the footer regulatory block.
- **Output:** renders "Distribuția polițelor de asigurare se realizează prin platforma webinsurance.ro. Agent: **Gal Horea Mihai**, Cod RAF: **43176**, în calitate de asistent în brokeraj al Inter Broker de Asigurare".
- **Guarantee:** agent name and RAF code 43176 are present in the footer on every page.

## Verification table

| # | What is guaranteed | How verified | Type | Result |
|---|--------------------|--------------|------|--------|
| 1 | Footer wordmark is the serif logo asset, not Geist text | screenshot of footer, localhost:3005 | visual | PASS |
| 2 | Hero h1 renders on exactly 3 lines at >=640px | `h1.innerText` returns 3 newline-separated lines | DOM assertion | PASS |
| 3 | Hero font-size reduced (36px at desktop, was 48px) | `getComputedStyle(h1).fontSize === "36px"` | DOM assertion | PASS |
| 4 | "Pas 1"/"Pas 2" are not inside an `<a>` | `pas1.closest('a') === null` | DOM assertion | PASS |
| 5 | Third-row helper text is not inside an `<a>` | `helper.closest('a') === null` | DOM assertion | PASS |
| 6 | Agent name + RAF 43176 render in the footer | screenshot of regulatory block | visual | PASS |
| 7 | No lint regressions | `yarn lint` | lint | PASS |
| 8 | Production build succeeds | `yarn build` | build | PASS |
| 9 | Layout holds at 375px | screenshots at mobile viewport | visual | PASS |

## Coverage and known gaps

- **Coverage: not measured.** No test runner exists, so no coverage figure can be produced. The 80% target in the TDD skill is not met and cannot be met without adding a test stack.
- **No regression net.** These changes are protected only by lint + build + this one-off manual verification. A future edit can silently undo any of them.
- **Open question for the client:** `app/(content-pages)/termeni-si-conditii/page.tsx` and
  `app/(content-pages)/politica-de-confidentialitate-gdpr/page.tsx` still cite `RAF94329`.
  Left untouched — unclear whether that company-level code should also become 43176.
- **Open question on the logo:** assumed the existing PNG is the asset the client sent.
  If a new file was sent with a different font, the asset needs swapping.

## Suggested follow-up

Add Playwright with four specs mirroring rows 2, 4, 5 and 6 above. They are cheap to write
(all are structural DOM assertions already proven to work) and would turn this manual
verification into a permanent gate.

---

# Addendum — remark 2, real root cause and fix (2026-11-19)

The first fix for remark 2 (pointing the footer at `logo-webinsurance.png`) made the
wordmark *consistent*, but consistently **wrong**. The client reported it again.

## Root cause

`public/images/logo.svg` is **byte-identical** to the SVG the client re-sent
(`docs/webinsurance changes/Logo W-ins v0.2.svg`):

```
9dd134bc2a63938fa905635e73972d1ca08896fe  public/images/logo.svg
9dd134bc2a63938fa905635e73972d1ca08896fe  .../Logo W-ins v0.2.svg
```

That file contains **0 `<path>` elements** and one live `<text>` node:

```xml
<text style="font-family:&quot;Century Gothic&quot;;font-size:14.089px;fill:#1e293b">
  <tspan>webinsurance.ro</tspan></text>
```

Century Gothic is a Monotype font bundled with Microsoft Office. On this machine it exists
ONLY inside the Word app bundle
(`/Applications/Microsoft Word.app/Contents/Resources/DFonts/Century Gothic.ttf`) and is not
registered system-wide — `~/Library/Fonts` and `/Library/Fonts` do not contain it.

Therefore:
- the PNG was exported from this SVG on a machine that could not resolve the font -> serif baked in
  (confirmed by dimensions: SVG is 542.84x95.686, the code passes `width={543} height={96}`);
- rendering the SVG directly reproduces the same serif, because the browser resolves
  `font-family` against the *viewer's* fonts at render time.

Verified in-browser: original PNG and original SVG render identically serif.

## Fix applied

Generated `public/images/logo-webinsurance.svg`: the wordmark converted to vector outlines,
no font reference at all.

- Shaped with **uharfbuzz** against the real Century Gothic TTF (so GPOS kerning matches the design),
  glyph outlines extracted with **fontTools**, emitted as a single `<path>`.
- Baseline placed at the original's resolved coordinates: x = 55.819-25.489 = 30.330,
  y = 63.278-47.338 = 15.940, font-size 14.089 — same viewBox `0 0 143.627 25.317`.
- Embedded cube JPEG downscaled 1460x1290 -> 320x283 (235 KB -> 15 KB).
- **File size 335 KB -> 36 KB.**
- The TTF was used only to generate outlines; **no font file is shipped**
  (`find public -iname "*.ttf" -o -iname "*.otf" -o -iname "*.woff*"` returns 0).

## Verification

| # | What is guaranteed | How verified | Result |
|---|--------------------|--------------|--------|
| 1 | Outline geometry matches real Century Gothic exactly | Overlaid outlined path (black) on `<text>` rendered with the actual TTF via @font-face, identical viewBox/x/y/font-size — zero red fringe at both stacking orders | PASS |
| 2 | Layout matches the designer's original | Ink bbox right edge = **143.627**, exactly the authored viewBox width | PASS |
| 3 | Shipped SVG has no font dependency | `grep -c "font-family\|<text"` = **0**; `grep -c "<path"` = **1** | PASS |
| 4 | All 3 references load the SVG | DOM: 3 `<img>` at 256/136/192 px, `naturalWidth` 543x96, `complete: true` | PASS |
| 5 | Header renders Century Gothic | zoomed screenshot | PASS |
| 6 | Footer renders Century Gothic | zoomed screenshot | PASS |
| 7 | No licensed font in the build output | `find public` for ttf/otf/woff = **0** | PASS |
| 8 | Lint clean | `yarn lint` -> Done in 1.68s | PASS |
| 9 | Production build succeeds | `yarn build` -> Done in 12.46s | PASS |

Generator script kept at `<scratchpad>/logo/outline.py` (not added to the repo).

## Notes

- `public/images/logo-webinsurance.png` and `public/images/logo.svg` are now **unused**.
  Left in place — removal not requested.
- Tell the designer: re-exporting the same file will not help. They must apply
  *Path -> Object to Path* (Inkscape) or *Type -> Create Outlines* (Illustrator) before export.

---

# Addendum 2 — favicon + Open Graph image (2026-11-19)

Requested: generate a favicon from `public/images/w-ins-icon-gold.png`, and a share/OG image.

## Source

`w-ins-icon-gold.png` — 646x555 RGBA, gold (#c5a059) line-art cube on transparency, 26% opaque pixels.

## Decision: navy tile, not transparent

Rendered the mark at 16/32/48 px in three treatments and inspected magnified. On a light
browser tab the transparent gold line-art is nearly illegible at 16 px (thin strokes, low
contrast). A solid navy (#1e293b, the brand ink colour) tile with the gold mark at 88% fill
reads clearly at every size, and is also required for `apple-icon` since iOS composites
non-opaque icons. Navy chosen on that evidence, not by default.

## Generated

| File | Size | Purpose |
|---|---|---|
| `app/favicon.ico` | 16+32+48, RGBA | browser tab (replaced) |
| `app/icon.png` | 512 | Next.js App Router generic icon |
| `app/apple-icon.png` | 180 | iOS home screen |
| `public/android-chrome-192x192.png` | 192 | referenced by site.webmanifest, previously **missing** |
| `public/android-chrome-512x512.png` | 512 | referenced by site.webmanifest, previously **missing** |
| `app/opengraph-image.png` | 1200x630 | link sharing (replaced) |

The previous `app/opengraph-image.png` was a 512x512 **orange mark from a different brand** —
wrong brand and wrong aspect ratio for OG.

New OG card: navy background, gold hairline frame, gold cube, "webinsurance.ro" set in
Century Gothic (consistent with the logo), tagline and service list beneath.

**Font trap avoided:** Century Gothic has no `ș` (U+0219) or `ț` (U+021B), so Romanian text
set in it renders as .notdef boxes. Verified via cmap before rendering; the wordmark
(pure ASCII) uses Century Gothic, all Romanian copy uses Avenir Next, which was confirmed to
cover ă â î ș ț.

## Bug found and fixed during verification

First `favicon.ico` was written with RGB PNG frames. Next.js/Turbopack rejects this:

```
⨯ ./app/favicon.ico  Processing image failed
Caused by: Format error decoding Ico: The PNG is not in RGBA format!
```

**Every page returned HTTP 500.** Rebuilt the ICO keeping RGBA frames. Also note Pillow's
ICO writer silently drops requested sizes larger than the base image — the first attempt
produced a single 16x16 frame; fixed by saving from a 256px base.

## Metadata wiring

`app/layout.tsx` gained two keys:
- `metadataBase: new URL('https://webinsurance.ro')` — without it Next resolves `og:image`
  against the request origin, so shared links would have pointed at localhost.
- `manifest: '/site.webmanifest'` — the manifest existed but was linked from nowhere.

`public/site.webmanifest` had empty `name`/`short_name`; filled in, theme colour set to the
brand navy.

Note: `app/layout.tsx` still wraps `<meta viewport>`, `<link canonical>` and `<link icon>` in
`next/head`, which is a **Pages Router API and is inert in the App Router** — those three tags
are not emitted from there. Icons and manifest now come from the metadata API instead.
The canonical URL is still being dropped; left alone, not requested.

## Verification (production build, `next start -p 3099`)

| # | What is guaranteed | Evidence | Result |
|---|--------------------|----------|--------|
| 1 | ICO contains 3 frames, all RGBA | `Image.open(...).ico.sizes()` -> [(16,16),(32,32),(48,48)], mode RGBA each | PASS |
| 2 | Site renders (no 500 from the icon decoder) | homepage HTTP 200 after fix; was 500 before | PASS |
| 3 | og:image is an absolute production URL | `https://webinsurance.ro/opengraph-image.png?...` | PASS |
| 4 | og:image dimensions advertised | `og:image:width 1200`, `og:image:height 630` | PASS |
| 5 | Icon links emitted | `favicon.ico sizes=48x48`, `icon.png sizes=512x512`, `apple-touch-icon sizes=180x180` | PASS |
| 6 | Manifest linked | `<link rel="manifest" href="/site.webmanifest">` | PASS |
| 7 | All assets serve 200 with right content-type | ico/png/manifest all 200, `image/x-icon`, `image/png`, `application/manifest+json` | PASS |
| 8 | Romanian diacritics render in the OG card | visual inspection: "Asigurări", "Garanție și Finanțare", "Călătorie", "Locuință" | PASS |
| 9 | Lint clean | `yarn lint` -> Done in 1.43s | PASS |
| 10 | Production build succeeds | `yarn build` -> Done in 11.69s | PASS |

Generator script: `<scratchpad>/favicon/build.py` (not added to the repo).
