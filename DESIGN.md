# Strangers for Now: marketing site design notes

## Brief
- Subject: Strangers for Now, a service that puts 10 to 12 strangers (aged 20 to 45) in a crew for an
  8-week season with one planned quest a week. City-neutral, always.
- Audience: adults who want more people in their week. Job: explain it in 3 seconds, earn a tap on "Get placed".
- Assets: brand kit (mark, lockup, tokens, Tabler quest icons), six AI-generated concept photos (Higgsfield,
  Nano Banana Pro), labelled as concepts on the page.
- Constraint: one static page on GitHub Pages (project page under `/strangers-for-now/`).
- Stack: Astro (static HTML, tiny JS, built-in image pipeline to AVIF/WebP), GSAP + ScrollTrigger, Lenis.

## Concepts considered
| | A. Twelve hands (the product's own arc) | B. The season strip (formal) | C. First Hello (the mark) |
|---|---|---|---|
| Idea | Twelve "Hello" hands start scattered and Ink, and gather into one Tomato crew as you scroll | The page is the 8-square season: a sticky strip fills week by week | Everything arrives with a wave, like saying hi to a stranger |
| Anchor | "12 strangers. One plan a week. Eight weeks." is literally the product | The app's season timeline: eight squares, Week 8 in Tomato | The mark is a waving hand |
| Originality / fit / feasibility / portability | 4 / 5 / 4 / 1 | 3 / 5 / 5 / 2 | 3 / 4 / 5 / 3 |

Picked A, with B as the season section and C's "wave" as the motion verb.

## Concept card
```
Idea:        Twelve strangers become one crew while you scroll.
Metaphor:    A season: scattered in Week 1, together by Week 8.
Signature:   Pinned "12 strangers. One plan a week. Eight weeks." stage. Twelve marks drift apart in Ink,
             line up behind one plan, then cluster into a 4x3 crew and turn Tomato. One driver (scroll
             progress) moves the hands, the three lines and the week counter, with an idle drift at rest.
Emotion:     Warm, a little cheeky, instantly clear.
Motion verb: Wave hello: things arrive with a small tilt and settle.
Screenshot:  The twelve Tomato hands in a tight crew next to "Eight weeks."
```

## System
- Palette (brand): Ink #17140F text and structure, Paper #F7F2EA ground, White #FFFFFF cards, Tomato #FF4D2E
  lead (CTA, Week 8, final call), Tomato Deep #C8341A small red text, Muted #5E574C secondary text (6.4:1 on Paper).
  Quest brights appear only in the season strip, as tiles with Ink icons and big Ink numerals (3:1+ as large text).
  Tomato text on Paper fails contrast, so red emphasis is a Tomato block behind Ink text.
- Type: Familjen Grotesk Bold for display and numbers (tracking -0.045em at display sizes, -0.03em at h3),
  DM Sans 400/500/700 for body (17-18px, 1.55 leading).
- Grid: 12 columns, 24px gutter (16px phone), max 1440. Sections alternate split, full-bleed, sticky-stage,
  card grid, dark band, accordion, full-bleed Tomato.
- Shape: cards 22px radius, buttons pills, icon badges are Paper circles with an Ink ring popping out of a card's
  top-right corner. No shadows, no gradients, no emoji.
- Motion: power3.out for arrivals (0.7-1.0s large, 0.4s small), back.out(1.6) only for icon pops. Stagger 60ms.
  One clock (gsap.ticker drives Lenis and the hands). Reduced motion: no smooth scroll, no pin, final states shown.
- Idle: the hands drift a few px at rest on the ticker, paused off screen and off under reduced motion.

## Sections
1. Header: lockup, anchors, Get placed. Hides on scroll down, returns on scroll up. Menu button on phone.
2. Hero (split 7/5): H1 promise "Come as a stranger. Leave with a crew." + bouldering concept photo with icon badge.
3. Signature stage (sticky): the explainer line in three beats with twelve hands.
4. How it works (sticky title left, numbered steps right; a sequence, so numbers are honest): "Plans first. Friends follow."
5. The season (8-card strip, colour tiles fill in order) + Week 8 photo.
6. The crew (asymmetric photo collage + three short truths, captains).
7. Price (Ink band, two white cards, the small print in plain words).
8. FAQ (details/summary).
9. Final call (Tomato): "Find your Wednesday people."
10. Footer (Ink): signature "Strangers for now. Not for long.", concept-image note.

## Genericness test
- A generic model would centre a hero over a blob and ship three feature cards. Here the hero is split with a
  real photo and a Tomato block on "a crew", the features are a numbered sequence, and the signature is built
  from the brand's own mark and its own explainer line.
