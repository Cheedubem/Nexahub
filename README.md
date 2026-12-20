# NexaHub

NexaHub is a design and development studio. We shape the brand, design the interface and build the website, so one team carries your idea from first sketch to launch.

## Highlights

- **Single-page app with hash routing** (`#/work/slug`, `#/blog/slug`): works on any static host, even from `file://`.
- **Data-driven**: projects, services, FAQ, packages, testimonials and blog posts are plain JavaScript objects. No CMS needed.
- **Generated artwork**: every project and article gets an SVG illustration (`js/art.js`), used as a fallback while photos load or when they are missing.
- **Blog with visual blocks**: steps, do/don't, colour swatches, stats, tables, checklists, timelines and more, written as data.
- **Scales to any screen**: everything is `rem`-based and the root font size grows on large displays.
- **Accessible**: skip link, keyboard navigation, focus styles, semantic landmarks and a footer switch to turn motion off.
- **SEO basics**: per-route title and meta description, Open Graph tags, optional privacy-friendly analytics (Plausible).

| Work | Project page |
|---|---|
| ![Work](docs/work.jpg) | ![Project](docs/project.jpg) |
| **Services** | **Article** |
| ![Services](docs/services.jpg) | ![Article](docs/article.jpg) |

## Run it

No install needed. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

Optional: `python3 scripts/bundle.py` writes a single self-contained `nexahub-preview.html` (handy for sharing a preview).

## Project structure

```
index.html            Page shell, SEO tags, and the ordered list of CSS and JS files
css/                  Styles, loaded in numeric order (later files refine earlier ones)
  01-base.css           tokens, reset, typography, covers
  02-sections.css       hero, featured work, services, case study, contact, footer
  03-illustrations.css  artwork tiles and layout polish
  04-header-and-layout.css  menu, mobile sheet, side rail, process, orbit
  05-thumbnails-footer.css  thumbnails, tool board, footer, marquee
  06-work-contact.css   project write-ups, exploration, contact form, page heroes
  07-large-screens-blog.css large-screen scaling, FAQ, blog
  08-packages-articles.css  packages, testimonials, 404, article visuals, motion switch
  09-desktop-density.css    larger desktop type, tighter section spacing, bigger featured cards
  10-pricing.css            pricing page (packs, estimate card)
  11-work.css               Work page cards, filters and the "Keep exploring" rail
  12-article-layouts.css    extra blog article blocks and layouts
  13-preloader.css          loading screen
  14-home-refresh.css       desktop sizing, hero order, design+engineering section, project cover fit
js/
  data/               ALL CONTENT (edit these)
    content.js          site details, socials, services, process, toolkit, about
    projects.js         every project
    faq.js  packages.js  pricing.js  testimonials.js  settings.js
    posts/              one file per blog post
  art.js              SVG illustrations and generic thumbnails
  art-motifs.js       custom thumbnail scenes for individual projects (`art: "name"` in projects.js)
  core/               helpers, shared UI parts, router (+ per-page meta)
  pages/              home, services, work, contact, faq, blog, notfound
  layout/             header navigation and footer
  effects.js          reveal on scroll, hover preview, delegated events
  extras.js           back to top, motion switch, analytics loader
  main.js             entry point
img/projects/         project cover images (see its README)
scripts/bundle.py     optional single-file bundler
docs/                 screenshots used in this README
```

Scripts are **classic scripts** that share one global scope, so the order in `index.html` matters
(data, then art, then core, pages, layout, effects, main).

## Where do I edit...? (quick map)

Everything you see is built from the files below. Open the file, search (Ctrl/Cmd+F) for the words you see on the site, change them, save.

**Text and content**

| On the site | File |
|---|---|
| Hero headline, tagline, availability note, email, socials | `js/data/content.js` (`site`, `socials`) |
| Services and their detail panels | `js/data/content.js` (`services`, `capabilities`) |
| "How we work" steps | `js/data/content.js` (`process`) |
| Toolkit / tools we use | `js/data/content.js` (`stack`) |
| About text | `js/data/content.js` (`about`) |
| Project cards, case-study pages, links, in-progress badges | `js/data/projects.js` |
| Thumbnail drawings for projects | `js/art-motifs.js` (custom) and `js/art.js` (generic) |
| Pricing page: packs, prices, extras, discounts | `js/data/pricing.js` |
| Service packages (Services page) | `js/data/packages.js` |
| FAQ | `js/data/faq.js` |
| Testimonials | `js/data/testimonials.js` |
| Blog articles | `js/data/posts/<slug>.js` (+ a `<script>` line in `index.html`) |
| Analytics, contact form settings | `js/data/settings.js` |

**Layout and structure**

| On the site | File |
|---|---|
| Top menu links, page title, SEO tags, which files load | `index.html` |
| Menu behaviour (mobile sheet, active link) | `js/layout/nav.js` |
| Footer links and text | `js/layout/footer.js` |
| Home page sections (order, markup) | `js/pages/home.js` |
| Work page (filters, cards) and case-study page | `js/pages/work.js` |
| Pricing page and the estimate calculator | `js/pages/pricing.js` |
| Blog list and article layouts | `js/pages/blog.js` |
| Contact form | `js/pages/contact.js` |
| 404 page | `js/pages/notfound.js` |

**Look and feel**

| To change | File |
|---|---|
| Colours, fonts, spacing tokens | top of `css/01-base.css` |
| Hero, home sections, footer | `css/02-sections.css` |
| Menu and header | `css/04-header-and-layout.css` |
| Project/work pages | `css/06-work-contact.css`, `css/11-work.css` |
| Blog and article visuals | `css/07-large-screens-blog.css`, `css/08-packages-articles.css`, `css/12-article-layouts.css` |
| Pricing page | `css/10-pricing.css` |
| Desktop sizing and spacing (root font size lives here) | `css/09-desktop-density.css` |

Tip: CSS files load in numeric order and later files win, so if a style change does not show, search the later files for the same class name.

## Moving updates from a zip to your PC and GitHub

Full steps are in [`docs/UPDATING.md`](docs/UPDATING.md). Short version: replace everything in your local repo folder (except `.git`) with the zip's contents, then `git add -A`, `git commit`, `git push`. Vercel redeploys on its own.

## Common edits

| I want to... | Edit |
|---|---|
| Change the name, tagline, email, socials | `js/data/content.js` |
| Add or edit a project | `js/data/projects.js` |
| Add a project cover (branding projects only) | save `img/projects/<slug>.jpg` (1600x2000) **and** set `useCover: true` on the project |
| Add a live link to a project | `links: [{ label: "Visit live site", href: "https://..." }]` in `js/data/projects.js` (an empty `href` shows a greyed "coming soon" button) |
| Show a project on the home page | set `featured: true` |
| Mark a project as live (remove the badge) | set `status: "real"` and remove `inProgress` |
| Add a blog post | new file in `js/data/posts/`, then one `<script>` line in `index.html` |
| Change social media pack prices (Pricing page) | `js/data/pricing.js` |
| Add real testimonials | `js/data/testimonials.js` (delete `sample: true`) |
| Show prices on packages | add `price: "From $800"` in `js/data/packages.js` |
| Turn on analytics | set `domain` in `js/data/settings.js` |
| Change colours | CSS variables at the top of `css/01-base.css` |

### Project cover images

Websites and social-media projects show their illustration only. Cover images are used just for projects with `useCover: true` (the branding projects). Name the file after the project's slug and drop it in `img/projects/`. The full list of file names is in
[`img/projects/README.md`](img/projects/README.md). Recommended size: **1600 x 2000 px (4:5)**, JPG, under 300 KB,
with the key content in the centre band. Blog photos use `img` (Unsplash URL) plus `credit` in each post file.

### Blog post blocks

A post body is a list of blocks: `p`, `h`, `q`, `ul` for text, and the visual blocks below.

```js
{ "steps": [{ "t": "Title", "d": "Description" }] }
{ "vs": { "no": { "t": "Don't", "items": [] }, "yes": { "t": "Do", "items": [] } } }
{ "stats": [{ "n": "3", "l": "label" }] }
{ "tip": "A short callout" }
{ "checklist": { "title": "Title", "items": [] } }
{ "timeline": [{ "t": "Week 1", "d": "What happens" }] }
```

Also supported: `swatches`, `table`, `proportion`, `contrast`, `example`, and the newer layout blocks:

```js
{ "ranked":  [{ "t": "Title", "d": "Text" }] }                 // big numbered list
{ "qa":      [{ "q": "Question", "a": "Answer" }] }
{ "myths":   [{ "myth": "...", "truth": "..." }] }
{ "terms":   [{ "t": "Word", "d": "Meaning" }] }               // glossary
{ "rewrite": [{ "before": "", "after": "", "why": "" }] }
{ "fact":    { "n": "3s", "l": "Label", "d": "Detail" } }      // one huge number
{ "cards":   [{ "t": "Title", "d": "Text", "tag": "optional" }] }
{ "week":    [{ "day": "Mon", "t": "Tip", "d": "Text" }] }     // 7 items
{ "slides":  [{ "t": "Title", "d": "Text" }] }                 // sideways carousel
{ "metrics": [{ "t": "Name", "d": "Meaning", "do": "Action" }] }
{ "pull": "A large pull quote" }
```

Page layouts: add `"layout": "guide"` to a post for a sticky table of contents (built from its `h` blocks), `"layout": "story"` for a centred story with a drop cap and numbered chapters, `"layout": "editorial"` for two text columns on desktop, or `"layout": "poster"` for a huge headline, tall cover and larger text. Styles are in `css/12-article-layouts.css`. Copy any existing post in
`js/data/posts/` to see the exact shape.

## Contact form

The form posts to [FormSubmit](https://formsubmit.co) and falls back to a pre-filled `mailto:` link.
FormSubmit asks the owner to confirm the email address once, with the first submission.

## Before you launch

- [ ] Replace sample testimonials, FAQ answers and draft project write-ups with real copy
- [ ] Add cover images and live links to each project
- [ ] Add package prices (or leave "Quote after a short call")
- [ ] Set the analytics domain and test the contact form
- [ ] Add a share image (`og:image`) and favicon
- [ ] Optional: per-page static HTML for stronger SEO, since hash routes are not indexed individually

## Credits

- Blog photos from [Unsplash](https://unsplash.com), credited on each article.
- Fonts: Inter Tight, Instrument Serif and JetBrains Mono via Google Fonts.
