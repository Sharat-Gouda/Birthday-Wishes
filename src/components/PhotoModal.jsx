import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/PhotoModal.css';

const PhotoModal = ({ photo, onClose, allPhotos, currentIndex, onNext, onPrev }) => {
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') onNext();
    if (e.key === 'ArrowLeft') onPrev();
    if (e.key === 'Escape') onClose();
  };

  React.useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="modal-content"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.5, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          <button className="modal-close" onClick={onClose}>✕</button>

          <div className="modal-image-container">
            <motion.img
              key={photo.id}
              src={photo.src}
              alt={photo.alt}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          </div>

          <div className="modal-controls">
            {/* <button 
              className="modal-nav-btn prev"
              onClick={onPrev}
            >
              ← Prev
            </button> */}

            <div className="photo-counter">
              {currentIndex + 1} / {allPhotos.length}
            </div>
{/* 
            <button 
              className="modal-nav-btn next"
              onClick={onNext}
            >
              Next →
            </button> */}
          </div>

          <p className="modal-hint">
            Use arrow keys to navigate or ESC to close
          </p>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PhotoModal;
