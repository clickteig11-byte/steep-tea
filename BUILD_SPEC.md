# STEEP — Build Specification (`02-steep-tea`)

- **Niche:** Artisan Loose-Leaf Tea
- **Hero Headline (Live HTML on z-10):** `STEEP.`
- **Subline:** Five leaves. Infinite ritual.
- **Primary CTA:** `EXPLORE BLENDS →`
- **Transparent Top Nav (NO solid background):** Left: `STEEP // INFUSIONS` | Right: `TEAS, BREW GUIDE, CART`

## Assets in This Folder
- **reference**: `hero-ref.jpg`
- **foreground_png**: `fg-tea-boxes.png`
- **background**: `CSS warm sunlit plaster gradient (#EFECE4 to #DFD8C8) with subtle diagonal window-shadow overlay`

## Color Palette
- **bg**: `#EAE4D8`
- **text_primary**: `#132A1F`
- **accent_sage**: `#9EAD92`
- **accent_terracotta**: `#C68466`
- **accent_lavender**: `#B9ABC2`
- **accent_ochre**: `#D9A85B`
- **accent_cobalt**: `#345787`

## Typography
- **Display Font:** Playfair Display / Instrument Serif Bold, massive edge-to-edge editorial serif behind the boxes
- **UI Font:** Inter Medium, clean minimalist uppercase

## 3-Layer Z-Index Stack (Mandatory)
- z-0: Warm studio plaster backdrop with soft diagonal daylight shadow
- z-10: Massive deep-forest-green 'STEEP.' editorial serif text spanning 92vw
- z-20: Transparent PNG cutout (fg-tea-boxes.png) of the 5 upright matte boxes overlapping the lower third of the letters
- z-30: Transparent top nav (no solid bar) + bottom serif tagline 'Five leaves. Infinite ritual.'

## Scroll & Interactive Behavior
Scrolling lifts and scales the foreground tea row smoothly while fading in interactive blend cards (Sage & Spring, Clay & Spice, Wild Lavender, Ochre Sun, Cobalt Night) with clickable 3D flip-to-brew-guide cards (temp, steep time, grams, water ml).

## QA Checklist
- [ ] Top navbar is 100% transparent over the hero background (no solid header strip).
- [ ] Giant display text is live HTML/CSS on `z-10`, physically overlapped by the transparent PNG cutout on `z-20`.
- [ ] Exact headline spelling verified (`STEEP.`).
- [ ] Smooth 60fps scroll parallax + interactive cart/configurator below the fold.
- [ ] Responsive on desktop (1440px) and mobile (390px) with zero horizontal overflow.
