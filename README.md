# Portfolio site

Personal portfolio for Ruben Parra Montenegro, built as a static site for GitHub Pages. Plain HTML, CSS, and a little JavaScript, with no build step.

## Structure

```
index.html                 All page content
assets/css/style.css       Styles, light and dark themes
assets/js/main.js          Theme toggle, mobile menu, nav highlighting
assets/fonts/              IBM Plex Sans and Mono (SIL Open Font License 1.1)
assets/img/favicon.svg     Favicon
assets/img/personal/       Photos for the Personal section (WebP, metadata removed)
assets/resume/             Résumé PDF linked from the page
images/                    Original photos, kept out of git (see .gitignore)
.nojekyll                  Tells GitHub Pages to serve the files as they are
```

## Preview locally

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Publish on GitHub Pages

1. Create a public repository on GitHub. Name it `Ruben-Parra-Montenegro.github.io` to serve the site at `https://ruben-parra-montenegro.github.io/`. Any other name serves it at `https://ruben-parra-montenegro.github.io/<repo-name>/`. All paths in the site are relative, so both work.
2. Push this folder:

   ```
   git init -b main
   git add .
   git commit -m "Add portfolio site"
   git remote add origin https://github.com/Ruben-Parra-Montenegro/<repo-name>.git
   git push -u origin main
   ```

3. In the repository, open Settings > Pages, choose "Deploy from a branch", and select `main` and `/ (root)`.

## Updating

- After changing `style.css` or `main.js`, raise the `?v=` number on their two links in [index.html](./index.html). GitHub Pages lets browsers reuse those files for 10 minutes, and without a new number a visitor can get the new page with the old stylesheet.
- Content lives in [index.html](./index.html). Each section is marked by its `id` (`work`, `experience`, `research`, `projects`, `skills`, `personal`, `contact`).
- Photos in the Personal section are 3:4 WebP files at 480 and 800 pixels wide, exported from the originals in `images/` with EXIF and GPS data removed. Export new photos the same way before adding them, since phone photos carry location data.
- The résumé PDF was compiled from `LaTeX_resume/12-3-2026/12-3-2026.tex` with the phone number removed from the heading, because this copy is public. To refresh it, compile the newest `.tex` the same way and replace `assets/resume/Ruben-Parra-Montenegro-Resume.pdf`.
- Colors are CSS variables at the top of [style.css](./assets/css/style.css). The dark palette appears twice there, once for the toggle and once for the system preference.
