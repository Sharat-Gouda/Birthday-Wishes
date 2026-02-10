import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Fireworks from '../effects/Fireworks';
import '../styles/SurpriseCard.css';

const SurpriseCard = ({ onReplay }) => {
  const [musicPlaying, setMusicPlaying] = useState(false);

  const handleMusicToggle = () => {
    setMusicPlaying(!musicPlaying);
    // In a real app, control audio playback here
  };

  return (
    <div className="surprise-card-container">
      <Fireworks />

      <motion.div
        className="surprise-card"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="card-content">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="card-emoji"
          >
            💝
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="card-title"
          >
            You're Amazing!
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="card-message"
          >
            Thank you for being such an incredible presence in our lives.
            Your kindness, laughter, and love make every day brighter.
            We're so lucky to celebrate you today! 🌟
          </motion.p>

          <motion.div
            className="heart-rain"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            {[...Array(15)].map((_, i) => (
              <motion.span
                key={i}
                animate={{
                  y: [0, 500],
                  opacity: [1, 0],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  delay: i * 0.1,
                  repeat: Infinity,
                }}
                style={{
                  position: 'absolute',
                  left: `${Math.random() * 100}%`,
                  fontSize: `${12 + Math.random() * 20}px`,
                }}
              >
                💖
              </motion.span>
            ))}
          </motion.div>

          <motion.div
            className="card-buttons"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            <button 
              className="music-btn"
              onClick={handleMusicToggle}
            >
              {musicPlaying ? '🔊 Music On' : '🔇 Music Off'}
            </button>

            <button 
              className="replay-btn"
              onClick={onReplay}
            >
              🎁 Replay Surprise
            </button>
          </motion.div>
        </div>

        {/* Decorative sparkles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`sparkle-${i}`}
            className="sparkle"
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              delay: Math.random() * 2,
              repeat: Infinity,
            }}
            style={{
              position: 'absolute',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          >
            ✨
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default SurpriseCard;
