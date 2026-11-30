# geethsoft.com

The Geethsoft (Geeth LLC) website: plain HTML and CSS, served by GitHub Pages from `main`.
No build step and no frameworks.

| Page | File |
| --- | --- |
| Home | `index.html` |
| Products (geeth.world, SMS codes) | `products/index.html` |
| About, How we work, Training, Benefits | `about/`, `how-we-work/`, `training/`, `benefits/` |
| Services | `services/*/index.html` |
| Contact | `contact/index.html` |
| Terms of Service (with SMS Terms), Privacy Policy | `terms/index.html`, `privacy/index.html` |

Shared files: `assets/site.css` (all styles), `assets/site.js` (mobile menu), `assets/img/`.
Every page repeats the same header and footer, so a menu change means editing each page.
Links are relative (`../about/`) because the site is also served from
`https://geethsoft.github.io/geethsoft.com/`.

Preview locally: `python -m http.server 8000` in this folder, then open http://localhost:8000.
