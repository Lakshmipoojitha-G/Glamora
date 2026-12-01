# Glamora — full-stack fashion & makeup studio

Glamora keeps the existing character collection, makeup editor, mix-and-match outfits, hair, shoes, accessories, photoshoot studio, downloads and local wardrobe, and adds account authentication plus a cloud-synced wardrobe.

## Requirements

- Node.js 20.19+ (Node 22 LTS recommended)
- npm 10+

## 1. Install dependencies

Open a terminal in the `glamora` project directory:

```bash
npm install
```

## 2. Configure the API

Copy `server/.env.example` to `server/.env`. Set `JWT_SECRET` to a long random value (at least 32 characters). Example generation:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Paste the generated value into `server/.env`. The default API port is `4000`; the frontend origin is `http://localhost:5173`.

Optional: copy `.env.example` to `.env` if your API is hosted somewhere other than `http://localhost:4000/api`, then update `VITE_API_URL`.

## 3. Run the full application

Open one terminal:

```bash
npm run server
```

Open a second terminal in the same folder:

```bash
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`). Run the frontend and API in separate terminals as shown above.

## 4. Build and production preview

```bash
npm run build
npm run preview
```

The API is a separate Node process and must also be deployed/run in production. Set `CLIENT_ORIGIN`, `JWT_SECRET`, and `PORT` in the server environment. Persist the `server/data/` directory (it contains the JSON data store) and back it up. For a larger production deployment, move the JSON store to PostgreSQL or another managed database.

## Account flow

- The home page is a focused character landing page with featured character cards; selecting a character opens the dedicated Characters page with that character selected.
- Use the top navigation to visit Characters, Explore, Fashion Closet and Mystery Box as separate pages.
- The Explore page studio cards open the relevant editor section after authentication (Character Studio, Makeup Studio, Hair Salon, Fashion Closet, Fashion Designer, and Photoshoot Studio).
- The Mystery Box is playable without signing in and reveals a randomized fashion or accessory surprise with a reveal animation.
- The makeover editor retains its existing dress-up, makeup, hairstyle, saved-look and photoshoot interactions. The shoe and accessory shelves include additional choices.
- Account passwords are hashed with Node.js scrypt; API sessions use signed HMAC-SHA256 tokens with a seven-day expiry.
- Saved looks remain available in the browser and sync to the signed-in account when the API is online.

## API endpoints

- `GET /api/health` — health check
- `POST /api/auth/register` — create account
- `POST /api/auth/login` — sign in
- `GET /api/auth/me` — current account (Bearer token)
- `GET /api/looks` — list the current account's looks
- `PUT /api/looks/sync` — sync the account wardrobe
- `POST /api/looks` and `DELETE /api/looks/:id` — individual look operations

## Notes

- Do not commit `.env`, `server/.env`, or `server/data/db.json`.
- This app stores account data in a local JSON file for easy local setup; it is suitable as a development/demo backend, not a horizontally scaled production database.
- Browser-only saved looks created before sign-in are migrated to the account wardrobe when the account's cloud wardrobe is empty.

## Glamora experience updates

- Guest access is limited to the home page. Character, Explore, Fashion Closet and Mystery Box routes require a signed-in account; feature navigation is hidden for guests.
- Character favorites persist in this browser and can be filtered with the **Liked** control in the character collection.
- The character editor now occupies the full viewport and has a visible **Back** control.
- Photoshoot Studio includes a **Save this styled look to My Wardrobe** action as well as SVG snapshot download.
- Fashion Closet shelves open the character dressing room.
- Decorative floating bow/heart swing animations respect reduced-motion preferences.

### Password recovery
The sign-in dialog now includes a Forgot password screen. Actual reset emails are not sent yet: configure an email delivery provider and a server-side, expiring, single-use reset-token flow before enabling self-service recovery in production. Until then, the screen directs users to Glamora support rather than pretending a reset email was sent.

### Stylesheets
Feature styling is kept in feature-level CSS modules (`CharacterMakeover.module.css`, `SavedLooksGallery.module.css`, `CharacterShowcase.module.css`) and auth styling in `auth/auth.css`. Decorative global animation rules live in `styles/magic-animations.css`.


## Glamora experience updates

- Guest access is limited to the home page. Character, Explore, Fashion Closet and Mystery Box routes require a signed-in account; feature navigation is hidden for guests.
- Character favorites persist in this browser and can be filtered with the Liked control in the character collection.
- The character editor now occupies the full viewport and has a visible Back control.
- Photoshoot Studio includes a Save this styled look to My Wardrobe action as well as SVG snapshot download.
- Fashion Closet shelves open the character dressing room.
- Decorative floating bow/heart swing animations respect reduced-motion preferences.

### Password recovery
The sign-in dialog now includes a Forgot password screen. Actual reset emails are not sent yet: configure an email delivery provider and a server-side, expiring, single-use reset-token flow before enabling self-service recovery in production. Until then, the screen directs users to Glamora support rather than pretending a reset email was sent.

### Stylesheets
Feature styling is kept in feature-level CSS modules (CharacterMakeover.module.css, SavedLooksGallery.module.css, CharacterShowcase.module.css) and auth styling in auth/auth.css. Decorative global animation rules live in styles/magic-animations.css.


### Database and login troubleshooting

- The JSON database is created at `server/data/db.json` the first time the API starts; the ZIP does not contain a pre-created database or demo accounts.
- Register a new account once the API is running. The account remains after sign-out as long as `server/data/db.json` is kept.
- If you extract the ZIP into a new folder or move computers, copy the old `server/data/db.json` into the new `server/data/` folder to retain accounts and saved looks. Do not delete this file.
- Keep the same `JWT_SECRET` in `server/.env` across restarts. Changing it invalidates existing login tokens (users can sign in again with their existing passwords).
- Start the backend in one terminal using `npm run server`; start the frontend in another using `npm run dev`.
- If login says the API cannot be reached, confirm `http://localhost:4000/api/health` returns a JSON status and that `VITE_API_URL` points to the matching API.

### Stylesheet organization

The former monolithic `src/App.css` has been split into `src/styles/base.css`, `navigation.css`, `home-and-landing.css`, `app-pages.css`, `interactive-butterfly.css`, and `responsive.css`. Existing feature CSS modules remain alongside their corresponding React components, and authentication styling remains in `src/auth/auth.css`.
