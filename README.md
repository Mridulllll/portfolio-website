# Mridul Neupane’s portfolio

Double-click `index.html` to preview the site with JavaScript enabled, or
use a local web server such as VS Code Live Server to preview the clean URLs.

| Page | File | URL path |
| --- | --- | --- |
| Home | `index.html` | `/` |
| About Me | `about/index.html` | `/about/` |
| Experience | `experience/index.html` | `/experience/` |
| Research | `research/index.html` | `/research/` |
| Contacts | `contacts/index.html` | `/contacts/` |

Academic and personal projects live in `research/index.html`. Link to
`/research/#academic-projects` or `/research/#personal-projects` on the web.
On hosts that serve the root `404.html` for missing URLs, the fallback
forwards old Projects bookmarks to Research and preserves section IDs.
For local file previews, open `research/index.html` directly.

Each of the five pages contains its own navigation and page content. When editing the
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
