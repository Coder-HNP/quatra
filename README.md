```md
# Quatra Innovations — Website (local mock)

## Requirements
- Node >= 18
- npm

## Setup
1. Copy files into a directory `quatra-website`.
2. Add placeholder assets in `public/videos/hero.mp4` and `public/images/`.
3. Install dependencies:

```bash
npm install
```

4. Run development server:

```bash
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm run start
```

## Notes & Next steps
- Replace `data/*.json` with real CMS integration (Contentful/Sanity). Use `getStaticProps` and API keys in `.env.local`.
- Integrate a real CRM inside `pages/api/contact.ts` (HubSpot or Salesforce).
- Add analytics and chatbot scripts into `pages/_document.tsx` or `components/Layout.tsx`.
- For deployment, push to GitHub and connect to Vercel — ensure `NEXT_PUBLIC_SITE_URL` environment variable is set.
```

---

If you'd like, I can:
- Replace the mock data with Contentful/Sanity integration and show exact code to fetch content from the CMS (requires your API keys).
- Add hubspot/salesforce sample integration in `/api/contact` (will need credentials).
- Create a Vercel deployment configuration and a ready-to-deploy ZIP.

---