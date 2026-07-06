# Seva Satkar — Website Template

A complete multi-page spiritual / puja-booking website built with plain HTML, CSS, and JavaScript. No build tools or frameworks required — just open and go.

## Folder structure

```
sevasatkar/
├── index.html            Home page
├── pujas.html            Puja listing (with filters)
├── puja-detail.html      Single puja + booking page
├── chadawa.html          Chadawa / offerings listing
├── store.html            Product store listing
├── product-detail.html   Single product page
├── temples.html          Temples grid
├── blogs.html            Blog / articles listing
├── about.html            About us
├── contact.html          Contact info + form
├── login.html            Login / signup
└── assets/
    ├── css/style.css     All styling (one shared file)
    └── js/main.js        Header, footer, icons & interactivity
```

## How it works

- The **header, footer, WhatsApp button, mobile nav, and all SVG icons** live in `assets/js/main.js`. They are injected automatically into every page. Edit them in ONE place and every page updates.
- Each page sets `<body data-page="pujas">` — this highlights the correct menu item.
- All colours, fonts, and spacing are controlled by CSS variables at the top of `assets/css/style.css`.

## How to run

Open `index.html` in any browser. For best results (and to make the shared header/footer load reliably), serve the folder with a simple local server:

```bash
# Python
python -m http.server 8000
# then open http://localhost:8000
```

## Adding real images

Every image area currently shows a decorative SVG with a "DROP IMAGE HERE" hint. To use a real photo, replace the SVG inside `.card-img` (or `.detail-media`) like this:

```html
<!-- before -->
<div class="card-img"><svg viewBox="0 0 64 64"><use href="#diya"/></svg><span class="drop-hint">DROP PUJA IMAGE HERE</span></div>

<!-- after -->
<div class="card-img"><img src="assets/img/my-puja.jpg" alt="Puja"></div>
```

The CSS already styles `.card-img img` to fill the space correctly. Create an `assets/img/` folder for your photos.

## Customising

- **Brand colours** → edit the `:root` variables in `style.css` (`--saffron`, `--maroon`, `--gold`, etc.)
- **Company details / footer** → edit `buildFooter()` in `main.js`
- **Menu links** → edit the `links` array in `buildHeader()` in `main.js`
- **Fonts** → swap the Google Fonts `<link>` in each page's `<head>`

## Forms

The contact and login forms are front-end only (marked `data-demo`). Connect them to your backend / API to make them live.

---

Built as a static template. All artwork (om, diya, lotus, kalash, rudraksha, temple) is original SVG — free to use and modify.
