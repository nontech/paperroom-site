# PaperRoom website

The marketing site for [getpaperroom.app](https://getpaperroom.app). Plain HTML, CSS and a little JavaScript, with no build step.

Run it locally with `python3 -m http.server` and open http://localhost:8000.

| File | What it holds |
|---|---|
| `index.html` | The whole page |
| `tokens.css` | Colors, type and radii for both themes: Lavender Mist (light), Midnight Violet (dark) |
| `styles.css` | Components and layout |
| `script.js` | Theme toggle, the redaction toggle in the hero, and the sign-up guard |
| `assets/` | Logo, favicon and app icons |
| `fonts/` | DM Sans, Inter and JetBrains Mono, self-hosted under the SIL Open Font License |

## Before launch

- **Email sign-up:** the form is a placeholder. Set its `action` to your email provider and delete the `data-placeholder` attribute.

## Changing the logo

Replace the inline SVG in the nav of `index.html`, then `assets/favicon.svg` and `assets/apple-touch-icon.png`.
