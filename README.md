MyPortfolio

Personal portfolio website showcasing projects, skills and contact information.

Overview
- Simple HTML/CSS/JavaScript portfolio site featuring an animated header, typewriter intro, services, portfolio and contact sections.
- Focused on Angular development and enterprise information management (OpenText) experience.

Tech stack
- HTML5, CSS3 (SCSS-ready), JavaScript
- TypeScript & Angular (projects showcased in Portfolio)
- Backend demos: Node.js / Django (examples in portfolio where applicable)

How to run locally
1. Open index.html in your browser (double-click or right-click -> Open with -> Browser).
2. For local web server (recommended for routing/static assets):
   - Using Python 3: python -m http.server 8000
   - Then open http://localhost:8000

Repository status
- This is the project root. The repo contains static site files (index.html, style.css, images/) and a small web.js for interactive behaviour.

Next steps to publish to GitHub
1. Create a repository named "MyPortfolio" on GitHub (https://github.com/new).
2. Add the remote and push (examples below):
   git remote add origin git@github.com:YOUR_USERNAME/MyPortfolio.git  # SSH
   git push -u origin main
   OR
   git remote add origin https://github.com/YOUR_USERNAME/MyPortfolio.git  # HTTPS
   git push -u origin main

Notes
- Add a .gitignore to exclude local build artifacts or secrets (.env, node_modules, .vscode) — one is included in this repo.
- If you want, configure GitHub Pages or a CI to automatically deploy when you push.

Contact
- For edits and updates, contact via the email listed in the Contact section of the site.
