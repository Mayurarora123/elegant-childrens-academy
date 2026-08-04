# Elegant Children's Academy — React Website

A complete responsive school website built with React, TypeScript, Vite, React Router, Framer Motion, Lucide icons and plain CSS.

## Requirements

Install:

- Node.js LTS
- Visual Studio Code
- Git (optional for local use, recommended for GitHub/Vercel)

Check installation:

```bash
node --version
npm --version
git --version
```

## Run locally

Open this project folder in VS Code. Open **Terminal → New Terminal**, then run:

```bash
npm install
npm run dev
```

Vite will show a local address, usually:

```text
http://localhost:5173
```

Open that address in your browser.

To stop the site, press `Ctrl + C` in the terminal.

## Create a production build

```bash
npm run build
npm run preview
```

## Important customizations before publishing

Edit `src/data/school.ts` to replace:

- Phone and WhatsApp numbers
- Email
- Address
- School hours
- Google Maps URL
- Admission year

Replace placeholder photo sections with real school photographs. The site intentionally does not include random stock photos so you can use authentic school images.

## Admission form

The admission form currently runs in demo mode and shows a success message. Before publishing, connect it to Formspree, EmailJS, or another form endpoint. No database is required.

## Main pages

- Home
- About
- Academics
- Facilities
- Gallery
- Admissions
- Contact

## Deploy to Vercel

1. Push the project to a GitHub repository.
2. Sign in to Vercel.
3. Select **Add New → Project**.
4. Import the GitHub repository.
5. Vercel should detect Vite automatically.
6. Build command: `npm run build`
7. Output directory: `dist`
8. Select **Deploy**.

For React Router routes on Vercel, the included `vercel.json` rewrites requests to `index.html`.
