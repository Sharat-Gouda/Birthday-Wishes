# 📸 How to Add Your Photos to the Gallery

## Quick Steps to Add Your Baby Photos

### Step 1: Save Your Photos
Your photos have been provided. You need to save them to: `public/photos/`

**File names to use:**
- `baby1.jpg` - Purple dress with headwrap
- `baby2.jpg` - White dress portrait
- `baby3.jpg` - Pink bag/purse
- `baby4.jpg` - White head wrap with pattern
- `baby5.jpg` - Light blue dress
- `baby6.jpg` (if you have another)

### Step 2: Update PhotoGallery.jsx

Replace the photos array with your actual photo paths. Change this:

```jsx
const photos = [
  { id: 1, src: 'https://via.placeholder.com/300x300/ff69b4/ffffff?text=Photo+1', alt: 'Birthday Photo 1' },
  // ... etc
];
```

To this:

```jsx
const photos = [
  { id: 1, src: '/photos/baby1.jpg', alt: 'Sweet Baby Moment 1' },
  { id: 2, src: '/photos/baby2.jpg', alt: 'Adorable Portrait' },
  { id: 3, src: '/photos/baby3.jpg', alt: 'Beautiful Smile' },
  { id: 4, src: '/photos/baby4.jpg', alt: 'Cute Moment' },
  { id: 5, src: '/photos/baby5.jpg', alt: 'Princess Time' },
];
```

### Step 3: Personalize Messages

Update the typed message in the same file (look for line ~47):

```jsx
<TypedText 
  text="You light up our lives 💖 Wishing you the happiest birthday ever!"
  speed={50}
/>
```

Change to:

```jsx
<TypedText 
  text="Sweet memories of you! Growing more beautiful each day! 💖"
  speed={50}
/>
```

### Step 4: Test

Run: `npm run dev`

Visit: `http://localhost:5173`

---

## 💡 Alternative: Use Online URLs

If you prefer not to save files locally, you can upload your photos to:
- **Free hosting:** imgur.com, imgbb.com, or cloudinary.com
- **Then use the URLs directly:**

```jsx
const photos = [
  { id: 1, src: 'https://imgur.com/your-photo-url.jpg', alt: 'Birthday Photo 1' },
];
```

---

## 🎨 Your Photos are Adorable!

The baby photos you provided are perfect for a birthday gallery! They show:
✅ Beautiful outfits and traditional dress
✅ Sweet expressions
✅ Different moments and poses
✅ Great for a celebration gallery

---

## ❓ Need Help?

Refer to:
- **QUICK_REFERENCE.md** - Quick tips
- **COMPLETE_GUIDE.md** - Detailed instructions
