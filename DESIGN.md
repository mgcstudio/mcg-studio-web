# DESIGN.md — MGC Studio

Design system of record. Extracted from the implemented site (`app/`, `components/site/`). Keep in sync when the visual world changes.

## Thesis

Strict black-and-white editorial world pinned to bymonolog.com: paper background, ink typography, hairline rules, oversized display type, grayscale imagery. One idea carries the site — **type IS the visual**. No color accents, no shadows, no rounded cards, no gradients. Personality comes from scale contrast (11px mono labels vs 10vw display), outline-vs-solid text alternation, and inverted paper/ink section rhythm.

## Tokens (app/globals.css)

| Token               | Value                              | Use                                            |
| ------------------- | ---------------------------------- | ---------------------------------------------- |
| `--color-paper`     | `#f1f0ec`                          | Page background (warm off-white)               |
| `--color-ink`       | `#141412`                          | Text, inverted sections, marquee strip, footer |
| `--font-sans`       | Archivo variable, `axes: ['wdth']` | Everything                                     |
| `--font-geist-mono` | Geist Mono                         | Labels, meta, small caps                       |

Global rules: `img { filter: grayscale(1) }`; `::selection` inverted (ink bg, paper text); smooth scroll; `scroll-mt-20` on anchored sections.

## Type utilities

- `.display` — Archivo stretched: `font-stretch: 125%; font-weight: 800; uppercase; letter-spacing: -0.02em; line-height: 0.88`. Used for H1/H2/watermarks at vw sizes (`text-[10.5vw]` desktop, `text-[9–11.7vw]` mobile — sizes tuned so the widest word fits with ≤0.86em/char budget; verify no `scrollWidth > clientWidth` when changing).
- `.label` — Geist Mono 11px uppercase `tracking-[0.08em]`. Meta rows, section markers, captions. Parenthesized style: `(The studio)`, `(Kind words)`.
- `.text-outline` — `-webkit-text-stroke: 1px currentColor; -webkit-text-fill-color: transparent`. NEVER use `color: transparent` (breaks stroke inheritance). Inherits `color`, so it works on both paper and ink sections; hover-fill via `hover:text-ink hover:[-webkit-text-fill-color:currentColor]`.

## Motion

- `EASE = [0.16, 1, 0.3, 1]` (`components/site/reveal.tsx`) for all framer-motion transitions.
- `Reveal` — `whileInView` y:32→0 fade, `once: true`, `margin: -8%`. Wrap blocks, not single lines.
- Hero image: clipPath `inset(100% 0 0 0 → 0)` on load + `useScroll` parallax (±6%).
- Marquee: CSS `@keyframes marquee` (translateX −50%), 32s, duplicated `aria-hidden` row; disabled under `prefers-reduced-motion`.
- Menu overlay: AnimatePresence clipPath `inset` wipe.
- Services floating preview: spring-follow mousemove (desktop only).

## Layout conventions

- Fixed `mix-blend-difference` header (nav.tsx): wordmark, live IST clock, `(Start a project)` mailto, MENU/CLOSE full-screen ink overlay with numbered anchors 01–05.
- Section rhythm: paper (hero, intro, services, faq) ↔ ink (marquee, process, testimonial, footer). Hairline dividers: `border-t` + `sm:border-l` on paper, `border-white/15` on ink.
- Section headers: `.label` marker + `.display` heading, generous `pt-24 md:pt-36`.
- Buttons: pill `border border-current` or solid `bg-ink text-paper`; icon `ArrowUpRight` for outbound/CTA, `ArrowDown` for scroll cues.
- Accordions (services, FAQ): full-width hairline rows, plus-indicator built from two spans rotating 45° when open, `aria-expanded`/`aria-controls`.
- Footer: giant 3-line mailto display, outlined watermark `text-[18vw]`, 3-column details, `© year` bottom bar.

## Content rules (product truth)

- Email-first CTA: `reachmgcstudio@gmail.com` (mailto with `subject=Project inquiry`). No booking embeds.
- No fabricated clients/stats; proof = real capabilities, timelines (2–4 wks sites, 6–10 wks ecommerce), the one real testimonial (verbatim), 5 FAQ items (verbatim).
- Imagery: Unsplash (grayscale via CSS) + picsum avatar (`seed=mgc-client`). `next.config.ts` allows `images.unsplash.com`, `picsum.photos`.
- Motto: 『 Unlocking digital success 』 (footer bottom bar, 404).
