# Warm Architectural Background Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add a warm white-to-soft-orange site background, two airy linear architectural columns, and a subtle gradient tint over the existing hero slideshow.

**Architecture:** Keep `EngineeringBackground` as the fixed, decorative, non-interactive SVG layer mounted by the root layout. Define the page gradient and column styling in global CSS, preserve existing content layering and the dark footer, and tint the current hero images through the existing shade element.

**Tech Stack:** Next.js 16.5.3 App Router, React 19, TypeScript, global CSS, inline SVG, Node.js built-in test runner.

## Global Constraints

- Preserve the Arabic RTL site structure, current routes, and existing image slideshow.
- Keep the footer dark and unchanged.
- Keep decorative SVG hidden from assistive technology and below page content.
- Avoid horizontal overflow; soften or hide side columns on narrow screens.
- Do not add dependencies or new motion.
- Preserve unrelated existing work in the working tree.

---

## File map

- Modify `tests/site-design-contract.test.mjs` to assert the background/column/hero contracts using the existing Node test runner.
- Modify `src/components/EngineeringBackground.tsx` to add mirrored decorative column drawings inside the existing SVG.
- Modify `src/app/globals.css` to provide the page gradient, column appearance/responsive treatment, translucent section surfaces as needed, and hero tint.
- Modify `src/components/AssemblyHero.tsx` to render the side columns above the full-bleed images and below hero text; preserve the existing slideshow and controls.
- Do not modify `src/app/layout.tsx`; its existing background mounting is sufficient.

### Task 1: Add failing background contract tests

**Files:**
- Modify: `tests/site-design-contract.test.mjs`

**Interfaces:**
- Consumes: `src/components/EngineeringBackground.tsx`, the existing CSS selectors, and `.assembly-shade` in the stylesheet.
- Produces: an automated contract that fails until the warm gradient and both decorative columns are implemented.

- [x] **Step 1: Load the background component source in the test.**

Add this read to the existing `Promise.all` array and destructuring in `tests/site-design-contract.test.mjs`:

```js
readSource("../src/components/EngineeringBackground.tsx"),
```

Name the corresponding destructured value `engineeringBackground`.

- [x] **Step 2: Add the regression test.**

Append this test to `tests/site-design-contract.test.mjs`:

```js
test("site background has a warm gradient, airy side columns, and a tinted hero", () => {
  assert.match(styles, /--background-warm-gradient\s*:/);
  assert.match(styles, /\.engineering-background\{[^}]*background:var\(--background-warm-gradient\)/);
  assert.match(engineeringBackground, /engineering-column-left/);
  assert.match(engineeringBackground, /engineering-column-right/);
  assert.match(engineeringBackground, /translate\(200 0\)/);
  assert.match(engineeringBackground, /translate\(1400 0\) scale\(-1 1\)/);
  assert.match(styles, /\.engineering-column\{[^}]*stroke:var\(--gold\)/);
  assert.match(styles, /\.engineering-column\{[^}]*opacity:\.24/);
  assert.match(styles, /\.assembly-shade\{[^}]*linear-gradient/);
  assert.match(styles, /\.engineering-column\{[^}]*opacity:\.055/);
  assert.match(hero, /className="assembly-columns"/);
  assert.match(styles, /\.assembly-columns\{[^}]*z-index:2/);
  assert.match(styles, /rgba\(255,255,255,\.35\)/);
  assert.match(styles, /rgba\(235,132,78,\.42\)/);
});
```

- [x] **Step 3: Run the focused test and confirm it fails for the missing contract.**

Run from `_next_init/app`:

```bash
node --test tests/site-design-contract.test.mjs
```

Expected: the existing checks pass and the new check fails because the gradient token and column drawings have not been added yet.

### Task 2: Implement the background and hero tint

**Files:**
- Modify: `src/components/EngineeringBackground.tsx`
- Modify: `src/components/AssemblyHero.tsx`
- Modify: `src/app/globals.css`

**Interfaces:**
- Consumes: the selectors and behavior defined by Task 1.
- Produces: two mirrored decorative SVG columns in the global background and a second pair above the hero slideshow but below its text; a global gradient via `--background-warm-gradient`; a visible white-to-orange tint on `.assembly-shade`.

- [x] **Step 1: Add two mirrored SVG column groups.**

Inside the existing SVG in `src/components/EngineeringBackground.tsx`, after the grid `<rect>` elements and before the existing plan group, add the following SVG. It uses the existing `viewBox`, adds no interaction, and stays within the side margins:

```tsx
        <g className="engineering-column engineering-column-left" transform="translate(200 0)">
          <path d="M52 132H132V154H52Z M62 154H122V178H62Z M68 178H116V806H68Z M60 806H124V830H60Z M50 830H134V850H50Z" />
          <path d="M78 188V796 M92 188V796 M106 188V796 M58 143H126 M56 818H128" />
        </g>
        <g className="engineering-column engineering-column-right" transform="translate(1400 0) scale(-1 1)">
          <path d="M52 132H132V154H52Z M62 154H122V178H62Z M68 178H116V806H68Z M60 806H124V830H60Z M50 830H134V850H50Z" />
          <path d="M78 188V796 M92 188V796 M106 188V796 M58 143H126 M56 818H128" />
        </g>
```

- [x] **Step 2: Define the gradient and style columns in `src/app/globals.css`.**

Add the token to the existing `:root` declarations:

```css
--background-warm-gradient:linear-gradient(180deg,#fff 0%,#fffaf6 48%,#f8e6d8 100%);
```

Change only the background declaration in `.engineering-background` to:

```css
.engineering-background{position:fixed;inset:0;z-index:0;overflow:hidden;pointer-events:none;background:var(--background-warm-gradient)}
```

Add these rules alongside the existing engineering background rules:

```css
.engineering-column{fill:none;stroke:var(--gold);stroke-width:1.2;opacity:.24;vector-effect:non-scaling-stroke}
.engineering-column-left,.engineering-column-right{pointer-events:none}
```

In the existing `@media(max-width:768px)` engineering background block, lower `.engineering-column` opacity to `.055` so the side drawings recede on narrow screens. Keep the existing overflow rules intact.

- [x] **Step 3: Apply the translucent warm tint over the hero images.**

After `.assembly-shade` and before `.assembly-name` in `src/components/AssemblyHero.tsx`, add this decorative SVG. Its layer is above the photo/shade and below the heading, actions, and scroll cue. Keep the existing `heroImages` and interval unchanged.

```tsx
        <svg className="assembly-columns" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
          <g className="assembly-column assembly-column-left" transform="translate(200 0)">
            <path d="M52 132H132V154H52Z M62 154H122V178H62Z M68 178H116V806H68Z M60 806H124V830H60Z M50 830H134V850H50Z" />
            <path d="M78 188V796 M92 188V796 M106 188V796 M58 143H126 M56 818H128" />
          </g>
          <g className="assembly-column assembly-column-right" transform="translate(1400 0) scale(-1 1)">
            <path d="M52 132H132V154H52Z M62 154H122V178H62Z M68 178H116V806H68Z M60 806H124V830H60Z M50 830H134V850H50Z" />
            <path d="M78 188V796 M92 188V796 M106 188V796 M58 143H126 M56 818H128" />
          </g>
        </svg>
```

Use these styles in `src/app/globals.css`:

```css
.assembly-shade{background:linear-gradient(115deg,rgba(255,255,255,.35) 0%,rgba(255,250,246,.08) 48%,rgba(235,132,78,.42) 100%),linear-gradient(rgba(0,0,0,.25),rgba(0,0,0,.25))}
.assembly-columns{position:absolute;inset:0;z-index:2;width:100%;height:100%;pointer-events:none;opacity:.5}
.assembly-column{fill:none;stroke:rgba(255,235,215,.9);stroke-width:1.6;vector-effect:non-scaling-stroke}
```

- [x] **Step 4: Ensure section surfaces reveal the gradient without reducing readability.**

Keep the existing semi-transparent light section bands. Change `.studio-how-work-bg` from `background:var(--white)` to `background:rgba(255,255,255,.62)`. Leave white cards, image panels, navbar, and footer surfaces opaque as they currently are.

- [x] **Step 5: Run the focused test.**

Run:

```bash
node --test tests/site-design-contract.test.mjs
```

Expected: all tests pass, including the new background contract.

### Task 3: Validate project quality and responsive behavior

**Files:**
- No additional source changes unless a validation failure requires a focused correction in the files above.

**Interfaces:**
- Consumes: completed source changes from Task 2.
- Produces: verified lint/build/test results and visual confirmation at desktop and mobile widths.

- [x] **Step 1: Run the complete repository test file.**

Run:

```bash
node --test tests/site-design-contract.test.mjs
```

Expected: all tests pass.

- [x] **Step 2: Run lint.**

Run:

```bash
npm run lint
```

Expected: exit code 0.

- [x] **Step 3: Run the production build.**

Before running it, consult the installed Next.js guide under `node_modules/next/dist/docs/` as required by the repository's `AGENTS.md`. Then run:

```bash
npm run build
```

Expected: exit code 0 without new Next.js warnings related to the changed files.

- [x] **Step 4: Review the rendered homepage and one inner route at desktop and mobile widths.**

Check `/` and `/about` at a desktop viewport and a 390px mobile viewport. Confirm the gradient is visible behind transparent bands, both columns remain behind the content and fade on mobile, the hero slideshow remains visible under its tint, the footer stays dark, and there is no horizontal scrolling or obscured text.

- [x] **Step 5: Review the final diff.**

Run:

```bash
git diff --check
git status --short
```

Expected: no whitespace errors; the existing user changes remain present and only the planned source/test files are added by this implementation.
