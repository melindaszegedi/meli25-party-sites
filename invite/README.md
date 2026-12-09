# Meli's 25th Birthday Invitation 🎂

An interactive 3D invitation. Guests enter their name + email, pick one of four Melis
(Lab Girly 🥼, Party Girl 🪩, Cozy Girl 🧸, Unleashed 🃏), watch a little scene,
and RSVP. Every response is saved to `rsvps.csv` on your computer.

## How to run it

1. **Install Node.js** (once): download the LTS version from https://nodejs.org and install.
2. **Start the server**: open a terminal in this `birthday-invite` folder and run:
   ```
   node server.js
   ```
3. **Open the site**: go to http://localhost:3000 in your browser.
4. **See the responses**: they collect in `rsvps.csv` in this folder (open it with Excel).
   You can also view them at http://localhost:3000/admin/rsvps.csv while the server runs.

Each row: timestamp, name, email, personality chosen, answer
(`opened` = they entered their info, then `yes` / `maybe` / `no`).

## Put it online (share in Instagram, works anywhere) — ~10 min, free forever

RSVPs will go into a Google Sheet in YOUR Google account; the site itself is hosted on Netlify.

### Step 1 · Create the Google Sheet that collects RSVPs

1. Go to https://sheets.google.com and create a blank spreadsheet. Name it e.g. "Birthday RSVPs".
2. In the menu: **Extensions → Apps Script**.
3. Delete whatever is in the editor and paste the whole content of `google-apps-script.js`
   (it's in this folder). Save (💾).
4. Click **Deploy → New deployment → ⚙️ Select type → Web app**, then set:
   - Execute as: **Me**
   - Who has access: **Anyone**
   → **Deploy**. Approve the permission prompts (it only touches this one sheet).
5. Copy the **Web app URL** (looks like `https://script.google.com/macros/s/…/exec`).

### Step 2 · Put your URL into the site

Open `public/index.html`, find the line near the top of the script:

```
const SHEET_URL = 'PASTE_YOUR_GOOGLE_SCRIPT_URL_HERE';
```

and paste your URL between the quotes. (Or ask Claude to do it for you.)

### Step 3 · Host the site on Netlify

1. Go to https://app.netlify.com/drop (sign up free if asked).
2. Drag the **`public` folder** onto the page. Done — you get a link like
   `https://something.netlify.app`.
3. In Site settings you can rename it to e.g. `meli-turns-25.netlify.app`.
4. Test it once yourself, check that a row appears in your Google Sheet,
   then share the link in Instagram. 🎉

If you later change the site, drag the `public` folder onto the site's "Deploys" page again.

## Using your real meme images

The site ships with drawn placeholder memes. To show the ORIGINAL images instead,
create a folder `public/memes/` and save your images there with exactly these names:

- `tornado.jpg` - "life is a tornado…" opossum (park board)
- `perhaps.jpg` - PERHAPS cow (park board)
- `lookup.jpg` - guy looking up (appears when you look at the sky in the park)
- `patrick.jpg` - Patrick scientist / board-to-head (lab poster)

The site detects them automatically, no code changes needed. Remember to also
re-upload the `public` folder to Netlify afterwards.

## Files

- `public/index.html` — the whole 3D site (Three.js)
- `google-apps-script.js` — paste into Google Apps Script (step 1)
- `server.js` — only needed for running locally; saves to `rsvps.csv` instead
