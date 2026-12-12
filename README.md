# Mashael Almojally: Personal CV Website

A single-page CV website for **CSC 3302 Web Applications Development**, built with HTML, an external CSS file and an external JavaScript file. There are no frameworks and no build step.

- **Live website:** _added after publishing with GitHub Pages_
- **Repository:** _added after the repository is created_

## Project structure

```
index.html    page content and structure (the CV is one continuous page)
style.css     the formal light theme, mobile layout and print layout
script.js     the interactive features
images/       icon and certificate images
README.md     this file
```

## How the HTML is organized

The page is one continuous scrolling page. Each main CV part has its own `<section>`, and related content inside it is grouped with `<div>` elements that have meaningful class names:

```
div.page-layout
├── div.sidebar               monogram, name, title, LinkedIn, GitHub, Save CV as PDF
└── main.cv-sheet
    ├── section.cv-header     name, title, key facts
    ├── section.profile-section
    ├── section.education-section
    ├── section.skills-section
    ├── section.projects-section
    ├── section.contact-section
    └── div.cv-footer
```

Every CV section follows the same pattern:

```html
<section class="cv-section education-section" id="education">
    <div class="section-heading"> ... </div>
    <div class="section-content"> ... </div>
</section>
```

## Features

- **Sidebar.** It keeps the "MA" monogram, name, title, the LinkedIn and GitHub links, and the Save CV as PDF button in view while the CV scrolls. On phones it becomes a header block at the top of the page.
- **Certificate viewer.** Clicking a certificate opens it full size. It closes with ×, the Esc key or a click outside the image, and the arrow keys move between certificates.
- **Contact form.** The form takes a name, an email address, a subject and a message. JavaScript checks every field and shows a message next to any field that needs fixing. Send Message then opens the visitor's email app with a message addressed to Mashael, with the subject and text already filled in.
- **Save CV as PDF.** This button opens the browser's print dialog. A print stylesheet turns the page into a clean A4 CV, with the menu, form and buttons removed and the full web addresses written next to the links.
- **Responsive layout** for desktop, tablet and phone screens.
- **Accessibility.** The page has a skip link, visible keyboard focus, labelled form fields and a keyboard-friendly viewer, and it reduces motion for visitors who ask their system for that.

## Course techniques used

| Topic | Where it appears |
|---|---|
| HTML5 structure and headings | `index.html`: `section` and `div` groups with class names, `main`, `h1` to `h3` |
| Lists | profile links, skill tags, entry details |
| Tables | skills table with `caption`, `thead`, `tbody`, `th` and `td` |
| Images | certificates with `alt`, `width` and `height` |
| Hyperlinks | LinkedIn and GitHub links, the Back to top link, the email (`mailto:`) link |
| Forms | `input` (text, email, submit, reset), `select` and `option`, `textarea`, `label` |
| External style sheet | `<link rel="stylesheet" href="style.css">` |
| CSS selectors and inheritance | element, class, descendant and `:hover` selectors; the body font is inherited by every element |
| JavaScript | external `script.js`: functions, variables, `if` statements, loops, events, DOM updates and form validation |

## Run it on your computer

1. Download and unzip the project folder.
2. Double-click `index.html`. It opens in any web browser and needs no installation.

## Publish with GitHub Pages

1. Sign in to GitHub as **mashaelalmojally**.
2. Click **New repository**. Name it, for example, `cv`, set it to **Public**, and click **Create repository**.
3. On the new repository page, click **uploading an existing file**. Drag in `index.html`, `style.css`, `script.js`, `README.md` and the whole `images` folder, then click **Commit changes**.
4. Open **Settings → Pages**. Under **Branch**, choose `main` and `/ (root)`, then click **Save**.
5. Wait one or two minutes and refresh the page. GitHub shows the live address, for example `https://mashaelalmojally.github.io/cv/`.
6. Open the live address and check the links, the certificate viewer and the contact form.

The submission needs both the repository link (`https://github.com/mashaelalmojally/cv`) and the live website link.
