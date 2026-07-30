# 🎵 Eternal Melody

> A premium cinematic romantic web experience — combining music, photography, storytelling, and motion into one unforgettable interactive journey.

---

## ✦ What This Is

**Eternal Melody** is a full-screen, scroll-driven cinematic web application built to celebrate one person through two memories: a photo and a singing video. It feels less like a website and more like an interactive film.

---

## ✦ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion + GSAP-ready hooks |
| Smooth Scroll | Lenis |
| State | Zustand |
| Canvas effects | Native Canvas API |
| Audio engine | Web Audio API (HTMLAudioElement) |
| Deployment | Vercel |

---

## ✦ Project Structure

```
eternal-melody/
├── public/
│   ├── audio/           ← her-song.mp3  (you add this)
│   ├── video/           ← her-song.mp4  (you add this)
│   └── images/          ← her-photo.jpg (you add this)
│
├── src/
│   ├── app/
│   │   ├── layout.tsx   ← Root layout, fonts, metadata
│   │   ├── page.tsx     ← Main page — assembles all scenes
│   │   └── globals.css  ← Design system CSS
│   │
│   ├── scenes/
│   │   ├── HeroScene/         ← Cinematic opening + Begin button
│   │   ├── MusicScene/        ← Vinyl player + visualizer
│   │   ├── PhotoScene/        ← 3D tilt photo frame
│   │   ├── VideoScene/        ← Cinematic video player
│   │   ├── StoryScene/        ← Scroll-driven storytelling
│   │   ├── SurpriseScene/     ← Fireflies, petals, Easter eggs
│   │   └── FinaleScene/       ← Aurora + confetti + thank you
│   │
│   ├── components/
│   │   ├── core/
│   │   │   ├── AudioEngine.tsx      ← Global audio with fade
│   │   │   ├── CustomCursor.tsx     ← Cursor + trail
│   │   │   ├── LoadingScreen.tsx    ← Animated loader
│   │   │   ├── Navigation.tsx       ← Nav + mobile menu
│   │   │   ├── ScrollProgressBar.tsx
│   │   │   └── SmoothScroll.tsx     ← Lenis wrapper
│   │   └── ui/
│   │       ├── AnimatedText.tsx     ← Word/char reveal
│   │       ├── AuroraBackground.tsx ← Canvas aurora
│   │       ├── GlassCard.tsx        ← Glassmorphism card
│   │       ├── MagneticButton.tsx   ← Magnetic CTA button
│   │       ├── ParticleField.tsx    ← Interactive particles
│   │       └── StarField.tsx        ← Parallax star field
│   │
│   ├── hooks/
│   │   ├── useAudio.ts
│   │   ├── useInView.ts
│   │   ├── useLenis.ts
│   │   ├── useMagneticButton.ts
│   │   ├── useMouse.ts
│   │   ├── useParallax.ts
│   │   └── useScrollProgress.ts
│   │
│   ├── lib/
│   │   ├── animations.ts  ← Framer Motion variant library
│   │   └── utils.ts       ← Helpers (lerp, clamp, formatTime…)
│   │
│   └── store/
│       └── useAppStore.ts ← Global Zustand store
```

---

## ✦ The 7 Scenes

| # | Scene | Highlights |
|---|---|---|
| 1 | **Hero** | Star field, aurora, shooting stars, mouse parallax, 3D letter reveal, Begin button |
| 2 | **Music** | Spinning vinyl + animated needle, frequency visualizer, equalizer, full controls |
| 3 | **Photo** | 3D tilt, glare, blur-to-focus reveal, reflection, floating hearts |
| 4 | **Video** | Custom player, ambient edge lighting, auto-hide controls, theatre mode, fullscreen |
| 5 | **Story** | Scroll-driven chapters, word-by-word reveal, morphing blobs, timeline |
| 6 | **Surprise** | Bioluminescent fireflies, petal rain, 6 Easter eggs, 3-click secret reveal |
| 7 | **Finale** | Aurora curtain sky, 3-wave confetti burst, heart particles, thank-you poem |

---

## ✦ Step-by-Step Setup

### Step 1 — Prerequisites

Make sure you have installed:
- **Node.js** v18 or newer — https://nodejs.org
- **npm** v9 or newer (comes with Node)

Verify in a terminal:
```bash
node --version   # should print v18.x or higher
npm --version    # should print 9.x or higher
```

---

### Step 2 — Install dependencies

Open a terminal, navigate to the project folder, and run:

```bash
cd "d:\WebTech\KOS 1\eternal-melody"
npm install
```

This installs all packages listed in `package.json` (Next.js, Framer Motion, Lenis, Zustand, etc.).

---

### Step 3 — Add your media files

This is the most important step. Place your files in the `public/` folder:

**3a. The photo**
```
public/images/her-photo.jpg
```
- Any JPEG/WebP portrait works
- Recommended: at least 800×1000 px
- The site already shows it in the Photo Scene with 3D tilt

**3b. The video**
```
public/video/her-song.mp4
```
- Copy your original `her-song.mp4` from the workspace root:
  ```
  d:\WebTech\KOS 1\her-song.mp4  →  d:\WebTech\KOS 1\eternal-melody\public\video\her-song.mp4
  ```

**3c. Extract audio from the video (for background music)**

You need `ffmpeg` installed. Download it at https://ffmpeg.org/download.html

Then run:
```bash
ffmpeg -i "d:\WebTech\KOS 1\her-song.mp4" -q:a 0 -map a "d:\WebTech\KOS 1\eternal-melody\public\audio\her-song.mp3"
```

This extracts the audio track as MP3 — that becomes the background soundtrack.

If you do not have ffmpeg, you can use an online tool like https://cloudconvert.com/mp4-to-mp3 and save the result as `her-song.mp3` in `public/audio/`.

**3d. Copy the photo**
```
d:\WebTech\KOS 1\her-photo.jpg  →  d:\WebTech\KOS 1\eternal-melody\public\images\her-photo.jpg
```

---

### Step 4 — Run locally

```bash
npm run dev
```

Open your browser at **http://localhost:3000**

You will see:
1. The animated loading screen
2. The Hero scene with the "✨ Begin the Journey ✨" button
3. Clicking Begin starts the music and unlocks all 7 scenes

---

### Step 5 — Build for production

```bash
npm run build
npm run start
```

This builds an optimized production bundle. Check the output for any errors.

---

### Step 6 — Deploy to Vercel

**Option A — Vercel CLI (recommended)**

```bash
npm install -g vercel
vercel login
vercel --prod
```

Follow the prompts. Vercel auto-detects Next.js.

**Option B — GitHub + Vercel Dashboard**

1. Push this folder to a GitHub repository
2. Go to https://vercel.com → New Project
3. Import your repository
4. Vercel detects Next.js automatically
5. Click Deploy

**Important for Vercel:** Media files over 100 MB cannot be committed to git. For large video files, either:
- Use Vercel Blob Storage (https://vercel.com/docs/storage/vercel-blob)
- Use Cloudinary or another CDN and update the `src` in `CinematicPlayer.tsx` and `AudioEngine.tsx`

---

### Step 7 — Customise the text

All personal text is in the scene files. Search and replace:

| File | What to change |
|---|---|
| `src/scenes/HeroScene/index.tsx` | Tagline under the title |
| `src/scenes/MusicScene/index.tsx` | "Her Voice", track info |
| `src/scenes/PhotoScene/PhotoCaption.tsx` | Quote, attribute labels |
| `src/scenes/StoryScene/index.tsx` | `CHAPTERS` array — all 4 chapter texts |
| `src/scenes/FinaleScene/ThankYouMessage.tsx` | Thank-you poem lines |

---

## ✦ Personalisation Checklist

- [ ] `public/images/her-photo.jpg` — her portrait
- [ ] `public/video/her-song.mp4` — her singing video
- [ ] `public/audio/her-song.mp3` — extracted audio
- [ ] Update chapter texts in `StoryScene/index.tsx`
- [ ] Update the quote in `PhotoCaption.tsx`
- [ ] Update thank-you lines in `ThankYouMessage.tsx`
- [ ] Update track info in `MusicScene/index.tsx`

---

## ✦ Browser Autoplay Policy

Browsers block audio from auto-playing. This site handles that correctly — audio only starts **after the user clicks** "Begin the Journey". This satisfies Chrome, Safari, Firefox and Edge autoplay rules.

---

## ✦ Performance Notes

- All scenes are **dynamically imported** (code split) — only the Hero loads initially
- Canvas animations use `requestAnimationFrame` and clean up on unmount
- Images use Next.js `<Image>` with automatic WebP conversion
- Lenis smooth scroll uses a single `rAF` loop for the entire page
- All heavy animations pause when the element is off-screen via `IntersectionObserver`

---

## ✦ Accessibility

- All interactive elements have `aria-label` attributes
- Custom cursor hides itself on touch devices (`@media (hover: none)`)
- Keyboard navigation works throughout (Space, Arrow keys, F, M in video player)
- Color contrast meets WCAG AA for text on dark backgrounds
- Reduced motion: wrap scene animations in `prefersReducedMotion()` check from `lib/utils.ts` for full compliance

---

## ✦ Future Enhancements

These can be added without restructuring anything:

1. **Three.js galaxy** — Replace `StarField` canvas with a `@react-three/fiber` galaxy for WebGL-quality stars
2. **GSAP ScrollTrigger** — Pin sections for a true parallax scroll-jack experience
3. **Lottie animations** — Add `lottie-react` heart/music note micro-animations
4. **Photo gallery** — Extend PhotoScene into a carousel of multiple photos
5. **Custom font loader** — Self-host fonts for zero FOUT
6. **PWA** — Add `next-pwa` so it installs as a home screen app
7. **Share button** — Let the recipient share the experience link
8. **Personalised URL** — `/for/[name]` route with dynamic text via query params
9. **Motion One** — Swap some Framer animations for Motion One for smaller bundle
10. **Dark/Light mode** — Soft warm theme for day viewing

---

## ✦ File Count Summary

| Category | Files |
|---|---|
| Config files | 6 |
| App files | 3 |
| Core components | 6 |
| UI components | 6 |
| Scene files | 26 |
| Hooks | 7 |
| Lib / Store | 3 |
| **Total** | **57 files** |

---

## ✦ License

This project is private and personal. Not for redistribution.

---

*Made with ♡ — Eternal Melody*
