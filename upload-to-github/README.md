# A little question for you ♡

An interactive, animated date invitation: a landing page, a wax-sealed envelope that opens into a letter, the question itself, a date-details card with working calendar links, and a celebration screen.

Built with **React + Vite**, **Tailwind CSS v4**, and **Framer Motion**. No backend.

---

## 1. Personalize it (do this first)

Everything personal lives in **one file: [`src/config.js`](src/config.js)**. Replace every `[INSERT …]` value:

| Field | What to put |
| --- | --- |
| `recipientName` | Her name (letter greeting). `''` → "Hey you," |
| `senderName` | Your name (signature) |
| `letter` | The paragraphs of your letter |
| `date.day` | Date, `YYYY-MM-DD` |
| `date.startTime` | Time, 24h `HH:MM` |
| `date.timeZone` | IANA zone, e.g. `America/New_York`, `Europe/London`, `Asia/Ho_Chi_Minh` |
| `date.durationMinutes` | Length of the calendar event |
| `date.location` / `date.address` | Venue name / optional street address (adds an "Open in Maps" link) |
| `date.dressCode` | Dress code |
| `finalMessage` | Message shown after she says yes |
| `declineMessage` | Kind message if she says "not this time" |
| `musicSrc` | `''` = built-in generated music box. Or put an mp3 **you have the rights to** in `public/` and set e.g. `'/music.mp3'` |

While running `npm run dev`, the browser console warns you if any `[INSERT` placeholder is left.

---

## 2. Run it locally

Requires **Node.js 20+** (download from <https://nodejs.org>).

```bash
npm install
npm run dev        # http://localhost:5173
```

Production build check:

```bash
npm run build      # outputs to dist/
npm run preview    # serves dist/ at http://localhost:4173
```

---

## 3. Deploy to Vercel (get a public link)

The project is already configured for Vercel (`vercel.json`: framework `vite`, build `npm run build`, output `dist`, long-term caching for hashed assets).

### Option A: GitHub + Vercel (recommended, auto-redeploys on every push)

1. **Create a GitHub repository.** On <https://github.com/new>, create an empty repo (e.g. `date-invitation`). Making it **private** is fine; Vercel can still deploy it.
2. **Push this folder to it** (from inside the project folder):
   ```bash
   git init
   git add .
   git commit -m "Date invitation"
   git branch -M main
   git remote add origin https://github.com/<your-username>/date-invitation.git
   git push -u origin main
   ```
3. **Connect GitHub to Vercel.**
   - Go to <https://vercel.com/signup> and choose **Continue with GitHub** (or log in, then *Settings → Git → Connect GitHub*).
   - Approve the Vercel GitHub app. You can limit it to just this repository.
4. **Import the project.** On <https://vercel.com/new>, find `date-invitation`, click **Import**. Vercel detects **Vite** automatically; leave the defaults (Build `npm run build`, Output `dist`) and click **Deploy**.
5. **Get your URL.** After ~30 seconds you'll see *Congratulations!* and a URL such as `https://date-invitation-xyz.vercel.app`. That's the public, shareable link.
6. **Updating:** edit, commit, `git push`, and Vercel redeploys automatically to the same URL.

### Option B: Vercel CLI (no GitHub needed)

```bash
npm install -g vercel
vercel login          # opens the browser to sign in
vercel                # first deploy → preview URL; answer the prompts with the defaults
vercel --prod         # production URL
```

### Nicer link (optional)

In the Vercel dashboard → your project → **Settings → Domains**, you can rename the `*.vercel.app` subdomain (e.g. `for-anna.vercel.app`) or attach a custom domain.

### Before you send it

- Open the live URL on your phone and click through the whole flow once.
- Test **Add to Google Calendar**: the event should show at the right time.
- Link previews (iMessage/WhatsApp) use the title in `index.html` → `og:title`; edit it if you want.

---

## Project structure

```
date-invitation/
├── index.html              # fonts, meta tags, favicon
├── vercel.json             # Vercel build + caching config
├── vite.config.js
├── public/favicon.svg      # custom heart favicon
└── src/
    ├── config.js           # ✏️ all personal content
    ├── App.jsx             # flow/state + smooth scrolling between sections
    ├── index.css           # Tailwind theme (colors, fonts), paper grain
    ├── lib/
    │   ├── calendar.js     # Google Calendar URL, .ics file, time-zone math
    │   └── musicBox.js     # Web Audio generated music box (no file needed)
    └── components/
        ├── Loader.jsx      # heart-drawing intro while fonts load
        ├── Background.jsx  # drifting blush light + floating hearts/sparkles
        ├── MusicToggle.jsx # music on/off (off by default)
        ├── Button.jsx      # pill buttons with hover lift + sheen
        ├── Section.jsx     # section wrapper + word-by-word text reveal
        ├── Landing.jsx     # 1. "Hey, I have a little question for you…"
        ├── Surprise.jsx    # 2. envelope → letter
        ├── Invitation.jsx  # 3. the question
        ├── Details.jsx     # 4. "tell me more" → date card
        ├── DateCard.jsx    #    the invitation card + calendar buttons
        ├── Final.jsx       # 5. "Well, looks like we have a date! ♡" + celebration
        └── Decline.jsx     #    gentle "not this time" screen
```

## Design notes

- **Palette:** cream `#FBF6EF`, paper `#FFFDF9`, blush `#F3D9D4`, wine `#9E2B3A`. Red is used only as an accent.
- **Type:** Cormorant Garamond (headings, letter), Inter (body), Caveat (handwritten touches).
- **Respectful by design:** "Maybe… tell me more" leads to real details, and "Not this time" is always one click away and answered kindly. It never dodges or hides.
- **Accessibility:** semantic sections, focus moves to each new section's heading, visible focus rings, ARIA labels on icon buttons, full `prefers-reduced-motion` support (animations and floating decorations are toned down).
