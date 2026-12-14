# Fondo dinámico y movimiento Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the two static background images with rows of colored code-like lines that travel horizontally, and add entrance, scroll and hover motion across the home page.

**Architecture:** A server component renders deterministic rows of pills; each row is a duplicated track translated -50% in a CSS loop. One small client component flags sections as visible with IntersectionObserver. All motion lives in `globals.css` and is disabled under `prefers-reduced-motion`.

**Tech Stack:** Next.js 14 (static export), Tailwind 3, plain CSS keyframes, vitest against the built `out/` folder.

**Spec:** `docs/superpowers/specs/2026-12-14-fondo-dinamico-design.md`

## Global Constraints

- No new dependencies.
- Animate only `transform` and `opacity`.
- `prefers-reduced-motion: reduce`: background still, no entrances, no reveals, content fully visible.
- Background is decorative: `aria-hidden="true"`, `pointer-events-none`.
- Content must stay visible when JavaScript does not load.
- `tests/bundle.test.ts` keeps passing: each page under 400 KB of raw JS.
- Do not delete `public/bg/*.png`.
- Tests run against `out/`: always `npm run check` (build, then tests).
- Commits: conventional commits, no AI attribution.

## Review Focus

1. JavaScript disabled or failed: sections must not stay hidden. Pinned in Task 2 (hidden state is scoped to a `js` class set by an inline script).
2. Reduced motion: nothing moves and nothing is hidden. Pinned in Task 1 and Task 2 (CSS assertions on the built stylesheet).
3. Narrow screens (375 px): no horizontal scrollbar from the moving tracks. Checked in Task 4 in the browser.
4. Server and client markup differ (hydration warning) if rows are random. Pinned in Task 1 (deterministic generator test).
5. Section already in view on load, or reached through an anchor link (`/#casos`): it must show. Checked in Task 4 in the browser.

---

### Task 1: Animated code-lines background

**Files:**
- Create: `src/lib/codeLines.ts`
- Create: `src/components/CodeLinesBackground.tsx`
- Modify: `src/components/index.ts` (export it)
- Modify: `src/components/home/Hero.tsx`, `src/components/home/ContactCta.tsx`
- Modify: `src/app/globals.css`
- Test: `tests/code-lines.test.ts`, `tests/home.test.ts`

**Interfaces:**
- Produces:
  - `type CodeLineRow = { pills: { width: number; color: string; opacity: number }[]; duration: number; reverse: boolean }`
  - `buildCodeLineRows(seed: number, count: number): CodeLineRow[]`
  - `<CodeLinesBackground seed={number} rows={number} />`, root element has `data-code-lines`
  - CSS classes `code-lines`, `code-lines__row`, `code-lines__track`, keyframes `code-lines-drift`

- [ ] **Step 1: Write the failing unit test** in `tests/code-lines.test.ts`

```ts
it("is deterministic for a seed", () => {
  expect(buildCodeLineRows(7, 12)).toEqual(buildCodeLineRows(7, 12));
});
it("differs between seeds", () => {
  expect(buildCodeLineRows(7, 12)).not.toEqual(buildCodeLineRows(8, 12));
});
it("builds slow rows in both directions", () => {
  const rows = buildCodeLineRows(7, 12);
  expect(rows).toHaveLength(12);
  expect(rows.every((r) => r.duration >= 40 && r.duration <= 110)).toBe(true);
  expect(rows.some((r) => r.reverse) && rows.some((r) => !r.reverse)).toBe(true);
  expect(rows.every((r) => r.pills.length >= 6)).toBe(true);
});
```

- [ ] **Step 2: Add the failing page assertions** to `tests/home.test.ts`

```ts
it("uses the animated background instead of the images", () => {
  expect(html().match(/data-code-lines/g)).toHaveLength(2);
  expect(html()).not.toContain("/bg/Intro.png");
  expect(html()).not.toContain("/bg/Contacts.png");
});
it("stops the background under reduced motion", () => {
  expect(css()).toMatch(/prefers-reduced-motion:\s*reduce/);
  expect(css()).toContain("code-lines-drift");
});
```

`css()` concatenates every `out/_next/static/css/*.css`; add it to `tests/helpers/out.ts` as `readOutCss(): string`.

- [ ] **Step 3: Run** `npm run check`. Expected: the new tests fail.

- [ ] **Step 4: Implement `buildCodeLineRows`** in `src/lib/codeLines.ts`

Seeded PRNG (mulberry32), no `Math.random`. Pill width 40–220 px. Colors from the Tailwind palette: `#E3646E`, `#BB72E9`, `#3996DB`, `#82BC4F`, `#EABD5F`, and `#292C34` weighted to roughly half the pills. Pill opacity 0.25–0.6. Row duration 40–110 s. `reverse` alternates by PRNG, guaranteeing at least one of each.

- [ ] **Step 5: Implement `CodeLinesBackground`** (server component)

Root: `absolute inset-0 overflow-hidden pointer-events-none`, `aria-hidden="true"`, `data-code-lines`, class `code-lines`. Each row renders its pills twice inside one `code-lines__track` so translating -50% loops seamlessly; duration and direction go in inline CSS variables `--duration` and `--direction`. Pills are 8 px tall, fully rounded, 16 px apart.

- [ ] **Step 6: Add the CSS** to `globals.css`

`code-lines` gets a horizontal `mask-image` that fades the middle (opaque at the edges, about 15% opacity between 35% and 65%). `code-lines__track` is `width: max-content`, `will-change: transform`, animated with `code-lines-drift` (`translateX(0)` to `translateX(-50%)`, linear, infinite, `animation-direction: var(--direction)`). Under `prefers-reduced-motion: reduce`, `animation: none`.

- [ ] **Step 7: Use it in `Hero` (seed 7, 14 rows) and `ContactCta` (seed 23, 10 rows)**

Remove the `bg-[url(...)] bg-cover bg-no-repeat` classes, add `relative overflow-hidden` to the section and `relative` to the content wrapper so it sits above the background.

- [ ] **Step 8: Run** `npm run check`. Expected: all pass.

- [ ] **Step 9: Commit** `feat: replace background images with animated code lines`

---

### Task 2: Hero entrance and scroll reveal

**Files:**
- Create: `src/components/Reveal.tsx` (client component)
- Modify: `src/components/index.ts`, `src/app/layout.tsx`, `src/app/globals.css`
- Modify: `src/components/home/Hero.tsx`, `Services.tsx`, `Plans.tsx`, `Process.tsx`, `Cases.tsx`, `AboutTeaser.tsx`, `ContactCta.tsx`
- Test: `tests/home.test.ts`

**Interfaces:**
- Produces:
  - `<Reveal className?: string>{children}</Reveal>`: renders a `div` with `data-reveal`; sets `data-visible="true"` the first time it intersects, then stops observing
  - CSS classes `hero-enter` (with `--enter-index` 0..3) and keyframes `enter-up`
  - `<html>` gets class `js` from an inline script in `layout.tsx`

- [ ] **Step 1: Write the failing tests** in `tests/home.test.ts`

```ts
it("wraps the sections below the hero in reveal containers", () => {
  expect(html().match(/data-reveal/g)!.length).toBeGreaterThanOrEqual(6);
});
it("only hides reveal content when JavaScript is running", () => {
  expect(css()).toMatch(/\.js \[data-reveal\]:not\(\[data-visible\]\)/);
  expect(css()).not.toMatch(/(^|\})\[data-reveal\]\s*\{[^}]*opacity:\s*0/);
});
it("marks the document as scripted before paint", () => {
  expect(html()).toContain('document.documentElement.classList.add("js")');
});
```

- [ ] **Step 2: Run** `npm run check`. Expected: fail.

- [ ] **Step 3: Implement `Reveal`** with one `IntersectionObserver` per instance (`rootMargin: "0px 0px -10% 0px"`, `threshold: 0.1`), disconnecting after the first hit. If `IntersectionObserver` is missing, set visible immediately.

- [ ] **Step 4: Add the inline script** to `<head>` in `layout.tsx` (exact text asserted above).

- [ ] **Step 5: Add the CSS**

`.js [data-reveal]:not([data-visible])` is `opacity: 0; transform: translateY(24px)`. `[data-reveal]` transitions opacity and transform over 600 ms with `cubic-bezier(0.22, 1, 0.36, 1)`. `hero-enter` runs `enter-up` (same offset and easing, 700 ms, `both`) delayed by `calc(var(--enter-index) * 90ms)`. Under reduced motion: no animation, no transition, `opacity: 1`, `transform: none`.

- [ ] **Step 6: Apply**

Hero: `hero-enter` on subtitle, title, paragraph and button row with indexes 0–3. Other sections: wrap the inner content container (not the `<section>`, so anchors keep their position) in `Reveal`.

- [ ] **Step 7: Run** `npm run check`. Expected: all pass, including the 400 KB bundle limit.

- [ ] **Step 8: Commit** `feat: add hero entrance and scroll reveal`

---

### Task 3: Hover response on cards and buttons

**Files:**
- Modify: `src/app/globals.css`
- Modify: `Services.tsx`, `Plans.tsx`, `Process.tsx`, `Cases.tsx`, `Hero.tsx`, `ContactCta.tsx`, `nav/Header.tsx`
- Test: `tests/home.test.ts`

**Interfaces:**
- Produces: CSS classes `card-lift` and `btn-press`

- [ ] **Step 1: Write the failing test**

```ts
it("gives cards and primary buttons a hover response", () => {
  expect(html().match(/card-lift/g)!.length).toBeGreaterThanOrEqual(8);
  expect(html()).toContain("btn-press");
});
```

- [ ] **Step 2: Run** `npm run check`. Expected: fail.

- [ ] **Step 3: Add the CSS**

`card-lift`: 200 ms transition on transform and border-color; on hover `translateY(-4px)` and border `#878EA1` (the recommended plan keeps its red border). `btn-press`: 150 ms transition; hover `translateY(-1px)`, active `scale(0.97)`. Both wrapped in `@media (hover: hover)` for the hover part, and transform disabled under reduced motion.

- [ ] **Step 4: Apply** `card-lift` to every `article` and process `li`; `btn-press` to every red pill button and plan button.

- [ ] **Step 5: Run** `npm run check`. Expected: all pass.

- [ ] **Step 6: Commit** `feat: add hover response to cards and buttons`

---

### Task 4: Browser verification

- [ ] **Step 1:** Start the dev server and open the home page. No console errors, no hydration warnings.
- [ ] **Step 2:** Desktop: lines travel horizontally in both directions, headline and buttons read clearly, loop has no visible jump.
- [ ] **Step 3:** Scroll to the bottom: every section appears. Load `/#casos` directly: the section is visible.
- [ ] **Step 4:** 375 px wide: `document.documentElement.scrollWidth === window.innerWidth`.
- [ ] **Step 5:** Fix anything found, rerun `npm run check`, commit fixes.
