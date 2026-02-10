import React from 'react';
import { motion } from 'framer-motion';

const Balloons = () => {
  const balloons = [...Array(8)].map((_, i) => ({
    id: i,
    left: (i / 8) * 100,
    color: ['#ff69b4', '#ffb6c1', '#ff1493', '#ffc0cb', '#ff69b4', '#ff1493', '#ffb6c1', '#ffc0cb'][i],
    duration: 4 + Math.random() * 2,
  }));

  return (
    <div className="balloons-container" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}>
      {balloons.map((balloon) => (
        <motion.div
          key={balloon.id}
          className="balloon"
          animate={{
            y: [-20, -window.innerHeight - 100],
            x: [-30 + Math.sin(balloon.id) * 50, 30 + Math.sin(balloon.id) * 50],
          }}
          transition={{
            duration: balloon.duration,
            repeat: Infinity,
            repeatType: 'loop',
            ease: 'easeInOut',
          }}
          style={{
            position: 'fixed',
            left: `${balloon.left}%`,
            top: '100%',
            fontSize: '40px',
          }}
        >
          🎈
        </motion.div>
      ))}
    </div>
  );
};

export default Balloons;
