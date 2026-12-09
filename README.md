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
