# SOCAR QX App

An interactive mobile UI prototype for the SOCAR QX loyalty and fuel-quality platform, targeting SOCAR gas stations in Tbilisi, Georgia. The interface is in Georgian (ქართული).

![SOCAR QX](https://img.shields.io/badge/SOCAR-QX-C8F135?style=for-the-badge&labelColor=111111)
![Vanilla JS](https://img.shields.io/badge/Vanilla-JS-F7DF1E?style=for-the-badge&logo=javascript&labelColor=111111)
![Leaflet](https://img.shields.io/badge/Leaflet-1.9.4-199900?style=for-the-badge&logo=leaflet&labelColor=111111)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge&labelColor=111111)

---

## Overview

SOCAR QX is a gamified fuel-quality verification app concept. Users earn QX points by scanning QR codes at stations, rating fuel quality, and sharing with friends. The prototype simulates an iPhone 14 shell (390 × 844 px) rendered in-browser.

---

## Features

| Feature | Description |
|---|---|
| **Splash Screen** | Animated intro with a "Get Started" CTA |
| **Home** | QX score card with progress bar, quick actions, nearby station list |
| **Map View** | Interactive Leaflet map with custom SOCAR pin markers and station popups |
| **Station Detail** | Per-station info, star rating, QR scan, and fuel quality metrics |
| **QX Champion** | Leaderboard, level tiers (Verified → Elite), badge system |
| **QX Social** | Community feed, referral sharing, Instagram/Facebook integration |
| **Toast Notifications** | In-app feedback on point-earning actions |
| **QR Scan Overlay** | Simulated QR scanner that awards points on close |

---

## Tech Stack

- **HTML / CSS / Vanilla JS** — no build step, no framework
- **[Leaflet.js 1.9.4](https://leafletjs.com/)** — interactive map
- **[CARTO Dark Matter](https://carto.com/basemaps/)** tiles — dark map theme
- **[Figtree](https://fonts.google.com/specimen/Figtree)** — UI font (Google Fonts)
- Inline SVG sprite for all icons (zero icon-font dependency)

---

## File Structure

```
socar-qx/
├── index.html             # Main HTML — markup, SVG sprite, all views
├── src/
│   ├── css/
│   │   └── styles.css     # Full design system — tokens, components, views
│   └── js/
│       └── app.js         # App logic — navigation, map, events, toast
├── README.md
├── LICENSE
└── .gitignore
```

---

## Getting Started

No build tools or package manager required.

```bash
# Clone or download the repo, then just open the HTML file:
start index.html
```

Or serve it locally to avoid any browser mixed-content restrictions with the map tiles:

```bash
# Python 3
python -m http.server 8080
# then open http://localhost:8080/index.html
```

---

## Stations Dataset

Eight real SOCAR stations in Tbilisi are hardcoded in `app.js` (`STATIONS` array):

| ID | District | 24h |
|---|---|---|
| #012 | გლდანი (Gldani) | ✅ |
| #031 | საბურთალო (Saburtalo) | ✅ |
| #047 | ვაკე (Vake) | ✅ |
| #058 | ვარკეთილი (Varketili) | ❌ |
| #064 | ისანი (Isani) | ✅ |
| #079 | სამგორი (Samgori) | ❌ |
| #083 | ნაძალადევი (Nadzaladevi) | ✅ |
| #091 | დიდუბე (Didube) | ✅ |

---

## Design Tokens

Defined as CSS custom properties in `styles.css`:

| Token | Value | Usage |
|---|---|---|
| `--lime` | `#C8F135` | Primary accent, CTAs, active states |
| `--black` | `#111111` | App background |
| `--dark` | `#1A1A1A` | Screen background |
| `--card` | `#242424` | Card surfaces |
| `--card2` | `#2E2E2E` | Secondary cards |
| `--gray` | `#888888` | Secondary text |
| `--red` | `#FF4545` | Alerts |
| `--blue` | `#4A9EFF` | User location, info |
| `--orange` | `#FF9F45` | Warnings |

---

## QX Score Tiers

| Tier | Points Required |
|---|---|
| QX Starter | 0 |
| QX Verified | 100 |
| QX Elite | 300 |

Points are earned by scanning QR codes (+5 pts), rating stations (+10 pts), and social referrals.

---

## Browser Support

Any modern browser (Chrome, Edge, Firefox, Safari). The prototype is desktop-viewed but mobile-sized — best experienced at 100% zoom on a 1080p+ display.

---

## Contributing

This is a UI prototype / design concept. Contributions, feedback, and forks are welcome.

1. Fork the repo
2. Create a feature branch: `git checkout -b feature/my-change`
3. Commit your changes: `git commit -m 'Add my change'`
4. Push the branch: `git push origin feature/my-change`
5. Open a Pull Request

Please keep PRs focused — one change per PR makes review easier.

---

## License

Released under the [MIT License](LICENSE).
