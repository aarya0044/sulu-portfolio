# Sulu portfolio
`npm install` then `npm run dev`.

- **Paintings:** edit `src/content/artworks.ts` (title, description, collection, featured, order, width/height). Replace a photo by overwriting its file in `public/artworks/` with the same name and updating width/height. Set `hero: true` on the work to show on the homepage.
- **Signature:** put the transparent PNG at `public/logo/sulu-signature.png` (or change `SIGNATURE_SRC` in `src/content/site.ts`). Until then a plain "Sulu" wordmark is shown. It is rendered white on black automatically.
- **Contact details, bio, exhibitions:** `src/content/site.ts` (currently placeholders).
- **Contact form:** copy `.env.example` to `.env.local` and fill in the Resend values.
- Titles and descriptions are working text, to be confirmed by the artist.
