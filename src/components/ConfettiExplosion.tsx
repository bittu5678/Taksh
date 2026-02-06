import { useCallback, useState } from 'react';
import confetti from 'canvas-confetti';

/**
 * ConfettiExplosion Component
 * Next-level celebration animation ✨
 */

export const triggerConfetti = (finale = false) => {
  const colors = ['#f9a8d4', '#c4b5fd', '#fcd34d', '#6ee7b7', '#fca5a5', '#93c5fd'];

  // Main burst
  confetti({
    particleCount: finale ? 200 : 120,
    spread: 90,
    startVelocity: 45,
    gravity: 0.9,
    origin: { y: 0.6 },
    colors,
  });

  // Side waves
  setTimeout(() => {
    confetti({
      particleCount: 80,
      angle: 60,
      spread: 70,
      origin: { x: 0, y: 0.6 },
      colors,
    });
  }, 200);

  setTimeout(() => {
    confetti({
      particleCount: 80,
      angle: 120,
      spread: 70,
      origin: { x: 1, y: 0.6 },
      colors,
    });
  }, 400);

  // Finale rain 🎊
  if (finale) {
    let count = 0;
    const interval = setInterval(() => {
      confetti({
        particleCount: 30,
        spread: 100,
        origin: { x: Math.random(), y: Math.random() * 0.5 },
        colors,
      });
      count++;
      if (count > 6) clearInterval(interval);
    }, 250);
  }
};

const ConfettiExplosion = () => {
  const [celebrating, setCelebrating] = useState(false);

  const handleClick = useCallback(() => {
    if (celebrating) return;

    setCelebrating(true);
    triggerConfetti(true);

    setTimeout(() => setCelebrating(false), 2000);
  }, [celebrating]);

  return (
    <button
      onClick={handleClick}
      className={`
        relative px-6 py-3 rounded-full font-semibold text-white
        bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500
        shadow-lg overflow-hidden
        ${celebrating ? 'animate-pulse scale-105' : 'hover:scale-110'}
        transition-all duration-300
      `}
    >
      🎉 Celebrate Big!

      {/* Glow ring */}
      <span className="absolute inset-0 rounded-full bg-white/20 blur-xl animate-ping" />

      {/* Floating emojis */}
      {celebrating && (
        <>
          <span className="absolute -top-2 left-4 animate-bounce">✨</span>
          <span className="absolute -top-3 right-6 animate-bounce delay-100">🎊</span>
          <span className="absolute -bottom-2 left-8 animate-bounce delay-200">🎂</span>
        </>
      )}
    </button>
  );
};

export default ConfettiExplosion;
