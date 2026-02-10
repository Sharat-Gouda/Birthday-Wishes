import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TypedText = ({ text, speed = 50 }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayedText(text.substring(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  return (
    <motion.p
      className="typed-text"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      style={{
        fontSize: '1.2rem',
        fontWeight: '500',
        color: '#ff69b4',
        margin: '1rem 0',
        minHeight: '2.5rem'
      }}
    >
      {displayedText}
      <span style={{ 
        animation: 'blink 1s infinite',
        marginLeft: '4px'
      }}>|</span>
    </motion.p>
  );
};

export default TypedText;
