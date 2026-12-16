# Font Consistency QA — 2026-12-15

Rule: existing business site fonts only; otherwise max 2 consistent fonts sitewide, no 3 fonts. Kore Pilates, Sonoran Landesign, Salinas excluded (already running, not duplicated). Freebuff: no projects, 2 chats, Sonoran agent working, daily hours 0:00.

## Fixed FAIL -> PASS
- PASS Gio's Coffee Fraunces+Inter (dropped Anton) https://gios-coffee.vercel.app/
- PASS Phoenix Tree Florax Archivo+Manrope (dropped Instrument Serif) https://nanadoum81.github.io/landscaping-sites/phoenix-tree-service-florax/
- PASS Chip Off the Old Block Georgia+system-ui (normalized 9-name stacks) https://nanadoum81.github.io/landscaping-sites/chip-off-the-old-block/
- PASS Gonzalez-Tapia Georgia+system-ui https://nanadoum81.github.io/landscaping-sites/gonzalez-tapia-landscaping/
- PASS CAJ Roofing Fraunces+Archivo (dropped IBM Plex Mono) https://github.com/Nanadoum81/blair-demo-sites/tree/main/caj-roofing
- PASS Lopez Irrigation Archivo Black+Manrope (dropped Fraunces, all 4 pages) https://github.com/Nanadoum81/blair-demo-sites/tree/main/lopez-irrigation
- PASS Otter Air Source Serif 4+Inter (dropped IBM Plex Mono) https://github.com/Nanadoum81/blair-demo-sites/tree/main/otter-air
- PASS Roof Ready Archivo+Tinos (dropped IBM Plex Mono) https://github.com/Nanadoum81/roof-ready-premium
- PASS Blair Digital Website Cabinet Grotesk+Satoshi (dropped JetBrains Mono) https://github.com/Nanadoum81/blair-digital-website
- PASS Blair-Digital-Studios-Website Cabinet Grotesk+Satoshi https://github.com/Nanadoum81/Blair-Digital-Studios-Website

## FAIL (publish only)
- FAIL blair-demo-sites live Vercel deployment paused (code PASS above): https://blair-demo-sites.vercel.app/otter-air/ — unpause/redeploy in Vercel.

## PASS landscaping-sites (GitHub Pages base https://nanadoum81.github.io/landscaping-sites/<folder>/)
active-family-wellness Cormorant Garamond+Inter; ashfer-group Fraunces+Inter; az-nativescapes Arial/Helvetica; az-outdoor-living-design Inter; bodysculpt-skin-studio Fraunces+Outfit; carefree-foothills-landscape Outfit+Inter; desert-foothills-plumbing Arial/Helvetica; desert-rose-estate-management Cinzel+Public Sans; eclips-day-spa Italiana+Lexend; gardenplus-llc Arial/Helvetica; legacy-green-landscaping Arial/Helvetica; phoenix-tree-service Fraunces+Manrope; revital-az Tenor Sans+Mulish; sams-barber-shop Arial/Helvetica; the-meat-market Arial/Helvetica; think-pure-skin Arial/Helvetica; tims-landscaping Archivo+Inter.

## PASS blair-demo-sites (code; live base paused above)
alba-salon Marcellus+Montserrat; amber-jewelry Fraunces+Manrope; angie-bell Cormorant Garamond+Jost; barbs-bakery Archivo+Archivo Black; beyounique-salon Cormorant Garamond+Jost; cactus-chiropractic Inter+Newsreader; country-lane Fraunces+Archivo; galan-roofing Barlow Condensed+Barlow; glo-medspa Cormorant Garamond+Inter; green-lawn-maintenance Fraunces+Public Sans; ibeauty-wellness Cormorant Garamond+Jost; juniper-ridge-landscaping Fraunces+Manrope; legacy-green Fraunces+Public Sans; mesa-hvac-pro Archivo Black+Inter; new-image-nails Fraunces+Manrope; oakwood-dental Fraunces+Manrope; primrose-pediatrics Fraunces+Manrope; red-agave-landscaping Fraunces+Inter; red-rock-roofing Fraunces+Public Sans; salinas-valley-landscaping EXCLUDED; sonoran-landesign EXCLUDED; sunset-dental Fraunces+Manrope; valley-veterinary Fraunces+Manrope; water-heaters-plus Archivo Black+Inter; root index Inter.

## PASS standalone repos
red-agave-landscaping Fraunces+Inter https://redagavelandscapingaz.com/ ; demo-lopez-irrigation Barlow Semi Condensed+Public Sans; demo-tims-landscaping Fraunces+Inter; demo-24th-street-cigar-lounge Cormorant Garamond+Inter; demo-ibeauty-wellness Cormorant Garamond+Jost; demo-glo-medspa Cormorant Garamond+Inter; demo-barbs-bakery Archivo+Archivo Black; demo-beyounique-salon Cormorant Garamond+Jost; cactus-chiropractic-demo Inter+Newsreader; demo-galan-roofing Barlow Condensed+Barlow; demo-alba-salon Marcellus+Montserrat; kincove/site Ross Design Fraunces+Inter; blair-digital-studios Inter+Geist; blair-portfolio-demos Affordable Air Space Grotesk+Inter; portfolio Schibsted Grotesk; emmanuel-nanadoum-portfolio Schibsted Grotesk; emmanuel-resumes Inter+Playfair Display; command-center system-ui.

Apps/internal excluded from website rule: blair-os, blair-os-v6, blair-revenue-engine, blair-lead-intelligence, vybe-app.
