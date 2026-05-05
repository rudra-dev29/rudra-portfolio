# Rudra Bhaskar Portfolio

A professional frontend developer portfolio built with React, TypeScript, styled-components, and Firebase Hosting.

## Project Overview

This portfolio showcases:
- frontend and UI development experience with React and Angular
- modern responsive UI using styled-components and Material-style elements
- SEO improvements with react-helmet-async
- deployment to Firebase Hosting

## Installation

Install dependencies locally:

```bash
npm install
```

## Run the App

Start the development server:

```bash
npm start
```

Open your browser at:

- `http://localhost:3000`

If port `3000` is already in use, Create React App will ask to use the next available port.

## Build for Production

Create an optimized production build:

```bash
npm run build
```

This generates a `build/` folder ready for deployment.

## Deploy to Firebase Hosting

This project is configured to deploy to Firebase Hosting using the selected Firebase project:

- **Project ID:** `rudra-bhaskar-portfolio`

Deploy the production build with:

```bash
npm run build
firebase deploy --only hosting
```

If you haven’t logged in yet, first run:

```bash
firebase login
```

## Firebase Configuration

The active Firebase project is stored in `.firebaserc`:

```json
{
  "projects": {
    "default": "rudra-bhaskar-portfolio"
  }
}
```

## Useful Scripts

- `npm start` – Run the app in development mode
- `npm run build` – Build the app for production
- `npm test` – Run the test runner
- `npm run lint` – Run ESLint across the codebase
- `npm run lint:fix` – Fix lint issues automatically

## Notes

- The app uses `react-helmet-async` for runtime metadata management.
- `public/sitemap.xml` is included for search engine indexing.
- The default hosting URL is the Firebase deployment target for this project.

## Learn More

- [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started)
- [Firebase Hosting documentation](https://firebase.google.com/docs/hosting)
