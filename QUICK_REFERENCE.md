# Birthday Surprise App - Quick Reference

## 🚀 Getting Started (2 minutes)

```bash
cd BirthdaySurprise
npm install
npm run dev
```

Then open: **http://localhost:5173**

---

## 📝 Quick Edits

### Change Birthday Name
File: `src/components/HomePage.jsx` (line ~25)
```jsx
<h1>🎉 Happy Birthday Sarah 🎉</h1>
```

### Add Your Photos
1. Copy photos to: `public/photos/`
2. Edit: `src/components/PhotoGallery.jsx` (line ~15-22)
```jsx
const photos = [
  { id: 1, src: '/photos/pic1.jpg', alt: 'Photo 1' },
  { id: 2, src: '/photos/pic2.jpg', alt: 'Photo 2' },
  // Add more...
];
```

### Change Messages
- **Gallery message**: `src/components/PhotoGallery.jsx` (line ~47)
- **Surprise message**: `src/components/SurpriseCard.jsx` (line ~46)

### Change Colors
Edit any CSS file in `src/styles/`
```css
/* Example - change gradient */
background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
```

---

## 📁 File Structure

```
src/
├── components/     ← Main pages & UI
├── effects/        ← Animations (confetti, balloons, fireworks)
├── styles/         ← CSS files
├── App.jsx         ← Main app logic
└── main.jsx        ← Entry point

public/
├── photos/         ← Add your photos HERE
└── music/          ← Add music files HERE
```

---

## 🎨 Color Palettes

**Purple to Pink:**
```
linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)
```

**Pink to Red:**
```
linear-gradient(135deg, #f093fb 0%, #f5576c 100%)
```

**Blue to Cyan:**
```
linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)
```

**Sunset:**
```
linear-gradient(135deg, #fa709a 0%, #fee140 100%)
```

---

## 🚀 Deploy (Choose One)

### Vercel (Easiest)
```bash
npm install -g vercel
vercel
```

### Netlify (Drag & Drop)
```bash
npm run build
# Then drag 'dist' folder to netlify.com
```

### GitHub Pages
```bash
npm install --save-dev gh-pages
# Update package.json scripts and homepage
npm run deploy
```

---

## 🎯 Common Tasks

### Change Gift Box Color
File: `src/styles/GiftBox.css` (line ~24)
```css
.gift-box {
  background: linear-gradient(135deg, #ff1493, #ff69b4);
}
```

### Speed Up/Slow Down Animations
- **Typed text speed**: `src/components/PhotoGallery.jsx` - lower = faster
- **Gift opening**: `src/components/GiftBox.jsx` - increase duration
- **Confetti**: `src/effects/Confetti.jsx` - adjust duration

### Add Music
1. Add file to `public/music/`
2. Update `src/components/SurpriseCard.jsx` to add audio element

---

## 🔧 Common Issues & Fixes

| Problem | Solution |
|---------|----------|
| Photos not showing | Check `public/photos/` folder, verify file names |
| Animations lag | Reduce effects count in `Confetti.jsx` |
| Port already in use | `npm run dev -- --port 3000` |
| CSS not updating | Hard refresh: Ctrl+Shift+R |
| Build fails | Run `npm install` again, then `npm run build` |

---

## 📱 Preview Screen Sizes

Test on different sizes:
- **Desktop**: 1920x1080
- **Tablet**: 768x1024
- **Mobile**: 375x667

All sizes work automatically!

---

## ✨ App Features

✅ 3D animated gift box
✅ Confetti explosion
✅ Floating balloons
✅ Photo gallery
✅ Full-screen modal lightbox
✅ Keyboard navigation
✅ Auto-slideshow
✅ Typed text animation
✅ Surprise message card
✅ Fireworks effect
✅ Mobile responsive
✅ No database needed

---

## 📞 Support

- **React**: https://react.dev
- **Framer Motion**: https://www.framer.com/motion/
- **Vite**: https://vitejs.dev

---

## 🎓 Component Cheat Sheet

| Component | Purpose | File |
|-----------|---------|------|
| HomePage | Main screen | `src/components/HomePage.jsx` |
| GiftBox | Clickable box | `src/components/GiftBox.jsx` |
| PhotoGallery | Photo grid | `src/components/PhotoGallery.jsx` |
| PhotoModal | Full-screen view | `src/components/PhotoModal.jsx` |
| SurpriseCard | Final screen | `src/components/SurpriseCard.jsx` |
| Confetti | Falling effects | `src/effects/Confetti.jsx` |
| Balloons | Floating balloons | `src/effects/Balloons.jsx` |
| Fireworks | Fireworks | `src/effects/Fireworks.jsx` |

---

## 🎯 Next Steps

1. ✅ Customize name & messages
2. ✅ Add your photos
3. ✅ Adjust colors if desired
4. ✅ Test locally: `npm run dev`
5. ✅ Deploy: `vercel` or `netlify`
6. ✅ Share the link! 🎉

---

Created with ❤️ for birthdays! 🎉
