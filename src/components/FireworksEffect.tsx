import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * FireworksEffect Component
 * Creates beautiful firework explosions across the screen
 */

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  angle: number;
  velocity: number;
}

interface Firework {
  id: number;
  x: number;
  y: number;
  color: string;
  particles: Particle[];
}

const colors = [
  'hsl(var(--primary))',
  'hsl(var(--accent))',
  '#FFD700', // Gold
  '#FF69B4', // Hot Pink
  '#00CED1', // Dark Turquoise
  '#FF6347', // Tomato
  '#9370DB', // Medium Purple
];

const FireworksEffect = () => {
  const [fireworks, setFireworks] = useState<Firework[]>([]);

  useEffect(() => {
    const createFirework = () => {
      const particleCount = 12;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const x = Math.random() * 80 + 10; // 10-90% of screen width
      const y = Math.random() * 50 + 10; // 10-60% of screen height

      const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => ({
        id: i,
        x: 0,
        y: 0,
        color,
        angle: (360 / particleCount) * i,
        velocity: Math.random() * 50 + 80,
      }));

      const newFirework: Firework = {
        id: Date.now() + Math.random(),
        x,
        y,
        color,
        particles,
      };

      setFireworks((prev) => [...prev, newFirework]);

      // Remove firework after animation
      setTimeout(() => {
        setFireworks((prev) => prev.filter((f) => f.id !== newFirework.id));
      }, 2000);
    };

    // Create initial fireworks
    setTimeout(createFirework, 500);
    setTimeout(createFirework, 1200);
    setTimeout(createFirework, 2000);

    // Create fireworks periodically
    const interval = setInterval(() => {
      createFirework();
      // Sometimes create multiple fireworks
      if (Math.random() > 0.6) {
        setTimeout(createFirework, 300);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-5">
      <AnimatePresence>
        {fireworks.map((firework) => (
          <div
            key={firework.id}
            className="absolute"
            style={{
              left: `${firework.x}%`,
              top: `${firework.y}%`,
            }}
          >
            {/* Firework particles */}
            {firework.particles.map((particle) => (
              <motion.div
                key={particle.id}
                className="absolute w-2 h-2 rounded-full"
                style={{
                  backgroundColor: particle.color,
                  boxShadow: `0 0 10px ${particle.color}, 0 0 20px ${particle.color}`,
                }}
                initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
                animate={{
                  x: Math.cos((particle.angle * Math.PI) / 180) * particle.velocity,
                  y: Math.sin((particle.angle * Math.PI) / 180) * particle.velocity,
                  opacity: 0,
                  scale: 0,
                }}
                transition={{
                  duration: 1.5,
                  ease: 'easeOut',
                }}
              />
            ))}

            {/* Center burst */}
            <motion.div
              className="absolute w-4 h-4 rounded-full -translate-x-1/2 -translate-y-1/2"
              style={{
                backgroundColor: firework.color,
                boxShadow: `0 0 30px ${firework.color}, 0 0 60px ${firework.color}`,
              }}
              initial={{ opacity: 1, scale: 0 }}
              animate={{ opacity: 0, scale: 2 }}
              transition={{ duration: 0.5 }}
            />

            {/* Sparkle trails */}
            {Array.from({ length: 8 }, (_, i) => (
              <motion.div
                key={`trail-${i}`}
                className="absolute w-1 h-1 rounded-full bg-white"
                style={{
                  boxShadow: '0 0 5px white, 0 0 10px white',
                }}
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{
                  x: Math.cos(((360 / 8) * i * Math.PI) / 180) * (Math.random() * 30 + 40),
                  y: Math.sin(((360 / 8) * i * Math.PI) / 180) * (Math.random() * 30 + 40),
                  opacity: 0,
                }}
                transition={{
                  duration: 0.8,
                  delay: 0.1,
                  ease: 'easeOut',
                }}
              />
            ))}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default FireworksEffect;
