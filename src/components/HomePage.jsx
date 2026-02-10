import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Confetti from '../effects/Confetti';
import Balloons from '../effects/Balloons';
import GiftBox from './GiftBox';
import '../styles/HomePage.css';

const HomePage = ({ onGiftOpen, showConfetti }) => {
  const [giftClicked, setGiftClicked] = useState(false);

  const handleGiftClick = () => {
    setGiftClicked(true);
    setTimeout(onGiftOpen, 800);
  };

  return (
    <div className="home-page">
      <Balloons />
      {showConfetti && <Confetti />}
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="home-content"
      >

        <div className="gift-container">
          <GiftBox 
            isOpening={giftClicked}
            onClick={handleGiftClick}
          />
        </div>

        <motion.p
          className="click-text"
          animate={{ y: [0, 10, 0] }}
          transition={{ 
            duration: 1.5,
            repeat: Infinity
          }}
        >
          Click the gift to open your surprise! 🎁
        </motion.p>
      </motion.div>
    </div>
  );
};

export default HomePage;
