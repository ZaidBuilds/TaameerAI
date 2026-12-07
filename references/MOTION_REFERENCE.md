# KaamLabs Motion + Type Reference
*Studied live on 2026-11-28. kaamlabs.in: home, about, work, services, nav.*
*Purpose: learn the system. Build our own. Copy nothing 1:1.*

## 1. Stack they use
| Layer | What |
|---|---|
| App | Vite + React SPA, Tailwind |
| Motion | Framer Motion (springs, `whileInView`, `layoutId`) |
| Scroll | Lenis smooth scroll (`html.lenis`) |
| Extra | GSAP ScrollTrigger (1 spot), a little Three.js |
| CSS | ~25 custom `@keyframes` for loops and entrances |

Our site already has GSAP + Lenis + Tailwind 4 on Next.js 15. Nothing new needed except `motion` (Framer Motion) if we want springs.

## 2. Type system
| Role | Font | Size (1440w) | Weight | Tracking |
|---|---|---|---|---|
| Hero headline | Space Grotesk | 84px | 600 | -0.05em |
| Section titles | Schibsted Grotesk | 64–72px | 400 (home) / 700 (inner) | -0.025em |
| Giant CTA | Schibsted Grotesk | 151px, UPPERCASE | 400 | -0.035em |
| Body | Plus Jakarta Sans | 15–16px | 400–600 | 0 |
| Eyebrows, labels | JetBrains Mono | 11px, UPPERCASE | 500 | +0.2em |
| Footer wordmark | Montserrat | huge | 900 | tight |

**The trick:** 3 grotesks + 1 mono. Headlines tight and big. Labels tiny, mono, spaced. Huge size contrast = premium feel.

## 3. Colour
| Token | Value | Use |
|---|---|---|
| bg | `#FFFFFF` | page |
| surface | `#F6F6F3` | warm off-white panels |
| border | `#E4E4E0` | hairlines |
| ink | `#09090B` | text, dark hero, footer |
| muted | `#52525B` | body copy |
| accent | `#F46036` coral | ONE accent. Dots, arrows, key word, progress bar |

Rule: 95% black/white/warm grey. Accent only on 1 word or 1 dot per screen.

Radii: 16px cards, 20–24px panels, pill buttons (9999px).

## 4. Motion tokens
| Token | Value | Feel |
|---|---|---|
| ease-out | `cubic-bezier(.16,1,.3,1)` | fast start, long soft stop. Main ease |
| ease-soft | `cubic-bezier(.22,1,.36,1)` | entrances |
| ease-inout | `cubic-bezier(.76,0,.24,1)` | panels, wipes |
| overshoot | `cubic-bezier(.34,1.56,.64,1)` | chips, pop-ins |
| spring snappy | stiffness 420, damping 32 | hovers, menu |
| spring soft | stiffness 110, damping 22 | big cards |

Durations: hover 300ms. Entrance 700–1100ms. Stagger 60–90ms. Loops 2–60s.

## 5. Entrance animations (their keyframes)
| Name | What it does | Where |
|---|---|---|
| line-rise | each headline line slides up from 105% + 1.5deg tilt, inside a mask | hero h1 |
| fade-up | 14px up + fade, 900ms | sub copy, buttons |
| stage-in | 24px up + scale .97 → 1, 1200ms | hero dark panel |
| chip-in | 10px up + scale .96, overshoot | list rows, tags |
| draw | underline scaleX 0 → 1 | accent lines |
| blur-in | words go grey/blurred → sharp black | inner-page h1 |

All fire once, on load or `whileInView`. All respect a stagger.

## 6. Section-by-section (home)
| # | Section | Motion idea |
|---|---|---|
| 1 | **Hero.** Dark rounded panel inside white page. H1 3 lines, last word rotates (operations → WhatsApp → follow-ups → bookings). Right: numbered "What we do" list | line-rise on load. Word rotator = words stacked in one grid cell, crossfade + slide, 700ms. List auto-cycles with a progress bar. "Scroll to explore" line loops |
| 2 | **Service marquee.** Icon + service name, big, infinite | 46s linear loop, edge fade masks |
| 3 | **Who we are.** One big sentence, 2 buttons | words fill grey → black as you scroll |
| 4 | **Built for the real world.** Sticky left title. Right: zig-zag cards, folder-tab shape, big word inside | cards rise in on scroll. Word inside each card cycles (Websites that sell → Shopify stores). Tags sit on the notch |
| 5 | **Four ways we grow.** Tabbed panel (4 services) | tab pill slides (`layoutId`). Content crossfades |
| 6 | **Bento.** 12 tiles, 3D clay renders, pastel bgs | tiles stagger in. Hover = lift + image zoom |
| 7 | **Tech stack.** 3 rows of logo pills | rows drift left/right forever. Hover a pill = tooltip "how we use it" |
| 8 | **Giant CTA.** "TELL US WHAT YOU'RE BUILDING" 150px caps. Tilted coral sticker | outlined-text marquee rows behind. Pill button floats in front |
| 9 | **Footer.** Black. Links + giant wordmark across full width | wordmark rises in on reveal |

## 7. Inner pages
- **About:** blur-in h1 → full-bleed project screenshot carousel → 4-step process grid → **sticky horizontal scroll** "Results you can check" (giant numbers + tilted coral stickers, cards slide sideways while you scroll down).
- **Work:** big h1 → case cards: browser + phone mockup on warm bg, big metric (+340%), tags.
- **Services:** numbered rows, title left, copy + tag chips right, arrow circle.

## 8. Global interactions
- **Nav:** transparent at top → floating pill on scroll. Mega menu drops as a white sheet; hovered card lifts, arrow circle turns coral.
- **Buttons:** pill with an arrow circle on the right. Hover = bg turns coral, arrow rotates 45deg. Main CTA does a tiny wiggle every 3.4s.
- **Scroll progress:** 2px coral bar fixed at top.
- **Custom cursor** on some areas.
- **Live dot:** coral dot with `ping` pulse next to eyebrows.

## 9. What makes it feel expensive
1. One ease everywhere (`.16,1,.3,1`). Nothing linear except loops.
2. Text moves by **line**, behind a mask. Not whole blocks fading.
3. Something always moving slowly (marquee, rotator, progress). Page never feels dead.
4. Huge type next to tiny mono labels.
5. One accent colour, used rarely.
6. Every hover has feedback in under 300ms.

## 10. What we must NOT copy
- Their fonts as a set (Space Grotesk + Schibsted + coral = their look).
- Coral `#F46036`, folder-tab card shape, "Kaam means work" style name play.
- Their copy, 3D clay renders, layout order.

We take the **techniques** (line masks, rotators, sticky scroll, marquees, magnetic buttons). We pick our own fonts, colour, shapes and story.
