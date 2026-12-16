# OnAir | Faith Okobia

Use Node 24. Run `npm ci` followed by `npm run dev`. Open the address printed by Vite. Run `npm run lint`, `npm test`, `npm run build` and `npm run preview` for a production check.

## Portrait

Place faith.jpg in public/media (preferred) or public. Run `npm run portrait` to convert it immediately. Development startup and production build also run this step. Restart Vite after changing the JPG. Sharp applies EXIF orientation and saves public/media/faith.webp at quality 90, preserving the original. With no JPG the existing WebP is used. Only the WebP goes into the production site. Commit the WebP when replacing the image.

## Content

Edit src/content.ts. The CV is public/media/Okobia Faith Wenearizia.pdf. Replace the temporary phone and social homepages before launch. Each audio sample accepts a src such as /media/intro.mp3. Replace the digital previews and add YouTube IDs when available. Programme covers are typographic placeholders.

## Deployment

Use Cloudflare Pages Direct Upload with project faithokobia and production branch main. Set GitHub secrets CLOUDFLARE_API_TOKEN and CLOUDFLARE_ACCOUNT_ID. Enable the repository variable ENABLE_PAGES_DEPLOY only when ready to publish. The workflow builds main and pull requests. Deployment skips fork previews.
