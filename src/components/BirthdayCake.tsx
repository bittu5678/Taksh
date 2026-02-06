import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

/**
 * BirthdayCake Component
 * Interactive 3D-style birthday cake with animated candles
 * Enhanced with sound effects, particle effects, and more interactions
 */

interface Candle {
  id: number;
  lit: boolean;
  color: string;
  name?: string; // Wish name for each candle
}

const BirthdayCake = () => {
  const candleColors = ['#FF6B9D', '#FFB366', '#66D9FF', '#B366FF', '#66FF9D', '#FFD166', '#FF8C66', '#8C66FF'];
  const wishNames = ['Health', 'Wealth', 'Love', 'Success', 'Happiness', 'Peace', 'Adventure', 'Growth'];
  
  const [candles, setCandles] = useState<Candle[]>(
    candleColors.slice(0, 5).map((color, index) => ({
      id: index,
      lit: true,
      color,
      name: wishNames[index]
    }))
  );
  
  const [allBlownOut, setAllBlownOut] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [wishText, setWishText] = useState('');
  const [showWishInput, setShowWishInput] = useState(false);
  const [blownCount, setBlownCount] = useState(0);
  const [showParticles, setShowParticles] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [musicPlaying, setMusicPlaying] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const blowSoundRef = useRef<HTMLAudioElement>(null);
  const candleSoundRef = useRef<HTMLAudioElement>(null);
  const victorySoundRef = useRef<HTMLAudioElement>(null);

  // Audio paths - use relative paths for public folder
  const BIRTHDAY_SONG = '/Happy_Birthday_Song_Lets_Celebrate_🎂_Kids_Sing_Along!128k.m4a';
  const BLOW_SOUND = '/blow.mp3'; // You'll need to add this file to public folder
  const CANDLE_SOUND = '/candle.mp3'; // You'll need to add this file to public folder
  const VICTORY_SOUND = '/victory.mp3'; // You'll need to add this file to public folder

  // Fallback to online sounds if local files not available
  const FALLBACK_BLOW_SOUND = 'https://assets.mixkit.co/sfx/preview/mixkit-blow-a-candle-1741.mp3';
  const FALLBACK_CANDLE_SOUND = 'https://assets.mixkit.co/sfx/preview/mixkit-magic-sparkles-3006.mp3';
  const FALLBACK_VICTORY_SOUND = 'https://assets.mixkit.co/sfx/preview/mixkit-winning-chimes-2015.mp3';
  const FALLBACK_BIRTHDAY_SONG = 'https://assets.mixkit.co/music/download/mixkit-tech-house-vibes-130.mp3';

  // Sound effects with fallback
  const playBlowSound = () => {
    try {
      if (blowSoundRef.current) {
        blowSoundRef.current.currentTime = 0;
        blowSoundRef.current.volume = 0.3;
        blowSoundRef.current.play().catch(e => {
          console.log("Local blow sound failed, using fallback:", e);
          // Play fallback sound
          const audio = new Audio(FALLBACK_BLOW_SOUND);
          audio.volume = 0.3;
          audio.play();
        });
      }
    } catch (error) {
      console.log("Blow sound error:", error);
    }
  };

  const playCandleSound = () => {
    try {
      if (candleSoundRef.current) {
        candleSoundRef.current.currentTime = 0;
        candleSoundRef.current.volume = 0.2;
        candleSoundRef.current.play().catch(e => {
          console.log("Local candle sound failed, using fallback:", e);
          // Play fallback sound
          const audio = new Audio(FALLBACK_CANDLE_SOUND);
          audio.volume = 0.2;
          audio.play();
        });
      }
    } catch (error) {
      console.log("Candle sound error:", error);
    }
  };

  const blowOutCandle = (id: number) => {
    if (!candles.find(c => c.id === id)?.lit) return;
    
    playBlowSound();
    setShowParticles(true);
    setTimeout(() => setShowParticles(false), 1000);
    
    setCandles(prev => {
      const updated = prev.map(candle =>
        candle.id === id ? { ...candle, lit: false } : candle
      );
      
      const newlyBlown = updated.filter(c => !c.lit).length;
      setBlownCount(newlyBlown);
      
      // Check if all candles are blown out
      if (updated.every(c => !c.lit)) {
        setAllBlownOut(true);
        setTimeout(() => {
          triggerMegaConfetti();
          setShowMessage(true);
          playVictorySound();
        }, 300);
      }
      
      return updated;
    });
  };

  const triggerMegaConfetti = () => {
    // Multiple confetti bursts
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 }
    });
    
    setTimeout(() => {
      confetti({
        particleCount: 100,
        angle: 60,
        spread: 55,
        origin: { x: 0 }
      });
    }, 250);
    
    setTimeout(() => {
      confetti({
        particleCount: 100,
        angle: 120,
        spread: 55,
        origin: { x: 1 }
      });
    }, 500);
  };

  const playVictorySound = () => {
    try {
      if (victorySoundRef.current) {
        victorySoundRef.current.currentTime = 0;
        victorySoundRef.current.volume = 0.5;
        victorySoundRef.current.play().catch(e => {
          console.log("Local victory sound failed, using fallback:", e);
          // Play fallback sound
          const audio = new Audio(FALLBACK_VICTORY_SOUND);
          audio.volume = 0.5;
          audio.play();
        });
      }
    } catch (error) {
      console.log("Victory sound error:", error);
    }
  };

  const relightCandles = () => {
    playCandleSound();
    setCandles(prev => prev.map(candle => ({ ...candle, lit: true })));
    setAllBlownOut(false);
    setShowMessage(false);
    setBlownCount(0);
  };

  const handleWishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (wishText.trim()) {
      // Add wish to localStorage
      const wishes = JSON.parse(localStorage.getItem('birthdayWishes') || '[]');
      wishes.push({
        text: wishText,
        date: new Date().toISOString(),
        candlesBlown: blownCount
      });
      localStorage.setItem('birthdayWishes', JSON.stringify(wishes));
      
      // Show success message
      const successMsg = document.createElement('div');
      successMsg.className = 'fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-fade-in-up';
      successMsg.innerHTML = '✨ Your wish has been saved! ✨';
      document.body.appendChild(successMsg);
      
      setTimeout(() => {
        document.body.removeChild(successMsg);
      }, 3000);
      
      setWishText('');
      setShowWishInput(false);
      
      // Play wish sound
      playCandleSound();
    }
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    // Vibrate on mobile
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (musicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => {
          console.log("Local music failed, using fallback:", e);
          // Try fallback
          audioRef.current!.src = FALLBACK_BIRTHDAY_SONG;
          audioRef.current!.play().catch(e2 => {
            console.log("Fallback music also failed:", e2);
          });
        });
      }
      setMusicPlaying(!musicPlaying);
      
      // Vibrate on mobile
      if ('vibrate' in navigator) {
        navigator.vibrate(50);
      }
    }
  };

  const addCandle = () => {
    if (candles.length < candleColors.length) {
      const newId = candles.length;
      playCandleSound();
      setCandles(prev => [
        ...prev,
        {
          id: newId,
          lit: true,
          color: candleColors[newId],
          name: wishNames[newId]
        }
      ]);
      
      // Vibrate on mobile
      if ('vibrate' in navigator) {
        navigator.vibrate(100);
      }
    }
  };

  const blowAllCandles = () => {
    if (candles.some(c => c.lit)) {
      playBlowSound();
      setShowParticles(true);
      setTimeout(() => setShowParticles(false), 1000);
      
      setCandles(prev => prev.map(candle => ({ ...candle, lit: false })));
      setBlownCount(candles.length);
      setAllBlownOut(true);
      
      setTimeout(() => {
        triggerMegaConfetti();
        setShowMessage(true);
        playVictorySound();
      }, 500);
    }
  };

  const allLit = candles.every(c => c.lit);

  return (
    <div className={`w-full max-w-2xl mx-auto p-6 rounded-3xl transition-all duration-300 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-gray-900/80 via-gray-800/80 to-gray-900/80 hover:shadow-[0_0_40px_rgba(255,107,157,0.15)]' 
        : 'bg-gradient-to-br from-pink-50/80 via-amber-50/80 to-pink-50/80 hover:shadow-[0_0_40px_rgba(255,107,157,0.2)]'
    } backdrop-blur-sm shadow-2xl border border-white/20 hover:border-white/30 transition-all duration-500`}>
      
      {/* Hidden audio elements */}
      <audio ref={audioRef} loop>
        <source src={BIRTHDAY_SONG} type="audio/mp4" />
        <source src={FALLBACK_BIRTHDAY_SONG} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
      
      <audio ref={blowSoundRef} preload="auto">
        <source src={BLOW_SOUND} type="audio/mpeg" />
        <source src={FALLBACK_BLOW_SOUND} type="audio/mpeg" />
      </audio>
      
      <audio ref={candleSoundRef} preload="auto">
        <source src={CANDLE_SOUND} type="audio/mpeg" />
        <source src={FALLBACK_CANDLE_SOUND} type="audio/mpeg" />
      </audio>
      
      <audio ref={victorySoundRef} preload="auto">
        <source src={VICTORY_SOUND} type="audio/mpeg" />
        <source src={FALLBACK_VICTORY_SOUND} type="audio/mpeg" />
      </audio>

      {/* Header with controls */}
      <div className="flex justify-between items-center mb-6">
        <div className="group">
          <h3 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-pink-600 to-orange-500 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
            🎂 Magic Birthday Cake 🎂
          </h3>
          <p className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} mt-1 transition-all duration-300 group-hover:text-gray-800 dark:group-hover:text-gray-200`}>
            {allLit ? 'Sare Candle Par Click Kro' : allBlownOut ? 'All wishes made! ✨' : `${blownCount}/${candles.length} wishes made`}
          </p>
        </div>
        
        {/* Control buttons */}
        <div className="flex gap-2">
          <motion.button
            onClick={toggleTheme}
            className="p-2 rounded-full transition-all duration-300 relative group overflow-hidden
              bg-gradient-to-br from-white/90 to-gray-100/90 dark:from-gray-800/90 dark:to-gray-900/90 
              backdrop-blur-sm shadow-lg hover:shadow-2xl hover:scale-110
              before:absolute before:inset-0 before:bg-gradient-to-br before:from-pink-500/20 before:to-orange-500/20 
              before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100
              border border-white/30 dark:border-gray-700/50 hover:border-pink-400/50"
            title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
          >
            <span className="relative z-10 text-lg transition-transform duration-300 group-hover:scale-110">
              {isDarkMode ? '☀️' : '🌙'}
            </span>
          </motion.button>
          <motion.button
            onClick={toggleMusic}
            className={`p-2 rounded-full transition-all duration-300 relative group overflow-hidden
              bg-gradient-to-br from-white/90 to-gray-100/90 dark:from-gray-800/90 dark:to-gray-900/90 
              backdrop-blur-sm shadow-lg hover:shadow-2xl hover:scale-110
              before:absolute before:inset-0 before:bg-gradient-to-br before:from-purple-500/20 before:to-pink-500/20 
              before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100
              border border-white/30 dark:border-gray-700/50 hover:border-purple-400/50 ${musicPlaying ? 'ring-2 ring-green-500 shadow-green-500/30' : ''}`}
            title={musicPlaying ? 'Pause Music' : 'Play Music'}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <span className="relative z-10 text-lg transition-transform duration-300 group-hover:scale-110">
              {musicPlaying ? '🔇' : '🎵'}
            </span>
          </motion.button>
        </div>
      </div>

      {/* Cake Container */}
      <div className="relative flex flex-col items-center">
        {/* Floating particles effect */}
        <AnimatePresence>
          {showParticles && (
            <>
              {[...Array(15)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-sm pointer-events-none"
                  initial={{ 
                    x: Math.random() * 200 - 100, 
                    y: 0, 
                    opacity: 1,
                    scale: 1 
                  }}
                  animate={{ 
                    x: Math.random() * 400 - 200,
                    y: -100,
                    opacity: 0,
                    scale: 0
                  }}
                  transition={{ 
                    duration: 1.5,
                    ease: "easeOut"
                  }}
                  style={{
                    left: '50%',
                    top: '30%',
                    color: candleColors[Math.floor(Math.random() * candleColors.length)],
                    zIndex: 100,
                    filter: 'drop-shadow(0 0 4px currentColor)'
                  }}
                >
                  {['✨', '💫', '🌟', '⭐', '💖'][Math.floor(Math.random() * 5)]}
                </motion.div>
              ))}
            </>
          )}
        </AnimatePresence>

        {/* Candles with wish labels */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-4 z-10 relative px-2">
          {candles.map((candle) => (
            <div key={candle.id} className="flex flex-col items-center group/candle">
              {/* Wish label */}
              <motion.div
                className={`text-xs font-medium mb-1 px-2 py-1 rounded-full transition-all duration-300
                  ${isDarkMode 
                    ? 'bg-gradient-to-r from-gray-800/90 to-gray-900/90 text-gray-200 group-hover/candle:text-white' 
                    : 'bg-gradient-to-r from-white/90 to-gray-100/90 text-gray-700 group-hover/candle:text-gray-900'
                  } 
                  shadow-md group-hover/candle:shadow-xl backdrop-blur-sm
                  group-hover/candle:scale-110 group-hover/candle:-translate-y-1
                  border border-white/30 dark:border-gray-700/50 group-hover/candle:border-pink-400/50`}
                animate={candle.lit ? { scale: 1 } : { scale: 0.9, opacity: 0.7 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                {candle.name}
              </motion.div>
              
              <motion.div
                className="flex flex-col items-center cursor-pointer"
                onClick={() => candle.lit && blowOutCandle(candle.id)}
                whileHover={candle.lit ? { scale: 1.15, y: -5 } : {}}
                whileTap={candle.lit ? { scale: 0.95 } : {}}
              >
                {/* Flame */}
                <AnimatePresence>
                  {candle.lit && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ 
                        scale: [1, 1.2, 1],
                        opacity: 1,
                      }}
                      exit={{ 
                        scale: 0, 
                        opacity: 0,
                        y: -20,
                        transition: { duration: 0.3 }
                      }}
                      transition={{ 
                        scale: { 
                          repeat: Infinity, 
                          duration: 0.5 + Math.random() * 0.3,
                          ease: "easeInOut"
                        }
                      }}
                      className="relative mb-1 group-hover:scale-125 group-hover:drop-shadow-[0_0_12px_rgba(255,200,0,0.8)] transition-transform duration-300"
                    >
                      {/* Outer glow */}
                      <div className="absolute inset-0 blur-md bg-orange-400/50 rounded-full w-6 h-8 -top-1 group-hover:blur-xl group-hover:bg-orange-300/60 transition-all duration-300" />
                      {/* Inner flame */}
                      <div 
                        className="w-4 h-6 rounded-full bg-gradient-to-t from-orange-500 via-yellow-400 to-yellow-200 group-hover:from-orange-400 group-hover:via-yellow-300 group-hover:to-yellow-100 transition-all duration-300"
                        style={{
                          clipPath: 'ellipse(50% 70% at 50% 70%)',
                          boxShadow: '0 0 10px rgba(255, 200, 0, 0.8), 0 0 20px rgba(255, 150, 0, 0.5)'
                        }}
                      />
                      {/* Sparkle effect */}
                      <motion.div
                        className="absolute -top-2 -right-2 text-xs"
                        animate={{ 
                          rotate: 360,
                          scale: [1, 1.5, 1]
                        }}
                        transition={{ 
                          rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                          scale: { duration: 1, repeat: Infinity }
                        }}
                      >
                        ✨
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
                
                {/* Smoke when blown out */}
                <AnimatePresence>
                  {!candle.lit && (
                    <motion.div
                      initial={{ opacity: 0.8, y: 0, x: 0 }}
                      animate={{ 
                        opacity: 0, 
                        y: -40,
                        x: Math.random() * 20 - 10
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 2 }}
                      className="absolute -top-6 text-lg pointer-events-none"
                    >
                      💨
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Candle body */}
                <motion.div
                  className="w-3 h-10 sm:w-4 sm:h-12 rounded-t-sm shadow-lg relative overflow-hidden group-hover:shadow-2xl transition-all duration-300"
                  style={{ 
                    background: `linear-gradient(to right, ${candle.color}dd, ${candle.color}, ${candle.color}dd)`,
                  }}
                  animate={candle.lit ? {} : { opacity: 0.7 }}
                  whileHover={candle.lit ? { 
                    boxShadow: `0 0 30px ${candle.color}80, inset 0 0 10px rgba(255,255,255,0.3)` 
                  } : {}}
                >
                  {/* Candle glow effect */}
                  <div className={`absolute inset-0 bg-gradient-to-t from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${candle.lit ? '' : 'hidden'}`} />
                  
                  {/* Candle drip effect */}
                  {!candle.lit && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: '8px' }}
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-4 rounded-b-full bg-gradient-to-b from-gray-600 to-gray-400 shadow-inner"
                    />
                  )}
                </motion.div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Add Candle Button */}
        {candles.length < candleColors.length && (
          <motion.button
            onClick={addCandle}
            className="mb-4 px-3 py-1 text-sm relative group overflow-hidden
              bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 
              text-white rounded-full shadow-lg hover:shadow-2xl hover:scale-105
              transition-all duration-300 backdrop-blur-sm
              before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/20 before:via-transparent before:to-white/20 
              before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10 flex items-center gap-1">
              <span className="group-hover:rotate-180 transition-transform duration-300">➕</span>
              Add Candle
            </span>
          </motion.button>
        )}

        {/* Cake layers with enhanced 3D effect */}
        <div className="relative w-full mt-2 group/cake">
          {/* Cake glow effect */}
          <motion.div
            className="absolute inset-0 rounded-2xl blur-xl opacity-20 pointer-events-none group-hover/cake:opacity-30 group-hover/cake:blur-2xl transition-all duration-500"
            animate={{
              background: allLit 
                ? 'radial-gradient(circle at 50% 30%, #ff6b9d, #ffb366, transparent)'
                : allBlownOut
                ? 'radial-gradient(circle at 50% 30%, #66d9ff, #b366ff, transparent)'
                : 'radial-gradient(circle at 50% 30%, #ffb366, #66ff9d, transparent)'
            }}
            transition={{ duration: 1 }}
          />

          {/* Top frosting with animated sprinkles */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-[85%] h-4 flex justify-around pointer-events-none">
            {[...Array(9)].map((_, i) => (
              <motion.div
                key={i}
                className="w-3 h-6 rounded-b-full bg-gradient-to-b from-pink-300 to-pink-400 shadow-lg group-hover/cake:shadow-xl group-hover/cake:scale-110 transition-all duration-300"
                animate={{ 
                  y: [0, -3, 0],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 2 + Math.random() * 2,
                  repeat: Infinity,
                  delay: i * 0.2
                }}
              />
            ))}
          </div>

          {/* Top layer with floating sprinkles */}
          <div className="w-[70%] mx-auto h-12 sm:h-14 bg-gradient-to-b from-pink-300 via-pink-400 to-pink-500 rounded-t-2xl shadow-2xl relative overflow-hidden group-hover/cake:shadow-3xl group-hover/cake:scale-105 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover/cake:via-white/40 transition-all duration-500" />
            
            {/* Animated sprinkles */}
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-xs drop-shadow-sm"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -5, 0],
                    rotate: [0, 360]
                  }}
                  transition={{
                    duration: 3 + Math.random() * 4,
                    repeat: Infinity,
                    delay: i * 0.3
                  }}
                >
                  {['🌸', '✨', '💖', '⭐', '🌟', '💫'][Math.floor(Math.random() * 6)]}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Middle layer with shimmer effect */}
          <div className="w-[85%] mx-auto h-14 sm:h-16 bg-gradient-to-b from-amber-200 via-amber-300 to-amber-400 shadow-2xl relative overflow-hidden group-hover/cake:shadow-3xl group-hover/cake:scale-[1.02] transition-all duration-500">
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
              animate={{
                x: ['0%', '100%']
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            {/* Decorative ribbon */}
            <div className="absolute top-1/2 left-0 right-0 h-3 bg-gradient-to-r from-pink-400 via-white to-pink-400 shadow-lg group-hover/cake:shadow-xl transition-all duration-300" />
            <motion.div 
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 
                bg-gradient-to-r from-rose-500 to-pink-500 rounded-full flex items-center justify-center 
                shadow-lg group-hover/cake:shadow-2xl group-hover/cake:scale-110 transition-all duration-300"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <span className="text-white text-xs group-hover/cake:scale-125 transition-transform duration-300">🎀</span>
            </motion.div>
          </div>

          {/* Bottom layer with birthday message */}
          <div className="w-full h-16 sm:h-20 bg-gradient-to-b from-rose-300 via-rose-400 to-rose-500 rounded-b-3xl shadow-2xl relative overflow-hidden group-hover/cake:shadow-3xl group-hover/cake:scale-[1.01] transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover/cake:via-white/30 transition-all duration-500" />
            
            {/* Birthday message */}
            <motion.div 
              className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 text-white font-bold text-sm sm:text-base whitespace-nowrap px-4 py-1 
                bg-gradient-to-r from-black/30 to-black/20 rounded-full backdrop-blur-sm shadow-lg
                group-hover/cake:shadow-xl group-hover/cake:scale-105 transition-all duration-300
                border border-white/20 group-hover/cake:border-white/30"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Happy Birthday Taksh Singh🎉
            </motion.div>
            
            {/* Animated bottom decorations */}
            <div className="absolute bottom-3 left-0 right-0 flex justify-around px-6 pointer-events-none">
              {['🎀', '💝', '🎁', '💖', '🎊'].map((emoji, i) => (
                <motion.span
                  key={i}
                  className="text-sm sm:text-base drop-shadow-sm group-hover/cake:drop-shadow-lg transition-all duration-300"
                  animate={{ 
                    y: [0, -5, 0],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.5
                  }}
                >
                  {emoji}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Cake stand with 3D effect */}
          <div className="w-[60%] mx-auto h-3 bg-gradient-to-b from-gray-300 via-gray-400 to-gray-500 rounded-b-lg shadow-xl group-hover/cake:shadow-2xl transition-all duration-300" />
          <div className="w-[40%] mx-auto h-4 bg-gradient-to-b from-gray-200 via-gray-300 to-gray-400 rounded-b-lg shadow-2xl group-hover/cake:shadow-3xl transition-all duration-300" />
        </div>

        {/* Wish message with animation */}
        <AnimatePresence>
          {showMessage && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute -bottom-20 left-1/2 -translate-x-1/2 text-center z-20 group"
            >
              <div className="bg-gradient-to-r from-pink-500 via-orange-500 to-pink-500 text-white px-6 py-3 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 backdrop-blur-sm border border-white/20 hover:border-white/40 group-hover:scale-105">
                <p className="text-lg font-bold group-hover:scale-105 transition-transform duration-300">
                  ✨ Your wish will come true! ✨
                </p>
                <motion.button
                  onClick={() => setShowWishInput(true)}
                  className="mt-2 px-4 py-1 bg-gradient-to-r from-white to-gray-100 text-pink-600 rounded-full text-sm font-semibold 
                    shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300
                    border border-pink-200 hover:border-pink-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Make Another Wish
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Wish input modal */}
        <AnimatePresence>
          {showWishInput && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
              onClick={() => setShowWishInput(false)}
            >
              <motion.div
                initial={{ scale: 0.8, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.8, y: 20 }}
                className={`rounded-2xl p-6 max-w-md w-full shadow-3xl hover:shadow-4xl transition-all duration-300
                  ${isDarkMode 
                    ? 'bg-gradient-to-br from-gray-900/95 via-gray-800/95 to-gray-900/95' 
                    : 'bg-gradient-to-br from-white/95 via-gray-50/95 to-white/95'
                  } 
                  border border-white/20 backdrop-blur-md`}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-center mb-4 group">
                  <div className="text-4xl mb-2 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">🎂</div>
                  <h4 className="text-xl font-bold mb-2 bg-gradient-to-r from-pink-600 to-orange-500 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                    Make a Birthday Wish!
                  </h4>
                </div>
                
                <form onSubmit={handleWishSubmit} className="space-y-4">
                  <div className="group relative">
                    <textarea
                      value={wishText}
                      onChange={(e) => setWishText(e.target.value)}
                      placeholder="What do you wish for on this special day? 🎉"
                      className="w-full h-32 p-3 rounded-lg focus:outline-none transition-all duration-300
                        bg-gradient-to-br from-white/90 to-gray-100/90 dark:from-gray-800/90 dark:to-gray-900/90
                        border border-gray-300/50 dark:border-gray-700/50 
                        group-hover:border-pink-400/50 dark:group-hover:border-pink-500/50
                        group-hover:shadow-lg backdrop-blur-sm
                        focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                      maxLength={200}
                      autoFocus
                    />
                    <div className="absolute -bottom-6 right-0 text-xs text-gray-500 dark:text-gray-400 group-hover:text-pink-500 transition-colors duration-300">
                      {wishText.length}/200 characters
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <motion.button
                      type="button"
                      onClick={() => setShowWishInput(false)}
                      className="px-4 py-2 rounded-lg transition-all duration-300
                        bg-gradient-to-br from-gray-100/90 to-gray-200/90 dark:from-gray-800/90 dark:to-gray-900/90
                        border border-gray-300/50 dark:border-gray-700/50 
                        hover:border-gray-400/50 dark:hover:border-gray-600/50
                        hover:shadow-lg backdrop-blur-sm"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Cancel
                    </motion.button>
                    <motion.button
                      type="submit"
                      className="px-4 py-2 rounded-lg transition-all duration-300 relative group overflow-hidden
                        bg-gradient-to-r from-pink-500 via-orange-500 to-pink-500 
                        text-white hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed
                        before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/20 before:via-transparent before:to-white/20 
                        before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700"
                      disabled={!wishText.trim()}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span className="relative z-10 flex items-center gap-2">
                        ✨ Make Wish
                      </span>
                    </motion.button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap justify-center gap-3 mt-8">
        <motion.button
          onClick={relightCandles}
          className="px-5 py-2 rounded-full font-semibold transition-all duration-300 relative group overflow-hidden
            bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 
            text-white shadow-lg hover:shadow-2xl hover:scale-105 backdrop-blur-sm
            before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/20 before:via-transparent before:to-white/20 
            before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700
            disabled:opacity-50 disabled:cursor-not-allowed"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={candles.every(c => c.lit)}
        >
          <span className="relative z-10 flex items-center gap-2">
            <span className="group-hover:rotate-180 transition-transform duration-300">🕯️</span>
            Relight All Candles
          </span>
        </motion.button>
        
        <motion.button
          onClick={blowAllCandles}
          className="px-5 py-2 rounded-full font-semibold transition-all duration-300 relative group overflow-hidden
            bg-gradient-to-r from-red-500 via-orange-500 to-red-500 
            text-white shadow-lg hover:shadow-2xl hover:scale-105 backdrop-blur-sm
            before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/20 before:via-transparent before:to-white/20 
            before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700
            disabled:opacity-50 disabled:cursor-not-allowed"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={candles.every(c => !c.lit)}
        >
          
        </motion.button>
        
        <motion.button
          onClick={() => setShowWishInput(true)}
          className="px-5 py-2 rounded-full font-semibold transition-all duration-300 relative group overflow-hidden
            bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 
            text-white shadow-lg hover:shadow-2xl hover:scale-105 backdrop-blur-sm
            before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/20 before:via-transparent before:to-white/20 
            before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10 flex items-center gap-2">
            <span className="group-hover:scale-125 group-hover:rotate-45 transition-transform duration-300">✨</span>
            Make a Wish
          </span>
        </motion.button>
        
        {allBlownOut && (
          <motion.button
            onClick={() => triggerMegaConfetti()}
            className="px-5 py-2 rounded-full font-semibold transition-all duration-300 relative group overflow-hidden
              bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-500 
              text-white shadow-lg hover:shadow-2xl hover:scale-105 backdrop-blur-sm
              before:absolute before:inset-0 before:bg-gradient-to-r before:from-white/20 before:via-transparent before:to-white/20 
              before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10 flex items-center gap-2">
              <span className="group-hover:scale-125 group-hover:rotate-180 transition-transform duration-300">🎆</span>
              More Confetti!
            </span>
          </motion.button>
        )}
      </div>

      {/* Stats display */}
      <div className={`mt-6 text-center text-sm transition-all duration-300 
        ${isDarkMode 
          ? 'bg-gradient-to-br from-gray-900/40 via-gray-800/40 to-gray-900/40 text-gray-300 hover:text-gray-200' 
          : 'bg-gradient-to-br from-white/50 via-pink-50/50 to-white/50 text-gray-600 hover:text-gray-800'
        } 
        backdrop-blur-sm rounded-xl p-3 shadow-lg hover:shadow-xl border border-white/20 hover:border-white/30`}>
        <div className="flex justify-center items-center gap-4 flex-wrap">
          
          
          <div className="w-px h-4 bg-gray-400/50" />
          
          
          
          <div className="w-px h-4 bg-gray-400/50" />
          
          <div className="flex items-center gap-2">
            <span className="text-lg">🎂</span>
            <span className="font-semibold"> </span>
          </div>
        </div>
        {allBlownOut && (
          <p className="mt-3 text-green-500 font-semibold animate-pulse hover:scale-105 transition-transform duration-300">
            🎉 All wishes made! Your birthday is blessed! 🎉
          </p>
        )}
        {musicPlaying && (
          <p className="mt-2 text-sm flex items-center justify-center gap-1 hover:scale-105 transition-transform duration-300">
            <span className="animate-pulse">🎵</span>
            <span className="bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent font-semibold">
              Music playing in background
            </span>
          </p>
        )}
      </div>
    </div>
  );
};

export default BirthdayCake;