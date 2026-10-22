# Shivashika & Rahul — Digital Wedding Invitation Website 🌸

An elegant, pixel-faithful, mobile-first digital wedding invitation website built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**. Designed in traditional South Indian (Kerala) aesthetic with warm romantic tones, a cinematic hero section, delicate ivory parchment textures, interactive dot matrix canvas, falling gold petals, live countdown, and audio accompaniment.

---

## 🎨 Global Design System

- **Mood**: Traditional South Indian (Kerala) wedding — warm, auspicious, cinematic.
- **Palette**:
  - **Cream / Ivory (`#FBF7F1`)**: Page background & subtle ambient warmth.
  - **Card White (`#FFFDF9`)**: Pure auspicious invitation card surface.
  - **Beige Card (`#F5EBDD`)**: Celebration event cards with double gold borders.
  - **Deep Maroon (`#4A0E14`)**: Royal headings, wax seal, and grand footer.
  - **Burgundy (`#7A1F2B`)**: Primary buttons, accents, labels, and tilak.
  - **Antique Gold (`#C9A24B` / `#C59A3F`)**: Concentric arch frames, diya lamp, borders, and small caps.
  - **Near-Black (`#0B0506`)**: Hero cinematic background gradient.
- **Typography**:
  - `Marcellus`: Couple names and section headers.
  - `Cormorant Garamond` (Regular & Italic): Blessings, parentage details, and subtitles.
  - `Cinzel` & `Cinzel Decorative`: Spaced uppercase labels, ampersands, and date lines.
- **Ornaments**:
  - Handcrafted inline SVG **Kerala Brass Oil Lamp (Nilavilakku / Diya)** with glowing flame.
  - Authentic low-opacity **Lord Ganesha line-art watermark** on the invitation card.
  - **Antique Kerala brass chain with hanging bells and jasmine garland** in the hero corner.

---

## ✨ Features & Sections

1. **Envelope Unsealing Loader**: Authentic royal envelope animation with a wax seal that opens automatically on initial visit to reveal the invitation.
2. **Section 1 – Hero**:
   - Full viewport height couple background with gentle Ken Burns motion.
   - Dark gradient scrim for typography contrast.
   - Inset concentric gold arch frame with rounded top corners.
   - Staggered entrance typography: Diya icon, "THE WEDDING CELEBRATION OF", Bride & Groom names, date line `08 · 02 · 2027 — MUNNAR`, and animated pulsing scroll indicator.
   - Falling gold petals and sparkle particles (60fps canvas, auto-pauses when off-screen).
3. **Background Music Controller**:
   - Floating top-right pill: `♫ CLICK ANYWHERE TO PLAY MUSIC`.
   - Autoplay-safe: starts smoothly on the first user click or tap anywhere on the page.
   - Updates dynamically to `♫ MUSIC ON` with an animated equalizer and mute toggle.
   - Includes graceful Web Audio API harmonic drone fallback if audio files are offline.
4. **Section 2 – Auspicious Invitation Card**:
   - Centered luxury card with subtle Lord Ganesha line-art watermark (~6% opacity).
   - Divine blessings, bride & groom parents, grandparents, ancestral homes, and gold divider.
   - Framed with gold diya ornament and horizontal gradient rules.
5. **Section 3 – The Celebrations**:
   - Event cards with Kerala temple icon (`Wedding Ceremony`) and auditorium icon (`Reception`).
   - Double-border inset detailing, date, time, and venue addresses.
   - `📍 VIEW ON MAP ↗` direct link to Google Maps.
   - `+ ADD TO CALENDAR` support for Apple / Outlook `.ics` file download and Google Calendar.
   - `✨ SHOWER BLESSINGS` burgundy pill button: triggers a celebratory shower of petals/confetti across the screen and shows an auspicious toast notification.
6. **Section 4 – Live Countdown**:
   - 4 white rounded tiles (`DAYS`, `HOURS`, `MINS`, `SECS`) counting down live to **8 Feb 2027** in Indian Standard Time (IST).
   - Smooth animated transitions on numeral changes.
7. **Section 5 – Deep Maroon Footer**:
   - Golden glowing diya lamp.
   - "WITH BEST COMPLIMENTS FROM", host name, tap-to-call phone link, and quote.
8. **Interactive Dot Matrix Canvas**:
   - Subtle gold dots across ivory sections that softly deflect and interact with mouse and mobile touch gestures.

---

## 📁 Project Structure

```
Pink/
├── public/
│   ├── favicon.svg               # Gold Diya SVG favicon
│   ├── images/
│   │   ├── couple.jpg            # Hero couple photograph (replaceable)
│   │   ├── garland.jpg           # Garland asset
│   │   └── og-preview.jpg        # Open Graph / WhatsApp preview image
│   └── audio/
│       └── wedding_music.mp3     # Background traditional instrumental track
├── src/
│   ├── config/
│   │   └── weddingConfig.js      # ⭐ ALL EDITABLE CONTENT IN THIS SINGLE FILE
│   ├── components/
│   │   ├── Hero.jsx              # Section 1: Hero & Arch Frame
│   │   ├── GarlandCorner.jsx     # Hanging Brass Chain & Bells SVG
│   │   ├── Particles.jsx         # 60fps Falling Petals & Confetti Canvas
│   │   ├── MusicToggle.jsx       # Floating Audio Pill Button
│   │   ├── EnvelopeLoader.jsx    # Royal Envelope Opening Transition
│   │   ├── DotBackground.jsx     # Interactive Gold Dot Matrix Canvas
│   │   ├── InvitationCard.jsx    # Section 2: Centered Card & Watermark
│   │   ├── GaneshaWatermark.jsx  # Lord Ganesha Line-Art SVG
│   │   ├── TheCelebrations.jsx   # Section 3: Events Container
│   │   ├── EventCard.jsx         # Double-border Event Card with Map & Calendar
│   │   ├── BlessingsButton.jsx   # Shower Blessings Action
│   │   ├── Toast.jsx             # Floating Toast Notification
│   │   ├── Countdown.jsx         # Section 4: Live IST Countdown
│   │   ├── Footer.jsx            # Section 5: Deep Maroon Footer
│   │   └── DiyaIcon.jsx          # Reusable Nilavilakku (Diya) SVG
│   ├── utils/
│   │   ├── audioPlayer.js        # Audio playback & Web Audio fallback
│   │   └── calendar.js           # .ics download & Google Calendar link generators
│   ├── App.jsx                   # Main application assembly
│   ├── index.css                 # Design system tokens & keyframes
│   └── main.jsx                  # React 18 DOM mount point
├── index.html                    # SEO meta tags, WhatsApp OG tags & fonts
├── tailwind.config.js            # Tailwind color and font extensions
├── vite.config.js                # Vite build configuration
└── package.json                  # Dependencies and scripts
```

---

## ⚙️ How to Edit Content (Single Config File)

All wedding text, names, dates, times, addresses, phone numbers, map links, and feature toggles are centralized in **[`src/config/weddingConfig.js`](file:///home/saravanaselvi/Pink/src/config/weddingConfig.js)**:

```javascript
// Example snippet from src/config/weddingConfig.js
export const weddingConfig = {
  bride: {
    firstName: "Shivashika",
    fullName: "Shivashika",
    parents: "Mr. [Father Name] & Mrs. [Mother Name]",
    address: "[House Name], [Place], Idukki Dist.",
    grandparents: "Granddaughter of [Grandparents names]",
  },
  groom: {
    firstName: "Rahul",
    fullName: "Rahul",
    parents: "Mr. [Father Name] & Mrs. [Mother Name]",
    address: "[House Name], [Place], [District]",
    grandparents: "Grandson of [Grandparents names]",
  },
  general: {
    weddingDate: "Monday, 8 February 2027",
    heroDateLine: "08 · 02 · 2027 — MUNNAR",
    place: "Munnar, Kerala",
    targetCountdownDate: "2027-02-08T09:30:00+05:30", // IST (+05:30)
  },
  // ... more sections for celebrations, venues, maps, audio, etc.
};
```

---

## 🚀 Running Locally

### 1. Prerequisites
- **Node.js** (v18 or newer recommended, tested on v24)
- **npm** (v9 or newer)

### 2. Install dependencies
```bash
npm install
```

### 3. Start development server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for production
```bash
npm run build
```
The optimized static production files will be output to the `dist/` folder.

---

## 🌐 Deploying as a Static Site

This project compiles into 100% static HTML, CSS, JS, and media files, making it free and instant to deploy on Netlify, Vercel, Cloudflare Pages, or GitHub Pages.

### Option A: Deploy on Vercel
1. Install Vercel CLI (or connect via GitHub on [vercel.com](https://vercel.com)):
   ```bash
   npm i -g vercel
   vercel
   ```
2. Build Settings:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### Option B: Deploy on Netlify
1. Drag and drop the `dist/` directory directly into the [Netlify Drop](https://app.netlify.com/drop) dashboard, OR:
2. Connect your Git repository to Netlify:
   - **Build Command**: `npm run build`
   - **Publish directory**: `dist`

### Option C: Deploy on GitHub Pages
1. In `vite.config.js`, add `base: '/<repository-name>/'` (if deploying to a subpath).
2. Run `npm run build`.
3. Push the contents of `dist/` to the `gh-pages` branch.

---

## 📱 WhatsApp / Social Media Link Preview (Open Graph)

The website is pre-configured with complete Open Graph (`og:*`) and Twitter Card tags in `index.html`. When sharing the link on WhatsApp, Facebook, iMessage, or Twitter:
- **Title**: *Shivashika & Rahul – Wedding Invitation*
- **Description**: *We cordially invite you to grace the auspicious occasion of the wedding ceremony of Shivashika & Rahul on Monday, 8 February 2027 in Munnar, Kerala.*
- **Preview Image**: `public/images/og-preview.jpg` (1200x630 couple portrait)
# RAHULASHIKA
