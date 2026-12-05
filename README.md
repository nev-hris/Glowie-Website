# Glowie World

**Glowie World — making healthy choices easier.** A coffee-capsule shop where every drink comes with a little something extra: collagen, L-Theanine, biotin and more, in soft cream and blush tones with a cozy café feel.

Built with **React 19 + TypeScript 5.9**, **Vite 7** and **Tailwind CSS 4**, deployed to GitHub Pages with GitHub Actions.

**Live site:** <https://nev-hris.github.io/Glowie-Website/>

![Glowie World home page](docs/screenshot-home.png)

## Features

- Product carousel with arrows on desktop, and swipe + dots on mobile
- Shop page with "Recommended for you" hot and iced picks, and a grid of every drink
- Live search that filters drinks by name or benefit
- Cart that slides in from the side, with quantities, remove buttons, a running total and a demo checkout
- Offers page with a featured collection and promo codes you can copy (`GLOWSTART`, `GLOWMONTHLY`, `SIXTHGLOW`)
- Learn page with short articles about the ingredients, and an account page where you can edit your details
- Six pages that work with the browser's Back and Forward buttons
- Responsive design, with compact cards and a hamburger menu on small screens
- Hover and press animations, pop-up messages, and protection against dragging or right-click saving images

## Running it locally

You need [Node.js](https://nodejs.org) (v20.19+ or v22.12+).

```bash
npm install
npm run dev                 # starts the website
```

Then open <http://localhost:5173/Glowie-Website/>.

To check it on your phone, run `npm run dev -- --host` and open the **Network** address it prints, with your phone on the same Wi-Fi.

## Useful commands

| Command                 | What it does                                                    |
| ----------------------- | --------------------------------------------------------------- |
| `npm run dev`           | Website for development (reloads when you save)                 |
| `npm run dev -- --host` | Same, but also reachable from your phone on the same Wi-Fi      |
| `npm run build`         | Checks the TypeScript and builds the finished site into `dist/` |
| `npm run preview`       | Shows the built site locally, exactly as it will look online    |

Every push to `main` builds the site and publishes it to GitHub Pages automatically (`.github/workflows/deploy.yml`).

## Project layout

```
src/data/        products.ts – every drink (name, price, photo, icon); edit drinks here
src/components/  reusable pieces (Header, ProductCard, ProductCarousel, CartDrawer…)
src/pages/       one file per page (Home, Shop, Offers, Learn, About, Profile)
src/hooks/       the logic (cart, current page, pop-up messages)
src/index.css    theme colours, fonts and the hero photo effect
public/assets/   capsule photos, icons, fonts and favicons
```

## Notes

Glowie World is a showcase, not a real store yet: checkout, login and promo codes are demos, and no orders or payments are processed.
