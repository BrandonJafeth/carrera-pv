# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 5 (static output) + Tailwind CSS v4 (`@tailwindcss/vite`, tokens in `@theme`) + MapLibre GL JS loaded lazily. No React islands; all interactivity is vanilla `<script>` re-run on `astro:page-load` (ClientRouter / View Transitions kept). Deploy: Cloudflare Pages, default subdomain `https://carrera-pueblo-viejo.pages.dev`. Built on top of a former portfolio template (all portfolio content removed).

## Users

Runners and walkers of every level from Nicoya, Guanacaste and surroundings; families and groups of friends. They arrive mostly on phones (Instagram, WhatsApp shares), want to know date, price, route and how to pay, then register.

## Product Purpose

Event site for the Carrera y Caminata Pueblo Viejo: a 7 km recreational run and walk in Pueblo Viejo de Nicoya, Sunday 27 December 2026, 7:00 a.m. Success = people register (SINPE Móvil payment + Google Form) and show up knowing the route.

## Positioning

A local, community-run Guanacaste event: rural roads of Pueblo Viejo, run or walk at your own pace, full package (number, marked route, hydration, assistance, photography, medal, free breakfast) at ₡10 000 / ₡15 000 with shirt.

## Operating Context

- Registration: pay by SINPE Móvil to 8510-4928 (Diana Acosta), then fill the Google Form (requires a Google sign-in, so it must open in a new tab, never embedded).
- Info contacts: Ronald Acosta 8813-2105, Víctor Juárez 6011-0220 (calls and WhatsApp).
- Instagram @carrera_atleticapv26; route reel https://www.instagram.com/reel/Dgr_BVgRuh6/.
- Functional reference: https://recreativa-barra-honda.vercel.app/ (structure and patterns only, not brand).

## Capabilities and Constraints

- Editable data without CMS: `src/data/site.ts`, `gallery.ts`, `sponsors.ts`, `route/pois.ts`, `route/*.gpx`.
- Route map ships disabled (`route.ready = false`) until the real GPX exists; no fake route in production.
- Undecided / pending (TODO): real GPX, exact start point, assistance/breakfast stops, SINPE QR, previous-edition gallery photos, sponsor logos and names, rules validation, extra FAQ, organizer committee name, event end time.
- Out of scope: registration lookup (needs backend), race results.

## Brand Commitments

- Name: "Carrera y Caminata Pueblo Viejo". Logo: circular badge (Cloudinary). Spanish (es-CR), tuteo, sporty, rural, close and professional, Guanacaste identity.
- Palette and type pinned by the client brief: cream #F8F5E7, forest #173D29, earth gold #A68139, petrol blue #08627E, olive #59683C; Oswald (uppercase, never italic) + Montserrat.
- Copy in the client brief is final and used verbatim.

## Evidence on Hand

- Logo: Cloudinary `Logo_Carrera_y_Caminata_Pueblo_Viejo_mmnigp.png`.
- Hero photo of the previous edition (group under the inflatable arch, © Obregon Photo): Cloudinary `605971888_..._kjjqsh.jpg`.
- No testimonials, results, sponsor logos or gallery photos yet: never fabricate them.

## Product Principles

1. Date, price and how to pay are findable within seconds on a phone.
2. Every fact (date, prices, phones, form URL) comes from one data file.
3. Honest pending states over fake content (route, gallery, QR).
4. Fast on rural mobile connections: heavy things (map, Instagram embed) load only on intent or visibility.

## Accessibility & Inclusion

WCAG AA contrast (small gold text uses #8A6A2B on cream), visible focus (petrol blue outline), keyboard-operable map profile and lightbox, reduced-motion respected.
