# OnAir | Faith Okobia

First-round static portfolio for local review. React, TypeScript, Vite, Tailwind, Framer Motion and WaveSurfer.

## Local development
Use Node.js 22.
```sh
npm install
npm run dev
```
Open the URL printed by Vite (normally http://localhost:5173).
Run npm run lint, npm test and npm run build before submitting changes. npm run preview serves the production build. Generate and commit package-lock.json after the first successful install, then switch CI to npm ci.

## Content
Edit src/content.ts. The CV is the factual source; private contact details and the original CV are intentionally excluded. Add approved portraits, audio and a redacted CV under public/media and set their paths in content.ts. Audio cards are disabled until recordings are provided. Programme artwork is original typographic placeholder artwork, not official logos. Add approved YouTube video IDs to videos. No invented links or recordings.

## Deployment
Create a Cloudflare Pages Direct Upload project named faithokobia with production branch main. Confirm name availability. Add repository secrets CLOUDFLARE_API_TOKEN (Pages edit permission) and CLOUDFLARE_ACCOUNT_ID. Set repository variable ENABLE_PAGES_DEPLOY to true only after content approval. GitHub Actions validates builds and deploys main or same-repository PR previews; external fork PRs do not deploy. No Cloudflare Git integration. Expected URL https://faithokobia.pages.dev.

## Review checklist
Approve design, copy, portrait, recordings, programme list, contact details, social links and redacted CV. Verify mobile layout, keyboard navigation, audio playback and production build before enabling deployment.

## Pending supplied assets
Copy the supplied portrait to public/media/faith.webp and the approved CV to public/media/Okobia Faith Wenearizia.pdf, then set portrait and cv in src/content.ts to their corresponding /media/ URLs. Social links and phone are placeholders until confirmed. The supplied CV contains a street address and real phone number; review before public publication.
