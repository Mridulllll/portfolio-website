# Mridul Neupane’s portfolio

Double-click `index.html` to preview the site with JavaScript enabled, or
use a local web server such as VS Code Live Server to preview the clean URLs.

| Page | File | URL path |
| --- | --- | --- |
| Home | `index.html` | `/` |
| About Me | `about/index.html` | `/about/` |
| Projects | `projects/index.html` | `/projects/` |
| Research | `research/index.html` | `/research/` |
| Contacts | `contacts/index.html` | `/contacts/` |

Each HTML file contains its own navigation and page content. When editing the
navigation, update all five files and keep `aria-current="page"` on the current
page’s link.

The browser loads `styles/styles.css` and `app.js` on every page. The script
handles the theme and adds `index.html` to directory links only when you open
files directly (`file://`). Web servers load `index.html` automatically.

Edit `styles/styles.scss` and `styles/_media.scss` for
layout changes, then regenerate the CSS and source map with Dart Sass.

```sh
sass styles/styles.scss styles/styles.css
```
