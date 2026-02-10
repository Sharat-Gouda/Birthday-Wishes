# Birthday Surprise App - Complete Guide

## Quick Start

```bash
cd BirthdaySurprise
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

---

## 📁 Complete File Structure

```
BirthdaySurprise/
│
├── public/
│   ├── photos/                    # 📸 Add your photos here
│   │   └── .gitkeep
│   ├── music/                     # 🎵 Add your music here
│   │   └── .gitkeep
│   └── vite.svg
│
├── src/
│   ├── components/
│   │   ├── HomePage.jsx           # Home screen with gift box
│   │   ├── GiftBox.jsx            # 3D animated gift box
│   │   ├── PhotoGallery.jsx       # Photo gallery grid
│   │   ├── PhotoModal.jsx         # Fullscreen photo modal
│   │   ├── TypedText.jsx          # Typed text animation
│   │   └── SurpriseCard.jsx       # Final surprise screen
│   │
│   ├── effects/
│   │   ├── Confetti.jsx           # Falling confetti animation
│   │   ├── Balloons.jsx           # Floating balloons
│   │   └── Fireworks.jsx          # Fireworks effect
│   │
│   ├── styles/
│   │   ├── HomePage.css
│   │   ├── GiftBox.css
│   │   ├── PhotoGallery.css
│   │   ├── PhotoModal.css
│   │   └── SurpriseCard.css
│   │
│   ├── App.jsx                    # Main application component
│   ├── App.css                    # Global styles
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Global CSS
│
├── index.html                     # HTML template
├── package.json                   # Dependencies
├── vite.config.js                 # Vite configuration
├── eslint.config.js               # ESLint configuration
└── README_SETUP.md                # Setup instructions
```

---

## 🎨 Component Overview

### HomePage.jsx
The main landing page with:
- Large "Happy Birthday" title
- 3D animated gift box button
- Floating balloons background
- Click instruction text

**Key Functions:**
- Manages gift box click interaction
- Triggers confetti animation
- Transitions to photo gallery

### GiftBox.jsx
Interactive 3D gift box with:
- 3D box animation (CSS 3D transforms)
- Lid that opens when clicked
- Bow and ribbon animation
- Pop sound effect
- Confetti particles on open

**Customization:**
```jsx
// Adjust box size
.gift-box-container {
  width: 150px;  // Change width
  height: 150px; // Change height
}

// Adjust colors
background: linear-gradient(135deg, #ff1493, #ff69b4);
```

### PhotoGallery.jsx
Features:
- Responsive grid layout (3-4 columns on desktop, 2-3 on mobile)
- Hover effects on photos
- Photo modal on click
- Auto-slideshow toggle
- Typed text message

**Adding Photos:**
```jsx
const photos = [
  { id: 1, src: '/photos/photo1.jpg', alt: 'Birthday Photo 1' },
  { id: 2, src: '/photos/photo2.jpg', alt: 'Birthday Photo 2' },
  // Add more...
];
```

### PhotoModal.jsx
Fullscreen photo viewer with:
- Large image display
- Previous/Next buttons
- Keyboard navigation (← → ESC)
- Photo counter
- Click outside to close

### TypedText.jsx
Animated typing effect:
```jsx
<TypedText 
  text="You light up our lives 💖 Wishing you the happiest birthday ever!"
  speed={50}  // milliseconds per character
/>
```

### SurpriseCard.jsx
Final celebration screen with:
- Congratulatory message
- Heart rain animation
- Sparkling effects
- Music toggle button
- Replay surprise button
- Fireworks in background

---

## 🔧 Customization Guide

### 1. Change Birthday Person's Name

Edit `src/components/HomePage.jsx`:
```jsx
// Line ~25
<h1 className="birthday-title">
  🎉 Happy Birthday Sarah 🎉  {/* <- Change name here */}
</h1>
```

### 2. Change Messages

**Typed message in gallery:**
Edit `src/components/PhotoGallery.jsx` (line ~47):
```jsx
<TypedText 
  text="Sarah, you're amazing! 💖 Happy Birthday!"
  speed={50}
/>
```

**Message in surprise card:**
Edit `src/components/SurpriseCard.jsx` (line ~46):
```jsx
<p className="card-message">
  Thank you for being an incredible person.
  Your kindness makes every day brighter.
  We're honored to celebrate you today! 🌟
</p>
```

### 3. Add Your Photos

**Step 1:** Copy your photos to `public/photos/`

**Step 2:** Edit `src/components/PhotoGallery.jsx`:
```jsx
const photos = [
  { id: 1, src: '/photos/pic1.jpg', alt: 'Memory 1' },
  { id: 2, src: '/photos/pic2.jpg', alt: 'Memory 2' },
  { id: 3, src: '/photos/pic3.jpg', alt: 'Memory 3' },
  { id: 4, src: '/photos/pic4.jpg', alt: 'Memory 4' },
  { id: 5, src: '/photos/pic5.jpg', alt: 'Memory 5' },
  { id: 6, src: '/photos/pic6.jpg', alt: 'Memory 6' },
];
```

### 4. Change Colors

**Gradient colors** appear in multiple files. Here are the main ones:

`src/styles/HomePage.css`:
```css
.home-page {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
}
```

Available gradient combinations:
- Purple to Pink: `linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)`
- Pink to Red: `linear-gradient(135deg, #f093fb 0%, #f5576c 100%)`
- Blue to Purple: `linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)`
- Sunset: `linear-gradient(135deg, #fa709a 0%, #fee140 100%)`

### 5. Customize Gift Box

Edit `src/styles/GiftBox.css`:
```css
/* Change box color */
.gift-box {
  background: linear-gradient(135deg, #ff1493, #ff69b4);
}

/* Change lid color */
.gift-lid {
  background: linear-gradient(135deg, #ffd700, #ffed4e);
}

/* Change ribbon color */
.ribbon-horizontal,
.ribbon-vertical {
  background: #ff1493;
}

/* Change box size */
.gift-box-container {
  width: 150px;
  height: 150px;
}
```

### 6. Add Background Music

**Step 1:** Add your music file to `public/music/`

**Step 2:** Update `src/components/SurpriseCard.jsx`:
```jsx
import { useEffect, useRef } from 'react';

const SurpriseCard = ({ onReplay }) => {
  const audioRef = useRef(null);

  useEffect(() => {
    // Auto-play music (optional)
    // audioRef.current?.play();
  }, []);

  const handleMusicToggle = () => {
    if (audioRef.current.paused) {
      audioRef.current.play();
      setMusicPlaying(true);
    } else {
      audioRef.current.pause();
      setMusicPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/music/birthday-song.mp3" />
      {/* ... rest of component ... */}
    </>
  );
};
```

---

## 📱 Screen Flow

```
Home Screen
  ↓ (Click gift box)
  ↓ (Confetti animation)
  ↓
Photo Gallery
  ↓ (Click "Next" or automatic)
  ↓
Surprise Card (Final Screen)
  ↓ (Click "Replay")
  ↓ (Back to Home)
```

---

## 🚀 Deployment

### Option 1: Vercel (Recommended - Easiest)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd BirthdaySurprise
vercel
```

**Benefits:**
- Free tier available
- Automatic deployments from Git
- Fast global CDN
- Custom domain support

### Option 2: Netlify

```bash
# Build first
npm run build

# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
```

**Or drag & drop:**
1. Build: `npm run build`
2. Go to netlify.com
3. Drag `dist` folder to deploy area

### Option 3: GitHub Pages

```bash
# Add to package.json:
"homepage": "https://username.github.io/birthday-surprise"

# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"

# Deploy
npm run deploy
```

### Option 4: Self-Hosted (AWS, DigitalOcean, etc.)

```bash
# Build the project
npm run build

# Upload dist folder to your server
# Configure web server (nginx, Apache) to serve dist/index.html
```

---

## 🎨 Animation Tweaking

### Confetti Speed

Edit `src/effects/Confetti.jsx`:
```jsx
transition={{
  duration: piece.duration,  // Total duration in seconds
  delay: piece.delay,
  ease: 'easeInQuad',
}}
```

### Balloon Animation

Edit `src/effects/Balloons.jsx`:
```jsx
transition={{
  duration: balloon.duration,  // Increase for slower balloons
  repeat: Infinity,
  repeatType: 'loop',
  ease: 'easeInOut',
}}
```

### Gift Box Opening Duration

Edit `src/components/GiftBox.jsx`:
```jsx
animate={isOpening ? { 
  rotateY: 360,
  opacity: [1, 1, 0]
} : {}}
transition={{ duration: 1 }}  // Adjust duration here
```

### Typed Text Speed

Edit `src/components/PhotoGallery.jsx`:
```jsx
<TypedText 
  text="Your message"
  speed={50}  // Lower = faster, Higher = slower
/>
```

---

## 🐛 Troubleshooting

### Images Not Showing

**Problem:** Photos don't appear in gallery

**Solution:**
1. Check file names match exactly (case-sensitive)
2. Ensure photos are in `public/photos/`
3. Verify file format is supported (.jpg, .png, .webp, .gif)
4. Check browser console for errors (F12)

### Animations Lag

**Problem:** Animations stutter

**Solution:**
1. Reduce number of confetti pieces in `Confetti.jsx` (change `[...Array(50)]` to `[...Array(30)]`)
2. Close other browser tabs
3. Update browser to latest version
4. Disable browser extensions

### Port Already in Use

**Problem:** `Port 5173 already in use`

**Solution:**
```bash
npm run dev -- --port 3000
```

### Styling Issues

**Problem:** CSS not applying

**Solution:**
1. Clear browser cache (Ctrl+Shift+Delete)
2. Hard refresh (Ctrl+Shift+R)
3. Check CSS file paths in imports

---

## 🎯 Advanced Features

### Add Countdown Timer

Create `src/components/Countdown.jsx`:
```jsx
import { useEffect, useState } from 'react';

export default function Countdown({ onComplete }) {
  const [count, setCount] = useState(5);

  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => setCount(count - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      onComplete();
    }
  }, [count, onComplete]);

  return <h2 style={{ fontSize: '3rem' }}>{count}</h2>;
}
```

### Parallax Scrolling

Use Framer Motion's `useScroll` and `useTransform`:
```jsx
import { useScroll, useTransform, motion } from 'framer-motion';

const { scrollY } = useScroll();
const y = useTransform(scrollY, [0, 500], [0, 100]);

return <motion.div style={{ y }}>...</motion.div>;
```

### Particle Background

Install Three.js or Babylon.js and create custom particle system for advanced effects.

---

## 📦 Building for Production

```bash
# Create optimized build
npm run build

# Preview build locally
npm run preview
```

Build output goes to `dist/` folder - this is what you deploy.

**Build sizes:**
- HTML: ~2KB
- JS: ~150KB (with all dependencies)
- CSS: ~20KB
- Total: ~200KB (gzipped: ~50KB)

---

## 🎉 Tips & Tricks

1. **Surprise Factor**: Add countdown timer before gift opens
2. **Personal Touch**: Create custom emojis or stickers
3. **Sound Effects**: Add more pop sounds on photo clicks
4. **Share Link**: Deploy and share URL with birthday person
5. **Print Screen**: Take screenshot for memory
6. **Mobile Friendly**: Test on phone before sharing

---

## 📝 Notes

- All animations use Framer Motion for smooth performance
- Responsive design works on all devices
- No external dependencies beyond React, Framer Motion, and Vite
- CSS uses modern features (Grid, Flexbox, CSS animations)
- Keyboard accessible navigation

---

## 🎓 Learning Resources

- [React Docs](https://react.dev)
- [Framer Motion](https://www.framer.com/motion/)
- [MDN CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/animation)
- [Vite Docs](https://vitejs.dev)

---

Created with ❤️ for special moments! 🎉
