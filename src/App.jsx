import React, { useState } from 'react';
import HomePage from './components/HomePage';
import PhotoGallery from './components/PhotoGallery';
import SurpriseCard from './components/SurpriseCard';
import './App.css';

function App() {
  const [screen, setScreen] = useState('home');
  const [showConfetti, setShowConfetti] = useState(false);

  const handleGiftOpen = () => {
    setShowConfetti(true);
    setTimeout(() => {
      setScreen('gallery');
    }, 1500);
  };

  const handleReplay = () => {
    setScreen('home');
    setShowConfetti(false);
  };

  return (
    <div className="app-container">
      {screen === 'home' && (
        <HomePage 
          onGiftOpen={handleGiftOpen}
          showConfetti={showConfetti}
        />
      )}
      {screen === 'gallery' && (
        <PhotoGallery 
          onComplete={() => setScreen('surprise')}
        />
      )}
      {screen === 'surprise' && (
        <SurpriseCard 
          onReplay={handleReplay}
        />
      )}
    </div>
  );
}

export default App;
