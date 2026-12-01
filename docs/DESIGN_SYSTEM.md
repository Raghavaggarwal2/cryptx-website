# CryptX — Color & Design System Reference

Use these exact tokens to match the CryptX mobile app with the website.

---

## 1. Color Palette

### Dark Theme (Default — Obsidian)
| Role | Hex | Usage |
| --- | --- | --- |
| **Background (Deep)** | `#09090b` | Main app/page canvas |
| **Surface (Section)** | `#0c0c0f` | Alternate bands / drawers |
| **Card Surface** | `#111114` | Cards, panels, modals |
| **Raised / Active** | `#1a1a1e` / `#1c1c22` | Active nav pill, icon containers, inputs |
| **Hairline Border** | `rgba(255, 255, 255, 0.08)` | `1px` dividers & card borders (`#27272a` solid fallback) |
| **Primary Text** | `#f4f4f5` | Headings, vault titles, primary labels |
| **Secondary Text** | `#a1a1aa` | Body copy, descriptions |
| **Muted Text** | `#71717a` | Captions, mono metadata, step indices |

### Light Theme
| Role | Hex | Usage |
| --- | --- | --- |
| **Background** | `#fafafa` | Main app/page canvas |
| **Card Surface** | `#ffffff` | Cards, panels, modals |
| **Raised / Active** | `#eceff4` | Active nav pill, icon containers, inputs |
| **Hairline Border** | `rgba(17, 24, 39, 0.08)` | `1px` dividers & card borders (`#e2e6ee` solid fallback) |
| **Primary Text** | `#111827` | Headings, primary labels |
| **Secondary Text** | `#4b5565` | Body copy, descriptions |
| **Muted Text** | `#6b7487` | Captions, mono metadata, step indices |

### Brand Accent (Precision Cobalt)
| Role | Hex | Usage |
| --- | --- | --- |
| **Primary Accent** | `#2563eb` | Brand shield mark, primary light CTA, scrollbar hover |
| **Accent Hover (Light)** | `#1d4ed8` | Pressed/hover primary CTA |
| **Accent (Dark text/highlights)** | `#60a5fa` | Italic serif highlight, decrypted secret text, dark cursor/scrollbar |
| **Primary CTA on Dark** | `#f4f4f5` bg / `#09090b` text | High-contrast off-white button on dark surfaces |

### Semantic Status Colors
| Role | Dark | Light | Usage |
| --- | --- | --- | --- |
| **Success / Verified** | `#4cc38a` | `#16a34a` | Local-first status dot, verified checksum |
| **Warning / Caution** | `#f59e0b` | `#d97706` | Coming soon badges, security warnings |
| **Error / Destructive** | `#e5484d` | `#dc2626` | Invalid checksums, destructive actions |

---

## 2. Typography

- **UI Sans**: `Inter` (weights `400` regular, `500` medium, `600` semibold)
- **Monospace**: `JetBrains Mono` (used for SHA-256 checksums, `vault.db` fields, step indices `01`–`05`, and status badges with `tabular-nums`)
- **Display Serif Accent**: `Instrument Serif` (italic `400` used sparingly for key headline phrases)

---

## 3. Radii & Elevation

- **Small controls / badges / buttons**: `8px` (`rounded-lg`) to `10px` (`rounded-[10px]`)
- **Cards / panels**: `16px` (`rounded-2xl`)
- **Elevation**: On dark theme, use surface steps (`#09090b` → `#111114` → `#1a1a1e`) + `1px` hairlines (`rgba(255,255,255,0.08)`) instead of drop shadows. On light theme, use subtle neutral shadows (`0 1px 2px rgba(0,0,0,0.05)`).
