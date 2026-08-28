# Redesign: Obsidian & Amber Industrial (direction v1)

Rebuild the portfolio as a dark, bold, industrial single-page site matching the selected prototype — obsidian surfaces, amber accent, Archivo Black headlines, full-width bands separated by heavy rules. All existing resume content carries over unchanged.

## Design tokens (src/styles.css)

- Palette: background `#100D0A` (obsidian), alt surface `#1E1A15` (dark umber), text `#EDE6DA` (bone), single accent `#E8A33D` (amber). Converted to oklch tokens on `:root` (dark-only, no light variant).
- Typography: Archivo Black (display, uppercase, tight leading) + Hind (body). Replace Fraunces/Public Sans/IBM Plex Mono everywhere.
- Utilities: keep `marquee-track` keyframes; replace `grid-paper` with a subtle diagonal-stripe texture utility for project visual blocks; `rule-label` becomes a Hind-semibold uppercase tracking label (amber-tinted), no mono font.
- Selection color: amber bg / obsidian text.

## Fonts (src/routes/__root.tsx)

- Swap Google Fonts link to `Archivo+Black&family=Hind:wght@400;500;600`. Rest unchanged.

## Page structure (src/routes/index.tsx)

Same component skeleton, restyled to match the prototype composition:

1. **Header** — sticky, obsidian bg, thin warm rule bottom border; amber "Available" chip.
2. **Hero** — full-width band with thick (2px) amber bottom border; amber kicker label, giant stacked `THANGA / KUMARAN S` in Archivo Black uppercase, intro paragraph, meta (Coimbatore / IoT·ML·Data), amber-filled "Selected work" CTA + ghost email CTA.
3. **Marquee** — inverted: amber background, obsidian Archivo Black uppercase keywords scrolling.
4. **Profile** — band on `#1E1A15` with amber bottom rule; "The Core Philosophy" heading (amber second line), existing about copy, bordered visual tile with amber radial glow + "EST. 2023".
5. **Selected work** — obsidian band, "03" ghost numeral, three project rows separated by warm rules; each row: amber number, Archivo Black title (amber on hover), summary, bordered tag chips, striped aspect-video visual panel with amber border that solidifies on hover.
6. **Capabilities + Timeline** — combined band on `#1E1A15` with amber rules; 2-col grid: numbered capability cells (Programming, Tools, Domains, Working style) in a bordered grid with amber hairline gaps; timeline with amber left border and square markers, all four existing entries.
7. **Contact** — solid amber block, obsidian "Start a Project" headline, large underlined email link; below it, the four existing contact cards (email, phone, GitHub, LinkedIn) as a bordered grid on obsidian.
8. **Footer** — thin top rule, TK.S mark, GitHub/LinkedIn links, copyright line.

## Notes

- Mobile-first: all bands stack, headlines use clamp() sizing, project visuals drop below text.
- Content, links, and head/SEO metadata stay identical.
- Verify: build-errors.log clean, then Playwright screenshots (top/mid/bottom) to confirm dark theme and band separators render correctly.
