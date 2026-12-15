---
name: Carrera y Caminata Pueblo Viejo 2026
description: Community race-day site for a 7 km run and walk on the rural roads of Pueblo Viejo de Nicoya, Guanacaste.
colors:
  crema: "#F8F5E7"
  card: "#EFE9D4"
  forest: "#173D29"
  forest-deep: "#0F2A1B"
  gold: "#A68139"
  gold-ink: "#8A6A2B"
  petrol: "#08627E"
  olive: "#59683C"
typography:
  display:
    fontFamily: "Oswald, Arial Narrow, sans-serif"
    fontSize: "clamp(3.75rem, 13vw, 9rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "0.01em"
  headline:
    fontFamily: "Oswald, Arial Narrow, sans-serif"
    fontSize: "clamp(2.4rem, 6vw, 4.25rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "0.005em"
  title:
    fontFamily: "Oswald, Arial Narrow, sans-serif"
    fontSize: "1.4rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "0.025em"
  numeral:
    fontFamily: "Oswald, Arial Narrow, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 700
    lineHeight: 1
    fontFeature: "\"tnum\" 1"
  kicker:
    fontFamily: "Oswald, Arial Narrow, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.24em"
  body:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "\"lnum\" 1"
  button:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.06em"
  label:
    fontFamily: "Montserrat, system-ui, sans-serif"
    fontSize: "0.68rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.16em"
rounded:
  xl: "0.75rem"
  2xl: "1rem"
  3xl: "1.5rem"
  panel: "2rem"
  full: "9999px"
spacing:
  gutter: "1.25rem"
  gutter-sm: "2rem"
  gap: "1.5rem"
  header-to-content: "3.5rem"
  section-y: "6rem"
  section-y-md: "8rem"
components:
  button-gold:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.crema}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: "1rem 2rem"
  button-gold-hover:
    backgroundColor: "#977530"
  button-forest:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.crema}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: "1rem 2rem"
  button-forest-hover:
    backgroundColor: "#1F5136"
  button-glass-dark:
    textColor: "{colors.crema}"
    typography: "{typography.button}"
    rounded: "{rounded.full}"
    padding: "1rem 2rem"
  nav-link-active:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.crema}"
    rounded: "{rounded.full}"
    padding: "0.5rem 1rem"
  card-glass:
    textColor: "{colors.forest}"
    rounded: "{rounded.3xl}"
    padding: "2rem"
  card-featured:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.crema}"
    rounded: "{rounded.panel}"
    padding: "2.5rem"
  faq-item:
    textColor: "{colors.forest}"
    rounded: "{rounded.2xl}"
    padding: "1.5rem"
  route-chip:
    textColor: "{colors.forest}"
    rounded: "{rounded.full}"
    padding: "0.625rem 1rem"
  countdown-box:
    textColor: "{colors.crema}"
    typography: "{typography.numeral}"
    rounded: "{rounded.2xl}"
    padding: "1rem"
---

# Design System: Carrera y Caminata Pueblo Viejo 2026

## Overview

**Creative North Star: "Race Day, Start Line to Finish"**

The site reads like the race itself. A cream paper ground with faint grain carries the information. Forest-green bands mark the big moments: the hero photo, the call to action and the footer. A gold dirt-road trail and a petrol-blue river line, both taken from the logo, run between sections as the wayfinding device. A small runner traces the trail as the visitor scrolls. Headlines are condensed Oswald in uppercase, set big and tight like a race bib or start-line banner. Body text is open, friendly Montserrat. Everything is meant to be read on a phone in seconds: date, price, how to pay.

Surfaces are liquid glass. On cream the glass is light (frosted white with a hairline highlight). On forest it is dark (a thin luminous gradient rim). Corners are generously rounded, buttons are full pills, and depth comes from soft forest-tinted shadows, never hard edges. The ornament set is small and local: laurel sprigs drawn from the poster, the dashed trail, mountain silhouettes in page heroes, and a 5% fractal paper grain.

The palette, the Oswald + Montserrat pairing, the uppercase kicker lines with laurels, and the client copy are pinned by the client brief. They are fixed inputs, not choices to revisit.

**Key Characteristics:**
- Cream paper (#F8F5E7) ground; forest (#173D29) bands for hero, CTA and footer.
- Oswald uppercase display, never italic; Montserrat body with lining figures.
- Light liquid glass on cream, dark glass on forest.
- Gold for numbers, prices, the primary CTA and the trail progress stroke; petrol only for route, links and focus.
- Pill buttons, rounded-3xl / 2rem cards, laurel ornaments on kicker lines.
- Scroll-linked route divider as the signature interaction.

## Colors

An earthy Guanacaste palette: paper cream, forest shade, dirt-road gold, river petrol, dry-season olive. All pinned by the client brief.

### Primary
- **Bosque / Forest** (#173D29): Default text color on cream, and the ground of every `.section-dark` band (hero, CTA banner, page heroes, footer, featured price card). Also the active nav-link fill and the secondary solid button.
- **Bosque profundo / Forest Deep** (#0F2C1D): A deeper shade reserved for the deepest backgrounds behind forest bands.

### Secondary
- **Oro tierra / Earth Gold** (#A68139): The primary CTA ("Inscríbete"), prices and numerals on forest, the hero date line, the featured-card ring and badge, the trail progress stroke and the runner's ring. Gold is the "act now / this matters" color.
- **Oro texto / Gold Ink** (#8A6A2B): Gold for small text on cream, where #A68139 fails AA. Used by the `ink` kicker tone.

### Tertiary
- **Azul petróleo / Petrol Blue** (#08627E): Route and river only: the route line on the map placeholder, links in map attribution, the focus outline (2px, offset 2px), the input caret, one icon tile tone. On forest the focus outline lightens to hsl(194 70% 62%).

### Neutral
- **Crema / Cream** (#F8F5E7): Page background and all text on forest.
- **Tarjeta / Card** (#EFE9D4): Alternate section ground (features grid, steps, FAQ, sponsors), which gives the cream page its rhythm of bands.
- **Olivo / Olive** (#59683C): Kicker text on cream, chip labels, hairline dividers at 20% opacity, check-mark tiles at 15%, the scrollbar thumb, the dotted trail underlay.

### Named Rules
**The Petrol Means Route Rule.** Petrol blue marks route, water, links and focus. It is never a CTA fill and never a decorative band.

**The Small Gold Rule.** Gold text smaller than ~1.25rem on cream uses Gold Ink (#8A6A2B). Full gold stays for large numerals, fills, and anything on forest.

**The Two Grounds Rule.** Every section sits on cream, card, or forest. Nothing else becomes a section background.

## Typography

**Display Font:** Oswald 500–700 (with Arial Narrow, sans-serif)
**Body Font:** Montserrat 400–700 (with system-ui, sans-serif)

**Character:** Oswald is the start-line banner: condensed, uppercase, loud and compact. Montserrat is the friendly organizer explaining the details. Body runs with lining figures (`lnum`); prices and the countdown use tabular figures.

### Hierarchy
- **Display** (700, clamp(3.75rem, 13vw, 9rem), 0.9): The hero event name only ("PUEBLO VIEJO"). The CTA banner headline uses a smaller step (700, clamp(3rem, 8vw, 6rem), 0.92).
- **Headline** (600, clamp(2.4rem, 6vw, 4.25rem), 0.95): Section h2 via the shared section header.
- **Title** (600, 1.15–1.5rem, tracking-wide): Card and step titles, plan names, contact names.
- **Numeral** (700, 3.75–4.5rem, 1, tabular): Prices (currency sign set smaller and raised), countdown digits (2rem → 3rem), giant step numbers at 25% Gold Ink, the SINPE number.
- **Kicker** (Oswald 500, 0.95–1rem, 0.24em tracking, uppercase): The client's support lines above headings, flanked by laurel sprigs; olive on cream, gold on forest. The hero's "CARRERA Y CAMINATA" line uses 0.35em tracking.
- **Body** (400–500, 1rem → 1.125rem, 1.625): Paragraphs, capped at max-w-xl (~36rem). Card copy runs 0.95rem.
- **Button** (Montserrat 700, 0.78–1.125rem, 0.06em, uppercase).
- **Label** (Montserrat 600, 0.68–0.75rem, 0.14–0.2em, uppercase): Stat labels, countdown units, route chip labels, footer column headings.

### Named Rules
**The Upright Oswald Rule.** Oswald is always uppercase and never italic. Pinned by the client brief.

**The Verbatim Copy Rule.** Headline and kicker text is the client's copy, used verbatim. Don't write new kicker lines for a surface the brief does not supply copy for.

## Layout

A single centered column of full-bleed bands. Each band has horizontal gutters of 1.25rem (2rem from `sm`) and vertical padding of 6rem (8rem from `md`). Section content opens with a centered header (kicker, headline, optional subtext), then 3.5rem to the content. Content widths step down with purpose: 80rem (7xl) for nav and footer, 72rem (6xl) for grids and the hero, 64rem (5xl) for steps, 56rem (4xl) for the two price cards, 48rem (3xl) for FAQ and headers.

Grids collapse to one column on phones. The 7-item feature grid wraps 4 + 3 centered on desktop, 2-up on tablets, and becomes a compact icon-left list on phones. Packages and steps go 2- and 3-up from `md`. Bands alternate cream and card on the way down, with forest at the top (hero), the climax (CTA) and the bottom (footer). The scroll-linked route divider stitches forest into cream below the hero. The nav is fixed, floating 0.75–1rem from the top; anchors use `scroll-padding-top: 6rem`.

## Elevation & Depth

Depth comes from glass and soft forest-tinted shadows. All shadows are tinted with forest (rgba(23,61,41,…)) or gold, never neutral black on cream. Light glass carries a hairline white top highlight (inset 0 1px 0). Dark glass carries a gradient rim, cream at 42% at the top fading through transparent to 36% at the bottom, drawn as a masked 1.2px border. The paper grain (5% fractal noise) sits under everything on cream.

### Shadow Vocabulary
- **Glass ambient** (`0 1px 3px rgba(23,61,41,.05), 0 4px 16px rgba(23,61,41,.05), inset 0 1px 0 rgba(255,255,255,.9)`): The default for light liquid-glass cards, chips and nav.
- **Glass strong** (`0 2px 8px rgba(23,61,41,.07), 0 8px 32px rgba(23,61,41,.06), inset 0 1px 0 #fff`): The mobile menu panel.
- **Nav scrolled** (`0 6px 24px rgba(23,61,41,.14), inset 0 1px 0 rgba(255,255,255,.9)`): The nav pill once the page scrolls past 40px.
- **Gold button** (`0 6px 18px -6px hsl(40 49% 30% / .6)`, hover `0 10px 26px -8px hsl(40 49% 30% / .7)`): A warm glow under the primary CTA.
- **Featured card** (`0 30px 70px -30px rgba(23,61,41,.7)`): The forest price card lifted off the cream.
- **Popover** (`0 10px 30px rgba(23,61,41,.2)`): Map popups.

### Named Rules
**The Glass Matches Its Ground Rule.** Light liquid glass on cream; dark glass on forest and over the hero photo. Light glass over a forest band reads as a grey slab, so the nav pill switches to a denser cream (rgba(255,253,244,.9)) whenever it sits over `.section-dark`.

## Shapes

Soft and round throughout. Buttons, nav, chips, badges and the hero badge are full pills. Cards use 1.5rem (rounded-3xl). Price cards and the map frame use 2rem. FAQ items and countdown boxes use 1rem. Icon tiles use 1rem squares (40–48px), and on hover they rotate −6°. Dividers are 1px hairlines: olive at 20% on cream, cream at 12–15% on forest. The recurring silhouettes are organic: the wavy trail path, the torn-edge forest-to-cream transition, mountain triangles in page heroes, and laurel sprigs.

## Components

### Buttons
Confident pills that press back.
- **Shape:** Full pill (9999px), icon gap 0.5rem, trailing arrow icon at 1.1em.
- **Gold (primary):** Earth Gold fill, cream text, uppercase Montserrat 700, 0.06em tracking; 1rem × 2rem padding in heroes (0.625rem × 1.25rem in the nav). Hover darkens to hsl(40 52% 39%) and deepens the glow.
- **Forest (secondary solid):** Forest fill, cream text; hover lightens to hsl(148 45% 22%). Used on cream for the non-featured plan and section-level links.
- **Glass dark (secondary on forest):** Dark-glass-strong body with cream text; hover adds 15% cream.
- **Motion:** Transform and shadow use `cubic-bezier(0.16, 1, 0.3, 1)` over 0.25s. Active presses down: `translateY(1px) scale(0.985)`. Hover nudges the arrow (2px, −2px).
- **Focus:** Petrol outline, 2px, offset 2px (lighter petrol on forest).

### Chips
- **Route stat chips:** Light-glass pills with an olive uppercase label (0.68rem, 0.14em) beside an Oswald 700 value.
- **Badge:** Gold pill with cream uppercase 0.75rem text ("MÁS COMPLETO"), sitting across the top edge of the featured card.

### Cards / Containers
- **Corner Style:** 1.5rem (feature, step cards); 2rem (price cards, map frame).
- **Background:** Light liquid glass on cream or card; forest with a 2px gold ring for the featured plan.
- **Shadow Strategy:** Glass ambient; the featured card uses the deep featured shadow.
- **Border:** 1px white at 78% (light glass).
- **Internal Padding:** 1rem → 1.75rem (feature tiles), 2rem (steps), 2rem → 2.5rem (price cards).

### Inputs / Fields
No form fields ship. Registration opens a Google Form in a new tab.

### Navigation
A floating bar: logo badge at left, a light-glass pill of links in the center (Montserrat 600, 0.8rem), and the gold "Inscríbete" pill at right. The active link fills forest with cream text; others go to a forest/8% fill on hover. It gains the scrolled shadow after 40px and turns denser (`.on-dark`) over forest bands. On mobile, a glass toggle opens a strong-glass panel (1.5rem radius) with Oswald 1.25rem uppercase links and the event date below an olive hairline. Escape and outside-click close it.

### Kicker line
The client's uppercase support line above a heading (Oswald 500, 0.24em tracking) with a laurel sprig on each side (14 × 28px, 80% opacity). The sprig is mirrored on the right, and only the left sprig shows when start-aligned. Olive on cream, gold on forest. It appears only where the brief supplies the line.

### Countdown
Four dark-glass boxes (1rem radius) in a row: tabular Oswald digits in cream above tracked uppercase labels. On race day it swaps to a gold "¡Hoy es la carrera!" line, and afterwards to a thank-you with a gallery link. An `aria-live` region carries the spoken value.

### Route divider (signature)
A 9–13rem band that tears the forest edge into cream with a gold hairline. A dotted olive trail underlays a gold progress stroke that draws with scroll, and a forest runner disc (gold ring, soft gold glow) rides the path. It is decorative (`aria-hidden`), and under reduced motion it sits static.

### FAQ
Light-glass `<details>` rows, 1rem radius, Montserrat 600 questions. A round toggle (forest/6%) rotates 180° and fills forest when open. Opening animates block-size where `interpolate-size` is supported.

### Route map
Light-glass frame (2rem radius) with the route silhouette in petrol over cream as a placeholder until MapLibre loads lazily. MapLibre controls get 14px radii and forest shadows; popups use cream on a 16px radius. Its unlayered CSS sets `.maplibregl-map { position: relative }`, which beats Tailwind's `absolute`, so the map canvas always lives inside a positioned `absolute inset-0` wrapper. The legend uses round POI discs in the palette: forest for start and finish, petrol for water, olive for assistance, gold for breakfast.

## Do's and Don'ts

### Do:
- **Do** use cream, card and forest as the only section grounds, and alternate them to pace the page.
- **Do** set every headline in Oswald uppercase, upright, with tight leading (0.9–0.95).
- **Do** use gold for the one primary action per view, for prices and for numerals; use Gold Ink (#8A6A2B) for small gold text on cream.
- **Do** keep petrol for route, links and focus outlines.
- **Do** pair light liquid glass with cream and dark glass with forest; switch the nav to its dense `.on-dark` state over forest bands.
- **Do** put a positioned wrapper around any MapLibre container.
- **Do** honor `prefers-reduced-motion`: hero blur-in, reveals, the hero zoom and the route runner all go static.
- **Do** show honest pending states (route in preparation, QR coming soon) over invented content.

### Don't:
- **Don't** italicize Oswald or set it in sentence case.
- **Don't** introduce colors outside the pinned palette, or use neutral black/grey shadows on cream.
- **Don't** put light liquid glass on forest bands.
- **Don't** write new kicker lines; only the client's copy gets the laurel kicker treatment.
- **Don't** use square or lightly rounded corners on buttons; buttons are pills.
- **Don't** fabricate testimonials, results, sponsor logos or gallery photos.
