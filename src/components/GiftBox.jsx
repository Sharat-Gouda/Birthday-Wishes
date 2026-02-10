import React, { useState } from 'react';
import { motion } from 'framer-motion';
import '../styles/GiftBox.css';

const GiftBox = ({ isOpening, onClick }) => {
  const handleClick = () => {
    // Play pop sound
    const audio = new Audio('data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAAB9AAACABAAZGF0YQIAAAAAAA==');
    audio.play().catch(() => {});
    onClick();
  };

  const boxVariants = {
    initial: { scale: 1, rotateZ: 0 },
    hover: { scale: 1.1 },
    opening: {
      rotateZ: [0, -5, 5, -5, 0],
      y: [0, -20, 0],
    }
  };

  const lidVariants = {
    initial: { rotateX: 0, y: 0 },
    opening: {
      rotateX: 180,
      y: -60,
      transition: { duration: 0.8, ease: 'easeInOut' }
    }
  };

  const ribbonVariants = {
    initial: { scaleY: 1 },
    opening: {
      scaleY: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <motion.div
      className="gift-box-wrapper"
      variants={boxVariants}
      initial="initial"
      whileHover={!isOpening ? "hover" : {}}
      animate={isOpening ? "opening" : "initial"}
      onClick={!isOpening ? handleClick : null}
      style={{ cursor: !isOpening ? 'pointer' : 'default' }}
    >
      <div className="gift-box-container">
        {/* Main Box */}
        <motion.div
          className="gift-box"
          animate={isOpening ? { 
            rotateY: 360,
            opacity: [1, 1, 0]
          } : {}}
          transition={{ duration: 1 }}
        >
          <div className="box-face front"></div>
          <div className="box-face back"></div>
          <div className="box-face right"></div>
          <div className="box-face left"></div>
          <div className="box-face top"></div>
          <div className="box-face bottom"></div>
        </motion.div>

        {/* Lid */}
        <motion.div
          className="gift-lid"
          variants={lidVariants}
          initial="initial"
          animate={isOpening ? "opening" : "initial"}
        >
          <div className="lid-face front"></div>
          <div className="lid-face back"></div>
          <div className="lid-face right"></div>
          <div className="lid-face left"></div>
          <div className="lid-face top"></div>
        </motion.div>

        {/* Ribbon */}
        <motion.div
          className="ribbon"
          variants={ribbonVariants}
          initial="initial"
          animate={isOpening ? "opening" : "initial"}
        >
          <div className="ribbon-horizontal"></div>
          <div className="ribbon-vertical"></div>
        </motion.div>

        {/* Bow */}
        <motion.div
          className="bow"
          animate={isOpening ? { 
            rotate: 360,
            scale: 0
          } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="bow-left"></div>
          <div className="bow-right"></div>
          <div className="bow-center"></div>
        </motion.div>

        {/* Gift content that pops out */}
        {isOpening && (
          <>
            <motion.div
              className="confetti-piece"
              initial={{ x: 0, y: 0 }}
              animate={{ x: -60, y: -100, rotate: 360, opacity: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              ✨
            </motion.div>
            <motion.div
              className="confetti-piece"
              initial={{ x: 0, y: 0 }}
              animate={{ x: 60, y: -100, rotate: -360, opacity: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              💖
            </motion.div>
          </>
        )}
      </div>

      {!isOpening && (
        <p className="gift-text">Click Me! 🎁</p>
      )}
    </motion.div>
  );
};

export default GiftBox;
