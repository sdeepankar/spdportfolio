# SPD — Firmware engineering portfolio

Static, responsive portfolio for Swaim Prabha Dwivedi. Pure HTML, CSS, and JavaScript. No dependencies, build process, database or API keys.

## Run locally

Open `index.html` directly, or serve the directory with `python -m http.server 8000` and visit `http://localhost:8000`. Clipboard access may require a secure context (localhost or HTTPS).

## Deploy to GitHub Pages

1. Extract the ZIP.
2. Create a public GitHub repository (for example, `portfolio` or `<username>.github.io`).
3. Upload the **contents** of this directory to the repository root, including the `assets` folder and `.nojekyll`.
4. In the repository, open Settings → Pages. Under Build and deployment, select Deploy from a branch, then `main` and `/ (root)`. Save.
5. Visit `https://<username>.github.io/portfolio/` for a repository called `portfolio`, or `https://<username>.github.io/` for a user site.

## Customize

- `index.html`: all portfolio content and contact links.
- `styles.css`: theme tokens, layout, breakpoints and animations.
- `script.js`: scroll reveals, progress indicator, skill filters, menu, theme preference and email copy.
- `assets/resume.pdf`: original supplied résumé. **It contains a personal telephone number and email address. Review and remove or redact it before publishing if those details should not be public.** The HTML omits the telephone number.
- `assets/social.png`: social preview artwork (editable SVG also included). Set a complete `https://...` URL in the `og:image` metadata after deciding the GitHub Pages URL for better platform compatibility.
- `404.html`: custom missing-page screen. For a project Pages site, adjust its return link and stylesheet to the repository's absolute URL prefix if supporting arbitrary nested missing routes.
- `privacy.html` and `terms.html`: basic informational notices; review before deployment.

The design uses a dark theme by default, a self-contained schematic, and a system font fallback for Geist / Manrope without requiring third-party requests. The current employer, education and publications are based on the supplied résumé. No invented social accounts, projects or metrics.
