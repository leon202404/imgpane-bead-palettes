# ImgPane Bead Palettes & CIEDE2000 Color Matcher

A lightweight MIT reference and runnable zero-dependency **CIEDE2000 ($\Delta E_{2000}$) in CIELAB** starter for matching digital RGB colors to physical fuse bead palettes across **5 separate bead brands (614 standard opaque colors total)** — powering the free, 100% browser-local [ImgPane Perler Bead Pattern Maker](https://imgpane.com/?utm_source=github.com).

> **Online interactive tool (no upload, no signup, free multi-board A4 PDF):**
> - English: [ImgPane Perler Bead Pattern Maker](https://imgpane.com/?utm_source=github.com)
> - 日本語: [アイロンビーズ図案作成メーカー 無料（カワダ パーラービーズ対応）](https://imgpane.com/ja?utm_source=github.com) ([日本語 README](./README.ja.md))
> - 한국어: [펄러비즈 도안 만들기 무료](https://imgpane.com/ko?utm_source=github.com)
> - Deutsch: [Bügelperlen Vorlagen Generator (Hama Midi)](https://imgpane.com/de?utm_source=github.com)
> - Français: [Créer un Modèle Perles à Repasser & Perles Hama](https://imgpane.com/fr?utm_source=github.com)
> - Español: [Creador de Plantillas Hama Beads Gratis](https://imgpane.com/es?utm_source=github.com)
> - Português (BR): [Gerador de Moldes Pixel Art e Miçangas](https://imgpane.com/pt-BR?utm_source=github.com)
> - 繁體中文: [免費拼豆圖紙產生器（支援 Mard 2.6mm）](https://imgpane.com/zh-TW?utm_source=github.com)

## 5-Brand Standard Opaque Palette Reference (614 Colors)

| Brand | Bead Size | Colors | Standard Pegboard | Primary Region | Notes |
| :--- | :---: | :---: | :--- | :--- | :--- |
| **Perler** | 5 mm | 102 | 29 × 29 large square (841 beads) | US, Canada | Kept separate from Japan's Kawada list |
| **Hama Midi** | 5 mm | 65 | 29 × 29 large square (841 beads) | Europe (DE/FR/ES) | Official Midi opaque shades |
| **Artkal S** | 5 mm | 155 | Fits standard 5 mm pegboards | Global online | Broad opaque spectrum for portraits |
| **Mard** | 2.6 mm mini | 221 | Mini pegboards | East Asia / TW / HK | Codes such as `A1`, `B3`, `H7` |
| **Kawada パーラービーズ** | 5 mm | 71 | Kawada square plates | Japan | Separate Japanese names & codes |

*Only standard opaque colors are listed; glitter, neon, pearl, glow-in-the-dark, and transparent beads are excluded because RGB screens cannot reproduce their ironed appearance.*

## Why CIEDE2000 Beats Plain RGB Distance

Simple Euclidean distance in RGB space ($\sqrt{\Delta R^2 + \Delta G^2 + \Delta B^2}$) overweights green/blue noise and often picks muddy grays for skin tones or warm reds. Converting sRGB → CIE XYZ (D65) → CIELAB and computing **CIEDE2000 ($\Delta E_{2000}$)** aligns nearest-bead selection with human color perception.

### Quick Run (Node.js 18+, zero dependencies)

```bash
node ciede2000-match.mjs "#e85d4a"
```

## Pegboard & A4 Printing Math

- **Standard large square pegboard**: `29 × 29 = 841` beads
- **Boards required**: `Math.ceil(width / 29) * Math.ceil(height / 29)`
- **Approximate physical width**: `width × 0.5 cm` (5 mm beads) or `width × 0.26 cm` (2.6 mm mini beads)
- **A4 PDF printing**: always print at **100% / Actual Size** with **Fit to Page disabled** so every tiled pegboard page shares the same scale.

## Privacy Note

The web tool at [imgpane.com](https://imgpane.com/?utm_source=github.com) runs 100% locally in your browser (HTML5 Canvas + JavaScript) — including resizing, CIEDE2000 matching, Floyd–Steinberg dithering, background removal, and A4 PDF generation. Zero images are uploaded to any server.

## License

MIT — see [LICENSE](./LICENSE). Community bead color references derived from the open-source `beadcolors` dataset (MIT).
