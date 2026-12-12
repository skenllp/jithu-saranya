# Jithu & Saranya – Wedding Invitation

Static site (HTML / CSS / JS) with a Firebase Cloud Firestore **Wishes Wall**.
Deploy the folder as-is on Vercel (no build step).

## 1 · Connect Firebase (one-time, ~5 minutes)

1. [console.firebase.google.com](https://console.firebase.google.com) → **Add project**.
2. **Build → Firestore Database → Create database** (production mode, choose a nearby region, e.g. `asia-south1`).
3. **Project settings → Your apps → Web (`</>`)** → register an app → copy the config.
4. Paste the values into **`firebase-config.js`** (replace every `YOUR_…` placeholder).
5. **Firestore → Rules** → paste the contents of **`firestore.rules`** → **Publish**.
   (or with the CLI: `firebase deploy --only firestore`)
6. *(Optional but recommended)* create the sort index so wishes load newest-first from the server:
   open the site once, check the browser console – if it shows an index link, click it and press *Create*;
   or deploy `firestore.indexes.json` with the CLI. Until then the site safely falls back to sorting in the browser.
7. *(Recommended)* Google Cloud Console → APIs & Services → Credentials → restrict the browser API key to your Vercel domain(s). You can also enable **App Check** for extra spam protection.

## 2 · How the Wishes Wall works

| Item | Detail |
|---|---|
| Collection | `wedding_wishes` |
| Fields | `name` (string 2–60), `message` (string 3–500), `createdAt` (server timestamp), `approved` (boolean) |
| New wishes | saved with `approved: false` |
| On the wall | only documents with `approved: true`, live via `onSnapshot` |
| Guests can | create a wish (validated by the rules). Nothing else. |
| Guests cannot | read unapproved wishes, edit or delete anything |

### Moderating (Firebase Console)
**Firestore Database → `wedding_wishes`** → open a document → set `approved` to `true` to publish it
(it appears on every open browser instantly). Delete or edit a document right there to remove/fix it.
The console bypasses the security rules, so no admin login code is needed on the website.

## 3 · Things you may want to update later

* **Reception date & time** – hidden for now. In `index.html`, find the Reception card, put the real values in
  the two rows (`RECEPTION_DATE`, `RECEPTION_TIME`) and delete the `hidden` attribute from each row.
  Optionally add the date to the countdown note / footer.
* **Countdown** – `script.js` → `2027-01-24T10:30:00+05:30` (start of the Muhurtham).
* **Link preview** – `og.jpg` is already generated. After deploying, if your Vercel URL is not
  `saranya-jithu.vercel.app`, update `og:url`, `og:image` and `twitter:image` in `index.html` to the real URL.
* **Maps links** – use venue names as search queries; swap in exact Google Maps share links if preferred.
* **Music** – replace `song.mp3` (starts when the envelope is tapped).
* **Gallery** – still hidden exactly as in the original template (commented out in `index.html`).

## 4 · Files

```
index.html  style.css  script.js     – site (envelope intro lives in script.js / style.css)
wishes.js   firebase-config.js       – Wishes Wall (Firestore)
firestore.rules  firestore.indexes.json  firebase.json – Firebase setup (not served by Vercel, see .vercelignore)
image.jpg  og.jpg  song.mp3  gallery-*.svg
```

Colour palette: Royal Maroon `#641D32` · Warm Ivory `#FAF3E3` · Antique Gold `#C5A059` · Lotus Pink `#D6A0A8`
(CSS variables at the top of `style.css`).
