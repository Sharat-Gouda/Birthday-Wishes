# 🎉 Birthday Surprise - Interactive React App

A beautiful, interactive birthday surprise web application built with React, Framer Motion, and Vite.

## Features

✨ **Animated Gift Box** - Click to open with smooth 3D animations
🎈 **Floating Balloons** - Continuously floating balloons in the background
🎊 **Confetti & Sparkles** - Celebratory effects when gift opens
📸 **Photo Gallery** - Grid-based photo gallery with hover effects and modal lightbox
🖼️ **Fullscreen Modal** - Click photos to view in fullscreen with navigation
⌨️ **Keyboard Navigation** - Arrow keys to navigate photos, ESC to close
🎬 **Auto-Slideshow** - Optional automatic photo slideshow
💬 **Typed Text Animation** - Beautiful typed text animation effect
💖 **Surprise Message Card** - Final celebration screen with hearts and sparkles
🎆 **Fireworks Effect** - Animated fireworks in background
📱 **Fully Responsive** - Works perfectly on desktop, tablet, and mobile
🎨 **Pastel Gradient Theme** - Beautiful gradient backgrounds throughout

## Project Structure

```
BirthdaySurprise/
├── public/
│   ├── photos/              # Place your photos here
│   └── music/               # Place your music files here
├── src/
│   ├── components/
│   │   ├── HomePage.jsx     # Main home screen with gift box
│   │   ├── GiftBox.jsx      # 3D animated gift box component
│   │   ├── PhotoGallery.jsx # Photo grid gallery
│   │   ├── PhotoModal.jsx   # Fullscreen photo modal
│   │   ├── TypedText.jsx    # Typed text animation
│   │   └── SurpriseCard.jsx # Final surprise screen
│   ├── effects/
│   │   ├── Confetti.jsx     # Falling confetti animation
│   │   ├── Balloons.jsx     # Floating balloons
│   │   └── Fireworks.jsx    # Fireworks effect
│   ├── styles/
│   │   ├── HomePage.css
│   │   ├── GiftBox.css
│   │   ├── PhotoGallery.css
│   │   ├── PhotoModal.css
│   │   └── SurpriseCard.css
│   ├── App.jsx              # Main app component
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
└── index.html
```

## Installation

1. Navigate to the project directory:
```bash
cd BirthdaySurprise
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## How to Add Your Own Photos

### Method 1: Using Local Photos

1. Add your photos to the `public/photos/` directory
2. Open `src/components/PhotoGallery.jsx`
3. Update the `photos` array with your photos:

```jsx
const photos = [
  { id: 1, src: '/photos/photo1.jpg', alt: 'Photo 1' },
  { id: 2, src: '/photos/photo2.jpg', alt: 'Photo 2' },
  { id: 3, src: '/photos/photo3.jpg', alt: 'Photo 3' },
  // Add more photos
];
```

### Method 2: Using External URLs

Replace the `src` with any image URL:

```jsx
const photos = [
  { id: 1, src: 'https://example.com/photo1.jpg', alt: 'Photo 1' },
  { id: 2, src: 'https://example.com/photo2.jpg', alt: 'Photo 2' },
];
```

## Customization

### Change the Birthday Message

Edit `src/components/HomePage.jsx`:
```jsx
<h1 className="birthday-title">
  🎉 Happy Birthday [Name] 🎉
</h1>
```

### Change the Typed Message

Edit `src/components/PhotoGallery.jsx`:
```jsx
<TypedText 
  text="Your custom message here! 💖"
  speed={50}
/>
```

### Change the Surprise Message

Edit `src/components/SurpriseCard.jsx`:
```jsx
<p className="card-message">
  Your custom message here...
</p>
```

### Customize Colors

Update gradient colors in CSS files. For example, in `src/styles/HomePage.css`:
```css
.home-page {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
}
```

### Add Background Music

1. Add your music file to `public/music/`
2. Update `src/components/SurpriseCard.jsx` to initialize and control audio

## Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist` folder.

## Deployment

### Deploy with Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts and your app will be live!

### Deploy with Netlify

1. Build the project:
```bash
npm run build
```

2. Using Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

Or drag and drop the `dist` folder to Netlify's deploy area.

### Deploy with GitHub Pages

1. Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/birthday-surprise"
```

2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Add scripts to `package.json`:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

4. Deploy:
```bash
npm run deploy
```

## Advanced Customization

### Change Animation Durations

Edit animation values in Framer Motion components:
```jsx
animate={{ opacity: [1, 1, 0] }}
transition={{ duration: 1.5 }} // Change this value
```

### Add Countdown Timer

The gift box can include a countdown. Modify `src/components/GiftBox.jsx` to add a countdown feature.

### Parallax Scrolling

Add parallax effects by using Framer Motion's scroll animations in components.

### Custom Particle Background

Replace effects with custom particle systems using Three.js or Canvas for advanced effects.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

1. Optimize images before uploading (use tools like TinyPNG)
2. Use responsive image formats
3. Lazy load images in the gallery
4. Minify CSS and JavaScript in production build

## Troubleshooting

**Images not loading:**
- Ensure images are in `public/photos/` directory
- Check file paths match exactly (case-sensitive on some systems)

**Animations stuttering:**
- Close other browser tabs to free up resources
- Update your browser to the latest version
- Disable browser extensions that might interfere

**Port 5173 already in use:**
```bash
npm run dev -- --port 3000
```

## Technologies Used

- **React** - UI framework
- **Framer Motion** - Animation library
- **Vite** - Build tool
- **CSS3** - Styling and animations
- **JavaScript ES6+** - Programming language

## License

Feel free to use and modify this project for personal use.

## Support

For issues or questions, refer to:
- [React Documentation](https://react.dev)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [Vite Documentation](https://vitejs.dev)

---

Made with ❤️ for birthdays! 🎉
