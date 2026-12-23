# Dera Khyber Restaurant — Columbus, OH

Luxury obsidian, emerald-green, and antique-gold editorial web experience for **Dera Khyber Restaurant** in Columbus, Ohio — **now open to the public**.

- **Address:** `425 Industrial Mile Rd, Columbus, OH 43228`
- **Phone:** `(614) 275-2022`
- **Hours:** Daily `11:00 AM – 9:30 PM` *(holiday hours may vary)*
- **Featured Video:** [Daily Jazba News — Now Open to the Public! Dera Khyber Columbus OH USA](https://www.facebook.com/jazba.com.pk/videos/now-open-to-the-public-dera-khyber-columbus-oh-usa/1495742195292842/)

## Highlights & Features

- **Authentic Columbus Brand Palette**: Obsidian `#000000`, antique-gold `#b67f30` architectural frame & lattice fretwork, emerald-green accents matching the restaurant's tufted velvet booths, and cream `#efe8db` editorial plates.
- **Full Authentic Menu (`/menus/columbus`)**: Appetizers (Samosa, Pakora, Chana Chaat, Aloo Tikki), House Specialties (Beef & Lamb Nihari, Goat Paya, Haleem), BBQ & Tandoori (Seekh Kebabs, Chapli Kebabs, Chicken Tikka), Karahi & Curries (Chicken/Goat Kadai, Goat Korma, Aloo Keema), Biryani, Fresh Tandoori Naan, Desserts (Gulab Jamun, Rasmalai), Drinks (Mango Lassi), and Catering Trays.
- **Interactive Experience**: Animated rosette emblem & hero lockup with Urdu title (`درہ خیبر ریسٹورنٹ`), balanced 4-card dining tiles (`Columbus OH`, `BBQ & Tandoor`, `Catering`, `Delivery`), What's New carousel, crossfading Experience tabs, parallax feast collage, Press & Daily Jazba News cards, interactive West Columbus vector street map (`39°57' N · W 83°07'`), and table reservation modal.
- **Optimizations**:
  - Progressive JPEG image compression (`6.6 MB` → `2.4 MB`, **64% smaller**) with EXIF stripping
  - Route-level `React.lazy` + `Suspense` code splitting (`123 kB` gzipped initial bundle; subpages `0.6–2.7 kB` gzipped)
  - `<link rel="preload" fetchpriority="high">` on hero image & `decoding="async"` on below-fold media
  - Full Open Graph, Twitter card, and JSON-LD `Restaurant` structured data in `index.html`

## Development

```bash
npm install
npm run dev
npm run build
```

Includes `vercel.json` SPA rewrites for seamless Vercel deployment.
