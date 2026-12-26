# iPhone 18 Pro Independent Guide

An independent product showcase and community guide for comparing phone features, accessibility needs, and repair and recycling options. This project is not an official Apple website. Product visuals are illustrative; verify product details using the linked official sources.

## Run locally

```sh
npm install
npm run dev
```

The site includes:

- `/` - product reveal
- `/discover` - product details and configuration preview
- `/guides` - buying, accessibility, repair, privacy, and recycling guidance

## Verify and deploy

```sh
npm run lint
npm run build
firebase deploy --only hosting
```

Firebase Hosting serves the production build from `dist`. The project uses a single-page-app rewrite so routes such as `/discover` and `/guides` work when opened directly.

## Sources and privacy

Official product and support references are linked from the guide. Their last-checked date is recorded in `src/productData.js`; recheck those pages before relying on product details because they can change.

The site does not require an account. Optional feedback is submitted directly to Google Forms and is not stored by this website. Do not include personal or sensitive information in feedback.
