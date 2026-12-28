# sbjoachim — portfolio

A single-page portfolio in a neo-brutalist editorial style: cream dot-grid paper,
thick black borders on hard offset shadows, lime / pink / pale-blue accents.
Plain HTML, CSS and JavaScript — no build step, no framework.

```
myportfolio/
├── index.html              the whole page
├── assets/
│   ├── css/style.css       design tokens at the top, then sections in page order
│   ├── js/main.js          mobile nav, active-link highlighting, scroll reveal
│   └── img/avatar.jpg      portrait (pulled from the GitHub profile)
├── .nojekyll               serve files as-is, no Jekyll build
└── README.md
```

Sections, in order: hero → skills marquee → about → toolkit → selected work →
certifications → journey → contact.

## Still to fill in

These are the only placeholders left. Each is flagged with an `EDIT` comment in
`index.html`:

| What | Where | Currently |
|---|---|---|
| CV file | hero button | no `assets/cv.pdf` yet |

### Your CV

Drop your CV at `assets/cv.pdf` and the hero button links to it. Until that file
exists, the button quietly changes to "Ask me for my CV" and points at the
contact section instead.

## Changing the content

| What | Where |
|---|---|
| Wordmark (`sbjoachim.`) | header, and again in the footer |
| Name and tagline | hero `.hero__name`, `.lede`, `.lede-sub`, `.idea-note` |
| Photo | `assets/img/avatar.jpg` — referenced twice, hero and about |
| Skills marquee | both `.marquee__track` blocks (keep them identical, or the loop jumps) |
| About copy | `#about` `.body-text`, `.callout`, three `.principle` blocks |
| Practice areas | `#toolkit` cards |
| Projects | `#work` — one `<article class="project">` per repo; add `project--flip` to alternate sides |
| Certifications | `#certifications` — one `<article class="cert">` each |
| Roles and dates | `#journey` timeline and `.edu-card` |

## Colours and type

All of it lives in the `:root` block at the top of `assets/css/style.css`:

```css
--paper: #f3efe4;   /* page */
--ink:   #141414;   /* borders, text, shadows */
--volt:  #d9f24a;   /* lime accent */
--punch: #ff3d9a;   /* pink accent */
--sky:   #c6dcee;   /* blue accent */
```

Change those five and the whole page follows. Fonts are Archivo (display),
Outfit (body) and JetBrains Mono (labels), loaded from Google Fonts. The hero
name is condensed with `font-variation-settings: 'wdth' 72` so both lines fit —
lower that number if you lengthen the name.

## Running it

No server needed — open `index.html` in a browser. For a local server:

```
python -m http.server 8000
```

then visit <http://localhost:8000>.

## Publishing on GitHub Pages

Served from this repository at <https://sbjoachim.github.io/myportfolio/>.

Turn it on once: **Settings → Pages → Source: Deploy from a branch →
`main` / `/ (root)`**. After that, every push to `main` rebuilds the site in a
minute or two.

```
git add -A
git commit -m "Update portfolio"
git push
```

To serve it at <https://sbjoachim.github.io> instead, rename this repository to
`sbjoachim.github.io` — GitHub treats that name as a user site and publishes it
from the root with no Pages setting to change.

## Accessibility and motion

Skip link, visible focus rings, labelled landmarks and icon-only links.
Scroll animations and the marquee stop for anyone with *reduce motion* turned
on, and the page reads fine with JavaScript disabled.
