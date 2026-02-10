import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import PhotoModal from './PhotoModal';
import TypedText from './TypedText';
import '../styles/PhotoGallery.css';

const PhotoGallery = ({ onComplete }) => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [autoSlideshow, setAutoSlideshow] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Your beautiful baby photos
  const photos = [
    { id: 1, src: '/photos/baby1.jpeg', alt: 'Sweet Baby Moment 1' },
    { id: 2, src: '/photos/baby2.jpeg', alt: 'Adorable Portrait' },
    { id: 3, src: '/photos/baby3.jpeg', alt: 'Beautiful Smile' },
    { id: 4, src: '/photos/baby4.jpeg', alt: 'Cute Moment' },
    { id: 5, src: '/photos/baby5.jpeg', alt: 'Princess Time' },
    { id: 6, src: '/photos/baby6.jpeg', alt: 'Special Memory' },
  ];

  useEffect(() => {
    if (!autoSlideshow) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % photos.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [autoSlideshow, photos.length]);

  const handleNextPhoto = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const handlePrevPhoto = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  return (
    <div className="photo-gallery">
        <motion.h1 
          className="birthday-title"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ 
            duration: 0.8,
            delay: 0.2
          }}
        >
        🎉 Happy Birthday 🎉 <br/>
            <span>DEVIKA</span>
        </motion.h1>


      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="gallery-header"
      >
        <h2>A Journey of Beautiful Moments 💫</h2>
        <TypedText 
          text="Sweet memories of growing up! You bring so much joy and happiness! 💖"
          speed={50}
        />
      </motion.div>

      
      <div className="photos-grid">
        {photos.map((photo, index) => (
          <motion.div
            key={photo.id}
            className="photo-item"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 20px 40px rgba(255, 105, 180, 0.4)'
            }}
            onClick={() => setSelectedPhoto(photo)}
          >
            <img src={photo.src} alt={photo.alt} />
            <div className="photo-overlay">
              <span>Click to expand images</span>
            </div>
          </motion.div>
        ))}
      </div>
      <br />
      <br />

      <motion.div
        className="gallery-controls"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <button 
          className={`slideshow-btn ${autoSlideshow ? 'active' : ''}`}
          onClick={() => setAutoSlideshow(!autoSlideshow)}
        >
          {/* {autoSlideshow ? '⏸ Pause' : '▶ Slideshow'} */}
        </button>
        <button 
          className="complete-btn"
          onClick={onComplete}
        >
          Next →
        </button>
      </motion.div>


      {selectedPhoto && (
        <PhotoModal 
          photo={selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
          allPhotos={photos}
          currentIndex={photos.findIndex(p => p.id === selectedPhoto.id)}
          onNext={handleNextPhoto}
          onPrev={handlePrevPhoto}
        />
      )}
    </div>
  );
};

export default PhotoGallery;
