# Taameer v2 — Art Direction

**Design read:** Agency landing for clinic owners and SMB founders, Awwwards-level, Swiss construction language, built with Next.js + Tailwind v4 + GSAP.
**Dials:** VARIANCE 9 · MOTION 7 · DENSITY 3.

## Why v1 failed (skill audit)
Anthropic frontend-design trait 1 exactly (cream #F4F1EA, serif display, clay accent). Trait 5 chrome (mono `//` eyebrows on every section, middle dots, arrows). Taste-skill bans hit: Instrument Serif, single italic accent word, eyebrows > 1 per 3 sections, 01/02/03 on non-sequences, identical rounded cards, fade-up on every section, div fake UI in hero, decorative status dots.

## Anchor: Swiss (Ilm-Alan frontend-design)
Why not the safe pick: AI agencies default to dark Aurora glow. Taameer means construction, so the site is set like an architect's drawing sheet: white, one grotesk, a visible 12-column grid that carries content, and site-safety orange.

| Token | Hex | Role |
|---|---|---|
| `--sheet` | `#F7F7F8` | Page |
| `--ink` | `#15171A` | Text, rules |
| `--graphite` | `#5E636B` | Secondary text (6.0:1) |
| `--rule` | `#D6D8DC` | Grid lines |
| `--orange` | `#FF4F00` | One accent. Fills and display type only, ink text on orange |

Dark mode: sheet `#121416`, ink `#ECEDEF`, rule `#2A2D31`, orange unchanged.

**Type:** Geist only (one family). Display 700, tight tracking, numerals as composition. No serif, no mono.
**Shape:** radius 0 everywhere. Buttons are rectangles.

## Differentiator (the one memorable thing)
**"A clinic's day" scrubber.** Pinned section. Scroll moves a clock from 08:00 to 23:00 across the grid. Each call is a tick. Ticks after hours and during rush start as hollow "missed" marks, then flip orange as Ray answers them. The counter shows missed → 0. Data is labeled as an example day.

## Layout families (no repeats)
1. Hero: giant left-aligned headline on grid, 2 lines, CTA, hero photo right column.
2. Logo wall: real SVG tool logos, logos only.
3. Scrubber: pinned, full width (the bold moment).
4. Services: asymmetric 2fr/1fr/1fr grid, one tile with photo.
5. Process: horizontal numbered sequence (a real sequence, so numbers allowed).
6. Work: full-bleed case study, image + facts.
7. Pricing: table-like comparison set on the grid, middle column filled orange.
8. FAQ: two-column accordion.
9. Book: split, form right.

## Motion rules (Emil Kowalski choreograph)
One orchestrated hero entrance (headline lead, sub + CTA support, photo decoration fade). The scrubber is the only scroll-driven piece. No fade-up on every section. Hover only answers action. Reduced motion: scrubber shows final state, no pin.

## Copy rules
No em dashes. One CTA label everywhere: "Book a free audit". Plain verbs. No invented stats.
