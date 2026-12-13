# SHELTRA — front-end prototype

A static, multi-page, responsive prototype for an animal healthcare & well-being
practice. No backend, no build step, no hosting required.

**Open it:** double-click `index.html` (or right-click → Open with → your browser).

---

## Pages

| File            | Page                                                        |
| --------------- | ----------------------------------------------------------- |
| `index.html`    | Home — hero, services preview, featured adoptables, about teaser, testimonials, CTA |
| `services.html` | Full service list + “how a visit works” process              |
| `adopt.html`    | Filterable catalogue + adoption process                     |
| `about.html`    | Story, values, team, testimonials                           |
| `contact.html`  | Address/hours/phone/email + validated enquiry form          |

Shared header and footer are repeated in each file (static site — no includes).

## Structure

```
sheltra/
├─ index.html
├─ services.html
├─ adopt.html
├─ about.html
├─ contact.html
├─ assets/
│  ├─ css/styles.css     # design tokens + every style rule
│  └─ js/main.js         # nav, reveals, counters, filters, form validation
└─ README.md
```

## What actually works

- Responsive from ~360px up to wide desktop.
- Sticky header; the current page is highlighted in the nav
  (`class="active"` + `aria-current="page"` in each file).
- Mobile hamburger menu (closes on link click / Escape / resize).
- Scroll-reveal animations and animated hero counters on the home page
  (respects `prefers-reduced-motion`).
- Adoptable catalogue filtering by species on `adopt.html`; the home page
  pulls the first three from the same dataset.
- Enquiry form on `contact.html` with real client-side validation — **it never
  sends anything** (the success message says so explicitly).
- Keyboard focus styles, skip link, ARIA states on nav/filters/status.

## Where to plug in the 3D templates

The home hero visual has a mount point:

```html
<div class="hero-art" id="hero-scene">
  <div class="scene-layer" id="scene-slot"></div>
  ...
</div>
```

Append your renderer's canvas to `#scene-slot`. The layer is styled in
`styles.css` (`.scene-layer`, currently `pointer-events: none` so it can't
block the page — remove that line if the scene needs mouse interaction).

The paw + floating cards sit above it (`z-index` 2–3), so a 3D scene can live
behind the composition without breaking it. To add more slots on other pages,
copy the `.hero-art` / `.scene-layer` pattern (e.g. inside `.page-hero`).

Sizing note: `.scene-layer canvas` is forced to fill its parent (`100% × 100%`).

## Replacing the sample content

- **Adoptable animals:** edit the `pets` array in `assets/js/main.js`. Each card
  takes `name, species, breed, age, sex, traits[], status, emoji, a, b`
  (`a`/`b` are the gradient colours). For real photos, swap the `.pet-art` inner
  markup for an `<img>` inside `petCard()`.
- **Brand colours / fonts:** `:root` at the top of `styles.css`.
- **Copy:** edit directly in each page.
- **Statistics:** the number lives in `data-count`; the visible text is the
  fallback shown before the counter animates.

## Adding another page

1. Copy any page (e.g. `services.html`) as the starting shell.
2. Change `<title>` / meta and the `<main>` content.
3. Move the `class="active"` + `aria-current="page"` to the right nav link.
4. Add the page to the footer `Explore` column.
5. Reuse `.page-hero` for the intro block and `.section` / `.band` for content.

## Notes / limitations

- Google Fonts (Fraunces + Inter) load from the network. Offline, the site falls
  back to Georgia / system-ui and still looks correct.
- Pet illustrations are OS emoji. If you need identical rendering on every
  machine (e.g. a Linux demo box), replace them with bundled SVGs or photos.
- `Privacy / Terms / Accessibility` footer links are placeholders (`#`).
- No analytics, no cookies, no network requests beyond the font stylesheet.
