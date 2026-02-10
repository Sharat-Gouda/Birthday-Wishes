import React from 'react';
import { motion } from 'framer-motion';

const Fireworks = () => {
  const fireworks = [...Array(8)].map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 60,
  }));

  const Particle = ({ x, y }) => {
    const particles = [...Array(12)].map((_, i) => ({
      angle: (i / 12) * Math.PI * 2,
      distance: 100 + Math.random() * 50,
    }));

    return (
      <>
        {particles.map((p, idx) => (
          <motion.div
            key={idx}
            initial={{
              x: x,
              y: y,
              opacity: 1,
              scale: 1,
            }}
            animate={{
              x: x + Math.cos(p.angle) * p.distance,
              y: y + Math.sin(p.angle) * p.distance,
              opacity: 0,
              scale: 0,
            }}
            transition={{
              duration: 1.5 + Math.random() * 0.5,
              ease: 'easeOut',
            }}
            style={{
              position: 'fixed',
              fontSize: '16px',
              pointerEvents: 'none',
            }}
          >
            ✨
          </motion.div>
        ))}
      </>
    );
  };

  return (
    <div className="fireworks-container" style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 50 }}>
      {fireworks.map((fw) => (
        <motion.div
          key={fw.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: fw.id * 0.3,
            repeat: Infinity,
            repeatDelay: 2,
          }}
        >
          <Particle x={window.innerWidth * (fw.left / 100)} y={window.innerHeight * (fw.top / 100)} />
        </motion.div>
      ))}
    </div>
  );
};

export default Fireworks;
