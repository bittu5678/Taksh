import { useState } from 'react';
import { triggerConfetti } from './ConfettiExplosion';

/**
 * MakeWishButton Component
 * A glowing, animated button that triggers a wish animation and confetti when clicked
 */

interface MakeWishButtonProps {
  onWish?: () => void;
}

const MakeWishButton = ({ onWish }: MakeWishButtonProps) => {
  const [isWishing, setIsWishing] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  // Handle the wish button click
  const handleWish = () => {
    setIsWishing(true);
    
    // Trigger confetti explosion!
    triggerConfetti();
    
    // Show the magical message after a brief animation
    setTimeout(() => {
      setShowMessage(true);
      if (onWish) onWish();
    }, 500);

    // Reset after 4 seconds
    setTimeout(() => {
      setIsWishing(false);
      setShowMessage(false);
    }, 4000);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* The glowing wish button */}
      <button
        onClick={handleWish}
        disabled={isWishing}
        className={`
          relative px-8 py-4 sm:px-12 sm:py-5
          text-lg sm:text-xl font-semibold
          bg-gradient-to-r from-primary to-accent
          text-primary-foreground
          rounded-full
          transition-all duration-300
          hover:scale-105 hover:shadow-2xl
          active:scale-95
          disabled:opacity-80 disabled:cursor-not-allowed
          animate-pulse-glow
          ${isWishing ? 'scale-110' : ''}
        `}
      >
        <span className="relative z-10 flex items-center gap-2">
          {isWishing ? '✨ Wish Made! ✨' : 'Make a Wish 🎂'}
        </span>
        
        {/* Glow effect overlay */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary/50 to-accent/50 blur-xl -z-10" />
      </button>

      {/* Magical wish message */}
      {showMessage && (
        <div className="text-center animate-fade-in-up">
          <p className="text-xl sm:text-2xl font-cursive text-primary">
            🌟 May all your dreams come true! 🌟
          </p>
          <div className="mt-2 text-3xl animate-sparkle">
            ✨🎁🎊🎉🎁✨
          </div>
        </div>
      )}
    </div>
  );
};

export default MakeWishButton;
