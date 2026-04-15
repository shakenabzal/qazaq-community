# California Qazaq Community — Next.js Website

A modern, production-ready website built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

---

## Project Structure

```
qazaq-community/
├── app/
│   ├── layout.tsx       # Root layout (fonts, metadata)
│   ├── page.tsx         # Home page (assembles all sections)
│   └── globals.css      # Global styles + Tailwind
├── components/
│   ├── Navbar.tsx       # Sticky, scroll-aware navigation
│   ├── Hero.tsx         # Hero section (video/image/gradient bg)
│   ├── About.tsx        # Mission + feature cards
│   ├── Support.tsx      # Donation/support banner
│   ├── Contact.tsx      # Contact form + info
│   └── Footer.tsx       # Footer with links
├── public/
│   ├── videos/          # Place hero videos here
│   └── images/          # Place hero/about images here
└── README.md
```

---

## 🎥 Adding a Video or Photo Background

Open `components/Hero.tsx` and change the constants at the top:

### Option A — Local Video (best quality)
```ts
const BG_MODE = "video"
const VIDEO_SRC = "/videos/hero.mp4"
const VIDEO_WEBM = "/videos/hero.webm"   // optional, better compression
```
Place your video file in `/public/videos/hero.mp4`.
Add a poster image at `/public/images/hero-poster.jpg` (shown while video loads).

### Option B — Vimeo / YouTube iframe
```ts
const BG_MODE = "iframe"
const IFRAME_SRC = "https://player.vimeo.com/video/YOUR_VIDEO_ID?autoplay=1&loop=1&muted=1&background=1"
```
- For Vimeo: go to your video → Share → Embed, grab the video ID.
- For YouTube: use `https://www.youtube.com/embed/YOUR_ID?autoplay=1&mute=1&loop=1&playlist=YOUR_ID&controls=0`

### Option C — Local Photo
```ts
const BG_MODE = "image"
const IMAGE_SRC = "/images/hero.jpg"
```
Place your photo in `/public/images/hero.jpg`.

### Option D — Remote Photo URL
```ts
const BG_MODE = "image"
const IMAGE_SRC = "https://your-cdn.com/photo.jpg"
```
Also add the hostname to `next.config.mjs` → `images.remotePatterns`.

### Adjusting the overlay darkness
```ts
const OVERLAY_OPACITY = 0.62   // 0 = fully transparent, 1 = fully dark
```

---

## ✏️ Customizing Content

| What to change | Where |
|---|---|
| Site title & description | `app/layout.tsx` → `metadata` |
| Hero headline & subtitle | `components/Hero.tsx` |
| Mission text | `components/About.tsx` |
| Feature cards | `components/About.tsx` → the array |
| Donation link | `components/Hero.tsx` + `components/Support.tsx` |
| Contact form backend | `components/Contact.tsx` → `handleSubmit` |
| Address & email | `components/Contact.tsx` |
| Footer links | `components/Footer.tsx` |
| Colors | `tailwind.config.ts` + `app/globals.css` |

### Brand Colors
```css
--qazaq-blue:     #0f2d6e   /* dark navy */
--qazaq-blue-mid: #1a4a9f   /* mid blue */
--qazaq-green:    #0a7c5c   /* teal green */
--qazaq-gold:     #c9a84c   /* gold accent */
```

---

## 📝 Wiring Up the Contact Form

The form currently runs a `handleSubmit` stub. To make it send real emails:

### Formspree (free, easiest)
1. Create an account at [formspree.io](https://formspree.io)
2. Create a form and copy your form ID
3. In `components/Contact.tsx` replace the TODO comment with:
```ts
await fetch("https://formspree.io/f/YOUR_FORM_ID", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(form),
});
```

### EmailJS
1. Sign up at [emailjs.com](https://emailjs.com) and configure a template
2. `npm install @emailjs/browser`
3. Call `emailjs.send(...)` inside `handleSubmit`

---

## 🚀 Deployment

### Vercel (recommended — free)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the `.next` folder or connect your GitHub repo
```

### Static Export (if no server needed)
Add to `next.config.mjs`:
```js
const nextConfig = { output: "export" };
```
Then `npm run build` produces a static `out/` folder.

---

## Adding More Pages

Create a new folder under `app/`:
```
app/
  gallery/
    page.tsx   →  accessible at /gallery
  news/
    page.tsx   →  accessible at /news
```

---

Made with ♥ for the California Qazaq Community
