# Digital Gift Website
React + Vite + Supabase + Cloudinary.
## Setup
1. `npm install`
2. Create a Supabase project → SQL editor → run `supabase/schema.sql`.
3. Cloudinary → Settings → Upload → add an **unsigned** upload preset.
4. `cp .env.example .env` and fill the 4 variables (anon key only; never the service-role key).
5. `npm run dev` / `npm run build`.
6. Deploy to Vercel, add the same env vars (`vercel.json` handles SPA routing).
## Website appearance themes
Six selectable site looks: Dreamy Pink (default), Midnight Purple, Elegant Minimal, Ocean Breeze, Peach Blossom, Dark Romance.
- Pick one from the palette button in the nav or the "Make the site yours" section on the home page. It applies instantly and is saved in `localStorage` (`giftsite:appearance`). `index.html` applies it before first paint, so there is no flash on refresh.
- Colours are CSS variables (`--site-*`) defined once per theme in `src/styles/tokens.css`. To add a theme: add a `[data-site-theme="your-id"]` block there and an entry in `src/lib/siteThemes.js`.
- These are **separate from gift occasion themes** (`src/lib/themes.js`). Gifts are styled only by their saved occasion theme, so changing the site theme never alters a saved gift. The gift page hides the site nav/footer and does not read `--site-*` colours.

## Code layout
- `src/styles/` : `tokens.css` (scale + 6 themes), `base.css`, `components.css`, `pages.css`, `gift.css`; imported by `src/styles.css`.
- `src/components/` : `Nav`, `Footer`, `ThemeSwitcher`, `ThemePicker`, `SiteThemeProvider`, `GiftView`, `ScrollToTop`.
- `src/pages/` : `Home`, `Create`, `Gift`, `How`, `NotFound`.

## Security model
Table `gifts` has RLS on with no policies, so nobody can list it. Public access is through `get_gift(id)` (single gift). Creating returns an `edit_token` kept in the creator's browser (localStorage).
## Not yet implemented
Edit/draft UI (SQL `update_gift` exists), delete, rate limiting (add in Supabase Edge Function), image compression, upload progress bar, expiration UI, per-theme unique layouts (gift occasion themes currently differ by palette, font, effects, heading).
