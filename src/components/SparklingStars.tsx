import { motion, useAnimation } from 'framer-motion';
import { useEffect, useMemo } from 'react';

interface SparklingStarsProps {
  variant?: 'pink' | 'gold' | 'blue' | 'random';
  intensity?: 'low' | 'medium' | 'high';
  paused?: boolean;
}

const colorMap = {
  pink: 'hsl(var(--primary))',
  gold: 'hsl(var(--birthday-gold))',
  blue: 'hsl(var(--accent))',
};

const SparklingStars = ({
  variant = 'pink',
  intensity = 'medium',
  paused = false,
}: SparklingStarsProps) => {
  const controls = useAnimation();

  const starCount = useMemo(() => {
    const base = window.innerWidth < 640 ? 25 : 50;
    const multiplier = intensity === 'low' ? 0.6 : intensity === 'high' ? 1.5 : 1;
    return Math.floor(base * multiplier);
  }, [intensity]);

  useEffect(() => {
    paused ? controls.stop() : controls.start('animate');
  }, [paused]);

  const getColor = () =>
    variant === 'random'
      ? `hsl(${Math.random() * 360}, 80%, 70%)`
      : colorMap[variant];

  const stars = useMemo(
    () =>
      Array.from({ length: starCount }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() * 4 + 2,
        delay: Math.random() * 3,
        duration: Math.random() * 2 + 1,
        color: getColor(),
      })),
    [starCount, variant]
  );

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={
            paused
              ? { opacity: 0 }
              : {
                  opacity: [0, 1, 0.6, 1, 0],
                  scale: [0, 1, 0.8, 1.3, 0],
                  rotate: [0, 180, 360],
                }
          }
          transition={{
            duration: star.duration + 1,
            delay: star.delay,
            repeat: Infinity,
            repeatDelay: Math.random() * 2,
          }}
        >
          <svg viewBox="0 0 24 24" className="w-full h-full">
            <path
              d="M12 2L14.09 8.26L20.18 9.27L15.54 13.14L16.82 19.02L12 16.27L7.18 19.02L8.46 13.14L3.82 9.27L9.91 8.26L12 2Z"
              fill={star.color}
              style={{ filter: `drop-shadow(0 0 8px ${star.color})` }}
            />
          </svg>
        </motion.div>
      ))}

      {/* 🌠 Shooting Star */}
      {!paused && (
        <motion.div
          className="absolute w-32 h-[2px] bg-gradient-to-r from-transparent via-white to-transparent"
          initial={{
            x: '-10%',
            y: `${Math.random() * 60}%`,
            opacity: 0,
          }}
          animate={{
            x: '110%',
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 1.5,
            delay: Math.random() * 6 + 4,
            repeat: Infinity,
          }}
        />
      )}
    </div>
  );
};

export default SparklingStars;
