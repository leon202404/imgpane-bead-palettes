#!/usr/bin/env node
/**
 * Zero-dependency sRGB -> CIELAB (D65) -> CIEDE2000 nearest fuse bead matcher.
 * Powers the 100% browser-local pattern engine at https://imgpane.com/?utm_source=github.com
 * MIT License
 */

const SAMPLE_PALETTE = [
  { brand: 'Perler', code: 'P01', name: 'White', hex: '#f1f2f0' },
  { brand: 'Perler', code: 'P18', name: 'Black', hex: '#232325' },
  { brand: 'Perler', code: 'P05', name: 'Red', hex: '#c82829' },
  { brand: 'Perler', code: 'P04', name: 'Orange', hex: '#ee6c26' },
  { brand: 'Perler', code: 'P03', name: 'Yellow', hex: '#f2c72b' },
  { brand: 'Perler', code: 'P10', name: 'Dark Green', hex: '#1e6b43' },
  { brand: 'Perler', code: 'P08', name: 'Dark Blue', hex: '#1d438a' },
  { brand: 'Kawada', code: '5005', name: 'あか', hex: '#c92a2a' },
  { brand: 'Kawada', code: '5091', name: 'アプリコット', hex: '#f29a6c' },
  { brand: 'Hama Midi', code: 'H05', name: 'Red', hex: '#bd262a' },
  { brand: 'Hama Midi', code: 'H04', name: 'Orange', hex: '#ea6524' },
  { brand: 'Artkal S', code: 'S05', name: 'Red', hex: '#cc292b' },
  { brand: 'Mard', code: 'F5', name: 'F5', hex: '#cf342d' },
]

function hexToRgb(hex) {
  const c = hex.replace('#', '')
  return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)]
}

function rgbToLab([r, g, b]) {
  const lin = [r, g, b].map((v) => {
    const s = v / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  })
  const x = (lin[0] * 0.4124564 + lin[1] * 0.3575761 + lin[2] * 0.1804375) / 0.95047
  const y = lin[0] * 0.2126729 + lin[1] * 0.7151522 + lin[2] * 0.072175
  const z = (lin[0] * 0.0193339 + lin[1] * 0.119192 + lin[2] * 0.9503041) / 1.08883
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116)
  const fx = f(x), fy = f(y), fz = f(z)
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)]
}

export function ciede2000([L1, a1, b1], [L2, a2, b2]) {
  const rad = Math.PI / 180
  const C1 = Math.hypot(a1, b1), C2 = Math.hypot(a2, b2)
  const Cbar = (C1 + C2) / 2
  const G = 0.5 * (1 - Math.sqrt(Cbar ** 7 / (Cbar ** 7 + 25 ** 7)))
  const a1p = (1 + G) * a1, a2p = (1 + G) * a2
  const C1p = Math.hypot(a1p, b1), C2p = Math.hypot(a2p, b2)
  const h1p = (Math.atan2(b1, a1p) / rad + 360) % 360
  const h2p = (Math.atan2(b2, a2p) / rad + 360) % 360
  const dLp = L2 - L1
  const dCp = C2p - C1p
  let dhp = 0
  if (C1p * C2p !== 0) {
    const diff = h2p - h1p
    dhp = Math.abs(diff) <= 180 ? diff : diff > 180 ? diff - 360 : diff + 360
  }
  const dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin((dhp * rad) / 2)
  const Lbarp = (L1 + L2) / 2
  const Cbarp = (C1p + C2p) / 2
  let hbarp = h1p + h2p
  if (C1p * C2p === 0) hbarp = h1p + h2p
  else if (Math.abs(h1p - h2p) <= 180) hbarp = (h1p + h2p) / 2
  else hbarp = (h1p + h2p + (h1p + h2p < 360 ? 360 : -360)) / 2
  const T =
    1 -
    0.17 * Math.cos((hbarp - 30) * rad) +
    0.24 * Math.cos(2 * hbarp * rad) +
    0.32 * Math.cos((3 * hbarp + 6) * rad) -
    0.2 * Math.cos((4 * hbarp - 63) * rad)
  const dTheta = 30 * Math.exp(-(((hbarp - 275) / 25) ** 2))
  const RC = 2 * Math.sqrt(Cbarp ** 7 / (Cbarp ** 7 + 25 ** 7))
  const SL = 1 + (0.015 * (Lbarp - 50) ** 2) / Math.sqrt(20 + (Lbarp - 50) ** 2)
  const SC = 1 + 0.045 * Cbarp
  const SH = 1 + 0.015 * Cbarp * T
  const RT = -Math.sin(2 * dTheta * rad) * RC
  return Math.sqrt((dLp / SL) ** 2 + (dCp / SC) ** 2 + (dHp / SH) ** 2 + RT * (dCp / SC) * (dHp / SH))
}

const inputHex = process.argv[2] || '#e85d4a'
const targetLab = rgbToLab(hexToRgb(inputHex))
const ranked = SAMPLE_PALETTE
  .map((item) => ({ ...item, deltaE: Number(ciede2000(targetLab, rgbToLab(hexToRgb(item.hex))).toFixed(2)) }))
  .sort((a, b) => a.deltaE - b.deltaE)
  .slice(0, 5)

console.log(`Closest fuse bead matches for ${inputHex} (CIEDE2000):`)
console.table(ranked)
