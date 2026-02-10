import React from 'react';
import { motion } from 'framer-motion';

const Confetti = () => {
  const confettiPieces = [...Array(50)].map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 0.5,
    duration: 2.5 + Math.random() * 1,
    emoji: ['🎉', '🎊', '🎈', '✨', '💫', '⭐', '🌟'][Math.floor(Math.random() * 7)],
  }));

  return (
    <div className="confetti-container" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 100 }}>
      {confettiPieces.map((piece) => (
        <motion.div
          key={piece.id}
          className="confetti-piece"
          initial={{
            x: `${piece.left}vw`,
            y: -20,
            opacity: 1,
            rotate: 0,
            scale: 1,
          }}
          animate={{
            y: `${window.innerHeight + 20}px`,
            rotate: 360 * (Math.random() > 0.5 ? 1 : -1),
            scale: 0,
            opacity: 0,
          }}
          transition={{
            duration: piece.duration,
            delay: piece.delay,
            ease: 'easeInQuad',
          }}
          style={{
            position: 'fixed',
            fontSize: '24px',
            left: 0,
          }}
        >
          {piece.emoji}
        </motion.div>
      ))}
    </div>
  );
};

export default Confetti;
