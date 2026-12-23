# Image assets

All images on the site live in this folder (`brand/`, `ingredients/`, `products/`).

## Replace an image

Drop a new `.webp` with the **same file name** into the same folder, or let the helper do the resizing and naming:

```bash
node scripts/prepare-images.mjs <folder-with-your-images>
```

Name each file after the image it replaces (for example `cloudburst-serum-main.png`). `--trim N` first removes N percent from every edge. Components show images with a cover crop, so a different aspect ratio will not break a layout, but important content can be cut off. If `npm run dev` keeps showing the old picture, delete `.next/dev/cache/images` and restart.

## Photographs

| File | Size (px) | Used in |
| --- | --- | --- |
| `brand/home-hero-desktop.webp` | 2400 × 1340 | Home hero (wide screens) |
| `brand/range-ledge.webp` | 2400 × 1340 | Shop banner, About page |
| `brand/home-hero-mobile.webp` | 1200 × 1136 | Home hero (phones and tablets) |
| `brand/daily-ritual.webp` | 2400 × 1400 | Home, Cloudburst spotlight |
| `brand/brand-texture-editorial.webp` | 1600 × 2000 | Home, "About us" box |
| `brand/about-editorial.webp` | 1600 × 1600 | About page |
| `brand/newsletter-banner.webp` | 1600 × 1600 | Contact page |
| `ingredients/ingredient-hydration.webp` | 1200 × 1500 | Home and Ingredients page |
| `ingredients/ingredient-barrier.webp` | 1200 × 1500 | Home and Ingredients page |
| `ingredients/ingredient-renewal.webp` | 1200 × 1500 | Home and Ingredients page |
| `products/routine-morning.webp` | 1536 × 1536 | Home routine section |
| `products/routine-evening.webp` | 1536 × 1536 | Home routine section |

Each product also has a `-main` (pack shot) and a `-texture` (swatch) image, both 4:5. The prefixes are `pure-balance-cleanser`, `cloudburst-serum`, `barrier-repair-moisturizer`, `clarity-renewal-serum`, `daily-veil-spf` and `overnight-recovery-mask`. The paths are built in `src/data/products.ts`.

## Logo and sharing

| File | Size (px) | Used in |
| --- | --- | --- |
| `brand/olympex-logo.svg` | vector | Header (dark logo) |
| `brand/olympex-logo-white.svg` | vector | Menu and footer (white logo) |
| `brand/olympex-mark.svg` | vector | The X on its own, behind page headings and the footer |
| `brand/olympex-logo.png` | 512 × 428 | Structured data (search engines) |
| `brand/social-share.jpg` | 1200 × 630 | Link previews (`src/app/layout.tsx`) |

The browser icons are `src/app/icon.png`, `src/app/apple-icon.png` and `src/app/favicon.ico`. They and the logo files are drawn from `Olymp_ex Skincare Geometric Logo.png` in the project root.

## The logo on the packs

The Olympex logo is printed on every pack in the six `-main` pack shots, `home-hero-desktop`, `home-hero-mobile`, `range-ledge`, `daily-ritual`, `about-editorial`, `routine-morning`, `routine-evening` and `social-share`. New photographs you add should already carry the logo.

The two home hero images are the six pack shots set together on a black floor. They fade to `#0b0c0f`, the same black as the section behind them, so a replacement should do the same.

## Before launch

The packaging in these photographs is artwork, not a photograph of manufactured stock. Check every printed name, ingredient line, size and time-of-use against the final packs, and replace the photographs once real packaging exists.
