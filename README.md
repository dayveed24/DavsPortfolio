# Student Portfolio & Academic Management Website

Built for COS 106 — Introduction to Web Technologies (Term Project).

A 5-page responsive site: Home, About Me, Projects, Academic Planner (interactive
task manager), and Contact (with validated form). Pure HTML, CSS, and vanilla
JavaScript — no build tools, no frameworks, so it runs anywhere a static file can
be served.

## File structure

```
portfolio/
├── index.html          Homepage
├── about.html           About Me page
├── projects.html        Projects page
├── planner.html          Academic Planner page
├── contact.html          Contact page
├── css/
│   └── style.css         All styling (design tokens at the top)
├── js/
│   ├── main.js           Shared: mobile nav toggle, footer year
│   ├── planner.js        Academic planner logic (add/complete/delete/filter)
│   └── contact.js        Contact form validation
├── images/                Put your photo + project screenshots here
└── README.md
```

## Before you submit: customize it

The site currently uses a placeholder student, "David Aliu-Otokiti ." Replace with your
own details:

1. **Your photo** — add a photo to `images/profile.jpg` (roughly 320×380px or
   larger, portrait orientation works best). Until you add one, a placeholder
   image displays automatically.
2. **Project screenshots** — add images to `images/` and update the `src`
   attributes in `projects.html` (e.g. `images/project-malaria.jpg`). Placeholder
   images show automatically if a file is missing, so the site never breaks.
3. **Text content** — search each `.html` file for your name, bio, education
   history, skills, and project descriptions, and replace with your own.
4. **Video/audio** — `about.html` includes a `<video>` element. Add a real file
   at `images/intro.mp4` (or swap it for an embedded YouTube `<iframe>`) and
   update the `<source>` tag.
5. **Contact details** — update the email, phone, and social links in
   `contact.html` and in every page's footer.
6. **Links** — the "Live demo" / "Source code" links on the Projects page use
   `#` placeholders. Point them at your real repositories or demo URLs.

## Running it locally

No build step needed. Either:

- Double-click `index.html` to open it directly in a browser, or
- Serve it locally (recommended, avoids some browser file:// restrictions):
  ```bash
  # Python 3
  python3 -m http.server 8000
  # then visit http://localhost:8000
  ```

## Hosting it (GitHub Pages)

1. Create a new GitHub repository and push this folder's contents to it:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: student portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. On GitHub: **Settings → Pages → Source**, choose the `main` branch and
   `/ (root)` folder, then save.
3. Your site will be live at `https://<your-username>.github.io/<your-repo>/`
   within a minute or two.
4. Submit both the live site link and the GitHub repository link.

## Feature checklist (maps to the assignment brief)

- [x] Homepage: name, photo, welcome message, nav menu, brief bio
- [x] About Me: education, career goals, technical skills, hobbies
- [x] Projects: 4 sample projects with descriptions, images, links
- [x] Academic Planner: add / complete / delete tasks in JavaScript,
      persisted with `localStorage`, plus filtering (All/Pending/Completed)
- [x] Contact form: name, email, phone, message — JavaScript validation for
      empty fields, email format, and digits-only phone number
- [x] Semantic HTML: `header`, `nav`, `main`, `section`, `article`, `footer`
- [x] Forms, tables, images, hyperlinks, lists, and a `<video>` multimedia block
- [x] External stylesheet, responsive layout (Flexbox + Grid), animated
      nav/hover states, consistent color system, mobile hamburger menu
- [x] JavaScript: event handling, DOM manipulation, arrays/functions,
      dynamic content updates, interactive task management
