# Shaheed Mithaigar — Robotics & Embedded Systems Portfolio

Static, zero-dependency personal portfolio built from Shaheed Mithaigar's resume, hardware codebases, and GitHub repositories.

## Files

- `index.html` — Portfolio structure, Smart Agrobot interactive SVG architecture & pinout tabs, all 4 projects, skills, education, and contact links.
- `styles.css` — Responsive dark/light theme (`Lab Dark` default + `Datasheet Light` toggle) and print-ready styles.
- `script.js` — Theme persistence, project category filtering, technical tabs, project deep-dive modal, and copy-to-clipboard actions.

## Preview Locally

Open `index.html` directly in a browser, or serve locally with Python:

```powershell
cd C:\Users\Lenovo\.gemini\antigravity\scratch\shaheed-portfolio
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy Free on GitHub Pages

1. Create a public GitHub repository named `shaheed123786.github.io` (or `portfolio`).
2. Upload `index.html`, `styles.css`, and `script.js` to the `main` branch.
3. Under **Settings → Pages**, deploy from the `main` branch (`/ (root)`).
4. Your live site will be available at `https://shaheed123786.github.io`.
