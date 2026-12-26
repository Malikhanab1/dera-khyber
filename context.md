# Dera Khyber Restaurant — Project Context

Persistent reference capturing the architecture, verified client details, visual system, animations, deployments, optimizations, and commit history for **Dera Khyber Restaurant (Columbus, OH)**.

---

## 1. Quick Links & Deployment

| Item | Value |
| --- | --- |
| **Live Production URL** | https://restaurant-demo-kappa-wine.vercel.app |
| **Vercel Project** | `restaurant-demo` (`prj_u3LI3GpbvpmgF5moso0DmyVGJZZ4`) |
| **Vercel Team / Scope** | `hanabs-projects` (`team_1w4G9sVN8EKt7cygMQ8gmMGK`) |
| **Additional Aliases** | `restaurant-demo-hanabs-projects.vercel.app`, `restaurant-demo-git-main-hanabs-projects.vercel.app` |
| **GitHub Repo** | https://github.com/Malikhanab1/dera-khyber |
| **Vercel GitHub App** | Installation ID `82901302` (auto-deploys on push to `main`) |
| **Local Workspace** | `/home/hanab/Projects/dera-khyber` |
| **Latest Commit** | `d339920` (`main` == `origin/main`, 50 commits total) + local audit/fix pass |

---

## 2. Verified Business & Client Details

Gathered from the **Daily Jazba News** opening video, public Columbus listings, and all 4 official social channels provided by the client (**Amjad Baig Uncle**):

- **Name:** `Dera Khyber Restaurant` (Urdu: `درہ خیبر ریسٹورنٹ` — note: social handles spell `Restaurent`)
- **Address:** `425 Industrial Mile Rd, Columbus, OH 43228` (West Columbus, near Georgesville Rd & I-270)
- **Verified GPS Coordinates:** `39.94456° N, -83.11316° W`
- **Phone:** `(614) 275-2022` (`tel:+16142752022`)
- **Official Email:** `derakhyber410@gmail.com` *(from Facebook profile)*
- **Hours:** Daily `11:00 AM – 9:30 PM` *(holiday/delivery hours may vary; Facebook lists "Always open")*
- **Services:** `Dine In • Takeout • Catering` (also DoorDash, Uber Eats, Grubhub)
- **Official Taglines / Slogans:**
  - `"A taste of tradition, made royal."`
  - `"Authentic Pakistani & Indian Cuisine"` / `"Authentic Halal & Desi"`
  - `"Come hungry. Leave happy."`
- **Real Interior & Brand Identity:**
  - Social crest logo: **Dark maroon/burgundy & antique gold** with fort towers, flames, crossed fork & spoon, lotus motif, and illuminated marquee lettering.
  - Interior (from opening video): Emerald/forest-green tufted velvet booths & chairs with gold legs, dark wood-slat accent wall & counter with lit gold `DERA KHYBER` lettering, warm gold drum pendant lights, red brick accents.

### Official Social Media Channels & Featured Videos

| Platform | Handle / Profile | Featured Post / Video |
| --- | --- | --- |
| **Facebook** | [Dera Khyber Restaurent](https://www.facebook.com/profile.php?id=61597712739772) | [FB Reel](https://www.facebook.com/reel/29856499947320169/) |
| **Instagram Reels** | [`@derakhyber_restaurent`](https://www.instagram.com/derakhyber_restaurent/reels/) | [IG Reel](https://www.instagram.com/derakhyber_restaurent/reel/DhQoau0sxEX/) |
| **TikTok** | [`@derakhyber_restaurent`](https://www.tiktok.com/@derakhyber_restaurent) | [TikTok Video](https://www.tiktok.com/@derakhyber_restaurent/video/7722189486934953223) |
| **YouTube** | [`@DeraKhyberRestaurent`](https://www.youtube.com/channel/UCs4eRQwWqihJ-TwG5f0u7DQ) *(public URL; studio URL excluded)* | [YouTube Short](https://www.youtube.com/shorts/omEkIZBOpDk) |
| **Press Video** | Daily Jazba News | [Now Open to the Public! Columbus OH](https://www.facebook.com/jazba.com.pk/videos/now-open-to-the-public-dera-khyber-columbus-oh-usa/1495742195292842/) |

### Verified Delivery & Directions Links
- **Google Maps:** `https://maps.google.com/?q=425+Industrial+Mile+Rd,+Columbus,+OH+43228`
- **DoorDash:** `https://www.doordash.com/search/store/dera%20khyber%20columbus/`
- **Uber Eats:** `https://www.ubereats.com/search?q=khyber%20425%20industrial%20mile`
- **Grubhub:** `https://www.grubhub.com/search?queryText=khyber%20columbus%2043228`

---

## 3. Menu Data & Prices (`src/data/menuData.ts`)

Synced from the interior menu board visible in the official TikTok thumbnail plus verified Columbus delivery listings:

- **Appetizers:** `Samosa (2 pcs)`, `Pakora`, `Chana Chaat`, `Aloo Tikki (2 pcs)` *(prices shown as `Ask`; board left side showed `$4.99–$8.99` cropped)*
- **House Specialties:** `Beef Nihari ($17.99)`, `Lamb Nihari ($19.99)`, `Goat Paya ($11.99)`, `Mutton / Chicken Haleem ($14.99 – $19.99)`
- **Grill & BBQ:** `Chicken Tikka ($14.99)`, `Chicken Boti ($15.99)`, `Seekh Kebab ($15.99)`, `Mixed Grill ($19.99)` *(featured callout)*
- **Curries & Karahi:** `Chicken Karahi ($16.99)`, `Lamb Karahi ($18.99)`, `Chicken Qorma ($15.99)`, `Beef Nihari ($17.99)`, `Goat Korma / Aloo Keema ($16.99 – $17.99)`
- **Rice & Biryani:** `Mutton Biryani (Ask)`, `Chicken Biryani ($16.99)`, `Pulao Rice ($5.99)`
- **Fresh Tandoori Breads:** `Roti ($1.99)`, `Plain Naan ($1.79 – $2.49)`, `Butter Naan ($2.99)`, `Garlic Naan ($3.99)`
- **Sweets & Drinks:** `Gulab Jamun ($4.99)`, `Rasmalai ($5.99)`, `Mango Lassi ($3.99)`, `Spiced Chai & Soft Drinks (Ask)`
- **Catering Trays:** Half & full trays (`Chicken Karahi`, `Chicken / Goat Biryani`, `Mixed BBQ Skewer`, `Samosa & Pakora`) — quote via `(614) 275-2022`

---

## 4. Design System & Motion Language

Initially modeled closely on **`cotekoreansteakhouse.com`** (including a 52.8s 60fps reference screen recording analyzed frame-by-frame), then re-themed to match Dera Khyber's real burgundy/maroon, antique gold, and emerald velvet identity:

### Palette (`src/styles/tokens.css`)
- **Canvas:** Obsidian-maroon `#050203`, Charcoal `#0f0708`
- **Brand Primary:** Royal Burgundy `#4a0e16` / `#6e1420`, Ochre/Burgundy CTA `#7d1924` (hover `#962230`)
- **Metallic Accent:** Antique Gold `#c28a36`, Light `#d9a857`, Bright `#ecc474`
- **Interior Accent:** Emerald Velvet `#1e4d2e` (matching dining room booths), Teal `#174c5c`
- **Editorial Surfaces:** Warm Cream `#efe8db` / Parchment `#f1eadf`

### Typography
- **Display:** `Marcellus` (Optima-like flared humanist semi-serif)
- **Editorial Serif:** `Cormorant Garamond` & `Playfair Display`
- **Nav / Geometric Display:** `Tenor Sans`
- **Fluid Root Scaling:** `calc(...)` breakpoints matching the reference editorial rhythm

### Signature Framing & Animations
- **Global Architectural Frame:** Continuous `1px` antique-gold side rails (`34px` inset on desktop, hidden `<=991px`), edge-to-edge section dividers, geometric corner fretwork SVGs, notched double-line plaques with corner dots, and `KhyberEmblem` (8-point rosette + royal fort arch crown over maroon seal).
- **Opening Curtain (`OpeningCurtain.tsx`):** Once-per-session obsidian-to-burgundy double-curtain preloader with 4-corner fretwork, breathing gold center-seam aura, rotating rosette halo, English + Urdu title, synced golden progress hairline, hero image pre-warm, and parting door transition (`prefers-reduced-motion` aware).
- **Hero Choreography (`HeroSection.tsx`):** Opens dark with a drawing thin gold circle over the center grill → reveals illuminated overhead grill + bold luminous `DERA [✦] KHYBER` lockup (with bidi-isolated LTR `(614) 275-2022` beside RTL `درہ خیبر ریسٹورنٹ`) → dissolves gracefully after ~`4.3s` into unobstructed grill with bottom-left replay chip and filled glowing gold Pause/Play control. Includes GPU-light **60fps `<canvas>` ember sparks** (auto-paused via `IntersectionObserver`) + scroll-linked parallax depth.
- **Smooth Scrolling & Transitions:** `Lenis` inertia scrolling (`SmoothScroll.tsx`), razor-thin gold `ScrollProgressBar`, and subtle `PageTransition` fade-lift on route changes (without blocking `Suspense` via `AnimatePresence mode="wait"`).
- **Feast Parallax (`FeastParallaxSection.tsx`):** Sticky 2-line `"A feast for all / your senses"` headline while a full-bleed overhead feast photo, inset detail cards, and triple-emblem stamp rise behind it. *(Note: `body` and `.page-shell` use `overflow-x: clip` — **never** `overflow-x: hidden` — so `position: sticky` keeps working.)*
- **Footer Wordmark:** Massive luminous neon-gold outlined `DERA [✦] KHYBER` scaled fluidly with `clamp(2rem, 7.6vw, 7.2rem)` inside both gold rails, corner fretworks, notched bottom plaque, and diamond-bullet legal links below the rule.

---

## 5. Interactive Map (`src/components/LocationMap.tsx`)

Replaced the initial decorative SVG grid with a real, keyless, interactive **Leaflet** map pinned at **`[39.94456, -83.11316]`** (`425 Industrial Mile Rd, Columbus, OH 43228`):

- **`Gold Map` (Default):** Keyless **OpenStreetMap** tiles (`https://tile.openstreetmap.org/{z}/{x}/{y}.png`) color-graded via CSS filter (`invert(1) hue-rotate(192deg) sepia(0.72) saturate(1.38) brightness(0.84) contrast(1.16)`) into obsidian & antique gold. *(CartoDB Dark Matter was removed after live QA caught "API KEY REQUIRED" watermark tiles; Google Maps iframe was removed after rendering blank inside the preview pane.)*
- **`Satellite` Toggle:** Keyless **Esri World Imagery** aerial tiles showing the exact building, parking lot, and roads.
- **Features:** Custom pulsing glowing rosette pin, clickable dark-gold popup (address, phone, hours, `Get Directions ↗`), neighborhood radius circle, custom `+` / `−` / re-center buttons, floating address card.
- **Stacking Context Fix:** `.dk-map-shell` uses `isolation: isolate; z-index: 1;` so Leaflet panes (`400–800`) never bleed over the fixed navbar (`z-index: 100`) or `BOOK A TABLE` plaque.
- **Lazy Loading:** `LocationMap` is lazy-loaded via `React.lazy` in `VisitUsSection.tsx`, `ReservationsPage.tsx`, and `LocationDetailPage.tsx` so Leaflet JS/CSS only download when needed.

---

## 6. Architecture, Routes & File Map

### Routes (`src/App.tsx`, SPA rewrites via `vercel.json`)
- `/` — `HomePage` (Hero, Newsletter #1, About/Mantra, 4-card Flush Locations Grid, What's New Carousel, Experience Tabs, Newsletter #2, Careers/Columbus Split, Catering Split, Sticky Feast Parallax, `Follow the Fire` Social Hub, Reels/Press Grid, Visit Us Map Explorer)
- `/reservations`, `/reserve` — `ReservationsPage` (seating cards, guest stepper, date/time slots, occasion chips, notes, animated cream confirmation pass `REF: DK-XXXX`, printable receipt, map sidebar, policies accordion)
- `/about` — `AboutUsPage` (hero, brand split, stats strip, 4 pillars cards, vertical gold journey timeline, 4-photo gallery, rotating guest praise carousel)
- `/menu`, `/menus/:slug` — `MenusPage` (double-bordered parchment menu book, live dish search, sliding `layoutId` underline category tabs, accent switcher, DoorDash/Uber Eats/Grubhub/Call buttons, print button)
- `/our-locations` — `LocationsHubPage`
- `/locations/:slug` — `LocationDetailPage` (`columbus`, `bbq-tandoor`, `catering`, `takeout-delivery`)
- `/events` — `EventsPage`
- `/whatsnew` — `WhatsNewPage` (filterable directory)
- `/press` — `PressPage` (official YouTube Short, IG Reel, TikTok, FB Reel, Daily Jazba News, DoorDash, Uber Eats)
- `/ourteam` — `OurTeamPage` (filterable team cards)
- `/edukhyber` (alias `/educotetion`) — `EduKhyberPage` (Dish Guide)
- `/careers` — `CareersPage`
- `/privacypolicy` — `PrivacyPolicyPage`

### Key Directories & Files
```text
index.html                              # SEO meta, Open Graph, Restaurant JSON-LD, hero preload
vite.config.ts                          # manualChunks: react, motion, leaflet, icons
vercel.json                             # SPA catch-all rewrite to /index.html
README.md                               # Public repo documentation
context.md                              # This project context file
public/
  favicon.svg
  images/                               # 16 progressive JPEGs (~2.4 MB total, compressed -64%)
    careers-team.jpg, experience-drinks.jpg, experience-hospitality.jpg,
    experience-meat.jpg, feast-left.jpg, feast-martini.jpg, feast-tongs.jpg,
    hero-grill.jpg, press-1..4.jpg, private-dining.jpg,
    whatsnew-dining-room.jpg, whatsnew-magic-hour.jpg, whatsnew-neon-bar.jpg
src/
  main.tsx, App.tsx
  styles/tokens.css, global.css
  data/siteData.ts, menuData.ts
  components/
    Navbar.tsx, Footer.tsx, Ornaments.tsx, LocationMap.tsx,
    OpeningCurtain.tsx, SmoothScroll.tsx, PageTransition.tsx,
    NewsletterBar.tsx, CookieBanner.tsx, ReservationModal.tsx
    home/
      HeroSection.tsx, NewsletterSection.tsx, AboutMantraSection.tsx,
      LocationsGridSection.tsx, WhatsNewCarousel.tsx, ExperienceTabsSection.tsx,
      SplitFeatureSection.tsx, FeastParallaxSection.tsx, SocialHubSection.tsx,
      PressGridSection.tsx, VisitUsSection.tsx
  pages/
    HomePage.tsx, ReservationsPage.tsx, AboutUsPage.tsx, MenusPage.tsx,
    LocationsHubPage.tsx, LocationDetailPage.tsx, EventsPage.tsx,
    WhatsNewPage.tsx, PressPage.tsx, OurTeamPage.tsx, EduKhyberPage.tsx,
    CareersPage.tsx, PrivacyPolicyPage.tsx
```

---

## 7. Tech Stack & Performance Metrics

- **Stack:** React 18, TypeScript, Vite 6, React Router DOM v7, Framer Motion 11, Lenis, Leaflet, Lucide React
- **Image Optimization:** 7 AI-generated obsidian-and-brass culinary originals + 9 curated focal-crop/color-graded variants (ImageMagick), stripped & converted to progressive JPEGs (`6.6 MB` → **`2.4 MB`**, `-64%`).
- **Latest Production Build (`npm run build`, commit `18abb0a`):**
  - `dist/index.html`: `3.93 kB` (`1.54 kB` gzip)
  - `dist/assets/index-*.css`: `13.17 kB` (`3.45 kB` gzip)
  - `dist/assets/index-*.js`: `106.90 kB` (`26.80 kB` gzip) *(down from `589.79 kB` before vendor splitting + lazy Leaflet)*
  - `react-vendor`: `180.59 kB` (`59.44 kB` gzip)
  - `motion-vendor`: `148.95 kB` (`47.92 kB` gzip)
  - `leaflet-vendor` (lazy): `149.58 kB` (`43.27 kB` gzip) + `LocationMap-*.css` (`6.46 kB` gzip)
  - `icons-vendor`: `10.05 kB` (`2.43 kB` gzip)
  - Individual lazy route chunks: `1.23 kB` – `17.06 kB` (`0.65 kB` – `5.26 kB` gzip)
  - Zero TypeScript errors, zero Vite chunk-size warnings.

---

## 8. Potential Next Steps / Handoff Notes

- **Add Website URL to Social Bios:** None of the 4 official social bios list a website yet — add `https://restaurant-demo-kappa-wine.vercel.app` (or a custom domain) to Facebook, Instagram, TikTok, and YouTube.
- **Swap in Real Restaurant Photos:** Replace the 14 stock/generated images in `public/images/*.jpg` (`feast-left.jpg` and `press-2.jpg` were removed as unused) with real photography/stills from Dera Khyber's emerald dining room, exterior marquee, and actual dishes once the client supplies high-res files.
- **Confirm Remaining Menu Prices:** Confirm exact in-store pricing for the 6 items marked `Ask` (`Samosa`, `Pakora`, `Chana Chaat`, `Aloo Tikki`, `Mutton Biryani`, `Spiced Chai`).
- **Activate Live Backend Keys:** `src/lib/submissions.ts` is wired for **Formspree** or **Supabase** (see `.env.example`). Add your env vars in Vercel to switch reservations and newsletter signups from clearly labeled demo preview mode to live delivery/storage.
- **Gitignore & Untracked Files:** `*.tsbuildinfo` is now ignored in `.gitignore`. Decide whether `dera-khyber-restaurant/` (now synced with verified Columbus OH info) should stay untracked, be gitignored, or move outside the repo so raw media doesn't trigger Vercel deploys.
- **Visual QA Follow-up:** Do a quick visual screenshot pass on the live Vercel URL after pushing these fixes.

---

## 9. Recent Commit History (49 Commits on `main`)

- `18abb0a` `feat(press)`: link homepage cards directly to real Reels, Shorts, and TikTok videos
- `3b54bdf` `feat(home)`: add Follow the Fire official social channels showcase
- `503bead` `feat(theme)`: shift palette to royal burgundy, antique gold, and emerald crest
- `23c29d9` `feat(press)`: showcase official YouTube Short, IG Reel, TikTok, and FB Reel links
- `67343fd` `feat(social)`: wire all 4 official social handles, email, and brand taglines in layout
- `130b204` `feat(data)`: add official FB, IG, TikTok, YouTube URLs, `derakhyber410@gmail.com`, and menu board prices
- `3a86326` `perf(map)`: lazy-load Leaflet `LocationMap` across homepage, reservations, and details
- `79cd82c` `feat(hero)`: add 60fps floating ember spark canvas and scroll parallax depth
- `2decbd9` `feat(opening)`: add fretwork curtains, breathing ember seam, Urdu subtitle, and gold loader
- `64db2f1` `perf(build)`: split react, motion, leaflet, and icons vendor chunks
- `35c1f86` `feat(map)`: replace SVG grid with real OSM obsidian-gold map and Esri satellite toggle
- `930886f` `chore`: add `leaflet` and `@types/leaflet`
- `24b1a40` `feat(nav)`: wire `/reservations`, `/about`, and `/menu` across routes, header, and footer
- `f5fe9e1` `feat(menu)`: upgrade Menu page with live search, `layoutId` tabs, and delivery order links
- `b2d1fa9` `feat(pages)`: build dedicated About Us story, pillars, timeline, and praise page
- `8f0a55f` `feat(pages)`: build dedicated Reservations page with confirmation pass ticket
- `6168e26` `feat(motion)`: add Lenis smooth scroll, opening gold curtain, progress bar, and page transitions
- `ffdd6ce` `chore`: add `lenis`
- `f75374c`–`9f27722` — Animation fidelity pass matched to reference screen recording (intro ring/dissolve, flush fretwork grid, sticky feast parallax, `overflow-x: clip`, glowing neon-gold footer wordmark)
- `c5f8593`–`9af22f2` — Columbus, OH customization, image compression (`-64%`), SEO JSON-LD, route code splitting
- `5972153`–`e06c9a4` — Initial clone scaffold, design system, SVG ornaments, components, homepage sections, subpages, bespoke images, QA fixes, and README
