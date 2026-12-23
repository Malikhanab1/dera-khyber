# Dera Khyber — Charcoal Steakhouse

A luxury obsidian-and-antique-gold web experience for **Dera Khyber**, inspired by the architectural framing, fluid editorial typography, interactive carousels, double-bordered parchment menus, and live-fire storytelling of modern Michelin-caliber steakhouses.

## Features

- **Architectural Gold Framing**: Persistent edge-to-edge 1px antique-gold hairline rails, corner lattice fretwork SVGs, notched double-line plaques, and a custom animated 8-point Mughal-Khyber rosette emblem.
- **Full-Bleed Hero**: Overhead sizzling charcoal grill photography with slow Ken Burns motion, glowing ember flicker overlay, drifting smoke wisps, cream-filled gold-outlined wordmark lockup, and Pause/Play ambiance toggle.
- **Interactive Navigation & Temple Drawer**: Multi-level dropdowns with indented sub-concepts (`Tahkhana`), straddling `BOOK A TABLE` plaque, and a full-screen arched gold mobile drawer with sticky bottom reservation CTA.
- **Homepage Editorial Sections**:
  - Chamfered octagonal Newsletter subscription bars with custom location combobox
  - Brand Statement & Fretwork Mantra Equation Box (`🥩 + 🔥 + 🫖 = 😊`)
  - 6-Column Location Hover Tiles with smooth gradient border glows & vertical title shifts
  - Centered 3-Card Scaled **What's New?** Carousel with gold chevrons
  - **The Dera Khyber Experience** interactive tab stack with crossfading background photography
  - Careers & Private Dining 50/50 split sections
  - **A feast for all your senses** sticky-headline parallax collage
  - 7-Card Editorial **Press** grid with typographic publication logos
  - **Visit Us** split vector map explorer with accent-coded location pills & reservation sync
- **Complete Subpages**: `/our-locations`, `/locations/:slug`, `/menus/:slug` (double-bordered cream parchment menu book with vintage engravings & print/download), `/events`, `/whatsnew` (filterable directory), `/press`, `/ourteam` (regional filter), `/edukhyber`, `/careers`, and `/privacypolicy`.

## Tech Stack

- **React 18** + **TypeScript** + **Vite 6**
- **React Router DOM v7**
- **Framer Motion** (scroll parallax, SVG stroke animations, crossfades, drawers & modals)
- **Lucide React**
- Google Fonts: **Marcellus**, **Cormorant Garamond**, **Playfair Display**, **Tenor Sans**

## Development

```bash
npm install
npm run dev
npm run build
```

## Deployment

Includes `vercel.json` SPA rewrites for seamless deployment to Vercel.
