# Mridul Neupane’s portfolio

Open `index.html` in a browser to preview the site. For a shared theme
preference across pages, serve this folder with a local web server such as
VS Code Live Server.

| Page | File | Path on Cloudflare Pages |
| --- | --- | --- |
| Home | `index.html` | `/` |
| About Me | `about/index.html` | `/about/` |
| Projects | `projects/index.html` | `/projects/` |
| Research | `research/index.html` | `/research/` |
| Contacts | `contacts/index.html` | `/contacts/` |

Each HTML file contains its own navigation and page content. The links include
`index.html` so they also work directly from disk. When editing the navigation,
update all five files and keep `aria-current="page"` on the current page’s link.

The browser loads `styles/styles.css` and `app.js` on every page. The script
only handles the theme. Edit `styles/styles.scss` and `styles/_media.scss` for
layout changes, then regenerate the CSS and source map with Dart Sass.

```sh
sass styles/styles.scss styles/styles.css
```
