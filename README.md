# Meli 25: birthday party websites 🎂

Websites I built for my 25th birthday weekend at Lake Balaton (August 2026): an interactive 3D invitation with an RSVP, and a page-flip photobook for the photos and videos afterwards.

## `invite/`: 3D walkable invitation + RSVP
- **three.js** scenes with chibi characters (lab, party and cozy versions of me) that guests walk around and find
- Mini-games, a meme gallery and background music
- Answer-once RSVP that writes to a **Google Sheet** through an Apps Script web app (`google-apps-script.js`), or to a local CSV through a small Node server (`server.js`)
- Remembers each guest's answer in their browser

```bash
cd invite && node server.js     # http://localhost:3000
```
Set `SHEET_URL` in `public/index.html` to your Apps Script URL to collect RSVPs online (setup steps in `invite/README.md`).

*The memes and music are not included because they are other people's copyrighted media, and nor are guest responses. Drop your own files into `public/memes/` and `public/music/`.*

## `photobook/`: interactive page-flip photobook
- Realistic **grab-and-pull page turning** (StPageFlip), with hand-drawn lake stickers (sun, boat, wine glass, cake…)
- Photos and videos grouped by day from their capture timestamps; tap a photo to open it full screen
- Guests can leave **threaded comments**, drag **emoji reactions** onto photos, and swap contacts on "Hello, my name is" tags
- Three backends behind one interface: Claude artifact storage, **Supabase** (set `config.js`), or browser-only preview
- English / Hungarian switch

[Live preview](https://melindaszegedi.github.io/demos/photobook/) (no photos: the real party media stays private).

## `album-v1/`: first version
A single-file album with a 3D page-turn, automatic layouts by aspect ratio, a lightbox, swipe support and drag-and-drop loading.

Built with help from Claude.
