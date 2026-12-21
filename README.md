# Ambattur Ceragem

Premium redesign of the five-page React and Vite site for Kancheepuram Cure & Relief Centre.

## Run locally on Windows

```powershell
npm.cmd install
npm.cmd run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Open http://127.0.0.1:5173/. Run `npm.cmd run build` to produce the deployable `dist` directory. The included Vercel rewrites support the About Us, Products, Your Visit and Contact URLs. On another static host, configure those routes to serve `index.html`.

## Review without installing packages

With Node.js installed, run `node scripts/preview-offline.mjs 4173` and open http://127.0.0.1:4173/. This renders the same site and interactions with fallback system fonts. Product photos from Ceragem India and the wellness gallery are bundled locally. External links such as Google Maps still require internet access.

## Update business materials

- Add approved photos to `public/images`. In `src/content.js`, set `photos.hero.src`, `photos.founder.src`, `photos.centre.src` and `photos.interior.src` to the corresponding `/images/...` paths. Use `business.centrePhotos` for additional `[imagePath, altText]` entries.
- Add genuine, approved testimonials as `{ name, text, image }` entries in `business.reviews`. The image is optional. When the list is empty, the homepage displays clearly labeled sample testimonials in all builds. Adding the first approved review replaces all samples.
- Once a WhatsApp business number is confirmed, set `business.whatsapp` to its international digits without punctuation. Add official social profiles as `{ label, href }` entries in `business.socialLinks`.
- Product imagery and comparison features are sourced from Ceragem India. The comparison links to the relevant manufacturer pages. A centre photo can replace illustrative wellness imagery. The map shows the Ambattur area and links to a business search.