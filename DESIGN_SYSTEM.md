# Design System & Token Specifications: Interactive Desk Portfolio

## Design Language
**Skeuomorphic Digital Craft & Interactive Studio Workspace**.
Combines realistic tactile textures (warm wood/paper, brushed metal, vinyl record grooves, LED glow) with modern browser APIs (3D CSS Transforms, Web Audio, Drag & Drop).

---

## 1. Color Palette & Lighting Tokens
- `--desk-wood`: `#2C2621` / `#1E1A17`
- `--paper-texture`: `#FAF6F0`
- `--ink-dark`: `#1C1917`
- `--accent-orange`: `#F24E1E`
- `--accent-blue`: `#1ABCFE`
- `--accent-purple`: `#A259FF`
- `--accent-green`: `#0ACF83`
- `--primary-lime`: `#CCFF00`
- `--shadow-depth`: `0 12px 30px rgba(0,0,0,0.35)`

---

## 2. Typography Stack
- Display & Headlines: `Noto Sans`, sans-serif (Weights: 400, 600, 800)
- Terminal & CLI: `Space Mono` / `Fira Code`, monospace
- Sticky Notes & Hand-drawn: `Caveat` / `Permanent Marker`, cursive

---

## 3. Interactive Components
- **Vinyl Turntable**: 360deg CSS rotation, audio node oscillator, tonearm pivot.
- **Mac Folder Drawers**: Perspective 3D rotation (`rotateX(-22deg)`), floating icon translation.
- **LED Dot Matrix**: 18x10 CSS Grid with `--dot-color` custom property and pulse keyframes.
- **ZSH Terminal Window**: Command parser engine with instant feedback.
- **Physics Lanyard**: Pendulum swing animation keyframes.

