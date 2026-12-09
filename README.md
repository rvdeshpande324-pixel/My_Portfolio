<<<<<<< HEAD
# Rudra Deshpande — Portfolio

A responsive, frontend-only portfolio built with React, Vite, JavaScript, plain CSS, React Router, and Lucide React.

## Run locally

Use Node.js 22.12.0 or later and npm.

```sh
npm install
npm run dev
```

Vite prints the local development URL. Create and preview the production build with `npm run build` and `npm run preview`.

## Deploy to Cloudflare Pages

1. Push this project to a GitHub repository.
2. In Cloudflare, create a Pages project and connect that GitHub repository.
3. Set the build command to `npm run build` and the build output directory to `dist`.
4. Deploy. The `public/_redirects` file configures React Router's SPA fallback.

The project pins Node.js in `.nvmrc` and `package.json`. Pages serves the bundled static site; no server functions or database are needed.

## Update portfolio content

Edit `src/content.js` to update the centralized profile, education, project, skill, and recognition content. Replace all `[REPLACE]` values before launch. Replace `public/resume.pdf` with the final public résumé when ready. The current résumé was copied from the provided source document.

Search `src/App.jsx` for page descriptions and `index.html` for the default social preview metadata. Set a canonical URL and social preview image after choosing a domain.
=======
# Personal Portfolio Website

A modern, responsive personal portfolio website built with **React.js and Vite**, designed to showcase my background, technical skills, projects, and experience as an Information Technology undergraduate and aspiring software developer.

The website serves as a central place to explore my work, learn about my technical interests, and connect with me professionally.

## 🚀 Live Demo

[Visit My Portfolio](YOUR_LIVE_WEBSITE_URL)

## ✨ Features

- **Home:** Introduction and professional overview.
- **About:** Academic background, interests, and personal profile.
- **Projects:** A showcase of projects, technologies used, and relevant links.
- **Skills:** Technical skills organized into categories.
- **Contact:** Links to connect with me professionally.
- Responsive design for desktop, tablet, and mobile devices.
- Downloadable resume.
- Smooth navigation with dedicated routes.
- Clean, minimal, and recruiter-friendly UI.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| CSS3 | Styling and responsive design |
| React Router | Client-side navigation |
| Lucide React | Icons |
| Git & GitHub | Version control |
| Cloudflare Pages | Deployment |

## 📂 Project Structure

```text
VIBE/
├── public/
│   ├── _redirects
│   └── resume.pdf
├── src/
│   ├── components/
│   │   ├── ProjectCard.jsx
│   │   └── SiteLayout.jsx
│   ├── App.jsx
│   ├── content.js
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 💻 Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js (22.12.0 or later)
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

2. Navigate to the project directory:

```bash
cd VIBE
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

## 📦 Production Build

To generate an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

The production-ready files are generated in the `dist` directory.

## 🌐 Deployment

The portfolio is configured for deployment using **Cloudflare Pages**.

- Build command: `npm run build`
- Build output directory: `dist`
- Production branch: `main`

## 📬 Connect With Me

- **GitHub:** [Your GitHub Profile](YOUR_GITHUB_URL)
- **LinkedIn:** [Your LinkedIn Profile](YOUR_LINKEDIN_URL)
- **Email:** YOUR_EMAIL

---

⭐ If you find this project interesting, feel free to explore the repository!

**Built with React, JavaScript, and a passion for creating on the web.**
>>>>>>> f77d5c0d593d23c55af52b546598e0d349ca939b
