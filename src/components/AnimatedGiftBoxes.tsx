import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Remove react-confetti import and use canvas-confetti instead
import confetti from 'canvas-confetti';

/**
 * AnimatedGiftBoxes Component
 * Interactive gift boxes with complete birthday site features
 */

interface Gift {
  id: number;
  emoji: string;
  message: string;
  color: string;
  ribbonColor: string;
}

const gifts: Gift[] = [
  {
    id: 1,
    emoji: '🎂',
    message: 'May the coming year shower you with happiness, love, and countless blessings 💕✨💙',
    color: 'from-pink-400 to-rose-500 dark:from-pink-600 dark:to-rose-700',
    ribbonColor: 'bg-yellow-400 dark:bg-yellow-600',
  },
  {
    id: 2,
    emoji: '⭐',
    message: 'May this year bring you💫 closer to everything you\'ve been dreaming of ✨',
    color: 'from-purple-400 to-violet-500 dark:from-purple-600 dark:to-violet-700',
    ribbonColor: 'bg-pink-400 dark:bg-pink-600',
  },
  {
    id: 3,
    emoji: '💎',
    message: 'May your life always be filled with love, warmth, and happiness 💕',
    color: 'from-cyan-400 to-blue-500 dark:from-cyan-600 dark:to-blue-700',
    ribbonColor: 'bg-rose-400 dark:bg-rose-600',
  },
  {
    id: 4,
    emoji: '🌟',
    message: 'Never stop shining you light up the world just by being you ✨',
    color: 'from-amber-400 to-orange-500 dark:from-amber-600 dark:to-orange-700',
    ribbonColor: 'bg-purple-400 dark:bg-purple-600',
  },
];

const AnimatedGiftBoxes = () => {
  // State management
  const [openedGifts, setOpenedGifts] = useState<Set<number>>(new Set());
  const [activeGift, setActiveGift] = useState<Gift | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showMemoryCard, setShowMemoryCard] = useState(false);
  const [birthdayName, setBirthdayName] = useState('');
  const [pin, setPin] = useState('');
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  
  // Refs
  const audioRef = useRef<HTMLAudioElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Video path - public folder se
  const birthdayVideo = '/istockphoto-1535126957-640_adpp_is.mp4';

  // Initialize from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const savedUnlock = localStorage.getItem('isUnlocked');
    const savedName = localStorage.getItem('birthdayName');
    
    if (savedTheme === 'dark') {
      setIsDarkTheme(true);
      document.documentElement.classList.add('dark');
    }
    
    if (savedUnlock === 'true') {
      setIsUnlocked(true);
    }
    
    if (savedName) {
      setBirthdayName(savedName);
    }
  }, []);

  // Handle video load
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.addEventListener('loadeddata', () => {
        setVideoLoaded(true);
      });
    }
  }, []);

  // Handle confetti effect
  useEffect(() => {
    if (showConfetti) {
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 }
      });
      
      const timer = setTimeout(() => {
        setShowConfetti(false);
      }, 3000);
      
      return () => clearTimeout(timer);
    }
  }, [showConfetti]);

  // Handle theme toggle
  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
    if (!isDarkTheme) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  // Handle unlock flow
  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '1234' && birthdayName.trim()) { // Default PIN for demo
      setIsUnlocked(true);
      localStorage.setItem('isUnlocked', 'true');
      localStorage.setItem('birthdayName', birthdayName);
      
      // Start background music
      if (audioRef.current) {
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
        setIsMusicPlaying(true);
      }
      
      // Start video playback
      if (videoRef.current) {
        videoRef.current.play().catch(e => console.log("Video play failed:", e));
      }
      
      // Vibrate on mobile
      if ('vibrate' in navigator) {
        navigator.vibrate([200, 100, 200]);
      }
      
      setPin('');
    } else {
      alert('Please enter valid name and PIN (1234 for demo)');
      // Vibrate for error
      if ('vibrate' in navigator) {
        navigator.vibrate([300]);
      }
    }
  };

  const handleGiftClick = (gift: Gift) => {
    if (!openedGifts.has(gift.id) && isUnlocked) {
      setOpenedGifts((prev) => new Set([...prev, gift.id]));
      setActiveGift(gift);
      
      // Trigger confetti
      setShowConfetti(true);
      
      // Mobile vibration
      if ('vibrate' in navigator) {
        navigator.vibrate(100);
      }
    } else if (!isUnlocked) {
      alert('Please unlock first!');
    }
  };

  const closeMessage = () => {
    setActiveGift(null);
  };

  // Generate memory card download
  const generateMemoryCard = () => {
    const messages = gifts
      .filter(gift => openedGifts.has(gift.id))
      .map(gift => `${gift.emoji} ${gift.message}`)
      .join('\n\n');
    
    const content = `🎉 Birthday Memory Card 🎉\n\nFor: ${birthdayName}\n\n${messages}\n\nGenerated on: ${new Date().toLocaleDateString()}\n💖`;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `birthday-memory-card-${birthdayName}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    // Show success message
    setShowMemoryCard(true);
    setTimeout(() => setShowMemoryCard(false), 3000);
    
    // Vibration
    if ('vibrate' in navigator) {
      navigator.vibrate([200, 100, 200]);
    }
  };

  // Toggle background music
  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log("Audio play failed:", e));
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  // Toggle video
  const toggleVideo = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play().catch(e => console.log("Video play failed:", e));
      } else {
        videoRef.current.pause();
      }
    }
  };

  // Lock screen (if not unlocked)
  if (!isUnlocked) {
    return (
      <div className="min-h-screen relative overflow-hidden">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            ref={videoRef}
            src={birthdayVideo}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.6)' }}
          />
          {/* Overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 to-purple-900/30 dark:from-black/50 dark:to-purple-900/50" />
        </div>

        <div className="relative z-10 min-h-screen flex items-center justify-center px-4">
          <div className="max-w-md w-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/20">
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-center"
            >
              <div className="text-6xl mb-4 animate-bounce">🔒</div>
              <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                Janmdin Surprise Mein Swagat Ba 🎂✨
              </h1>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Please enter your name and PIN to unlock the gifts
              </p>
              
              <form onSubmit={handleUnlock} className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={birthdayName}
                    onChange={(e) => setBirthdayName(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white/80 dark:bg-gray-700/80 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm"
                    required
                  />
                </div>
                <div>
                  <input
                    type="password"
                    placeholder="Enter PIN (1234 for demo)"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white/80 dark:bg-gray-700/80 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition-all hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  Unlock Surprises 🎉
                </button>
              </form>
              
              <div className="mt-6 p-4 bg-yellow-50/80 dark:bg-yellow-900/20 rounded-lg backdrop-blur-sm">
                <p className="text-sm text-yellow-700 dark:text-yellow-300">
                  💡 Demo PIN: <strong>1234</strong>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Audio element for background music */}
        <audio ref={audioRef} loop>
          <source src="https://assets.mixkit.co/music/download/mixkit-tech-house-vibes-130.mp3" type="audio/mpeg" />
        </audio>
      </div>
    );
  }

  // Main unlocked view
  return (
    <div className={`min-h-screen relative overflow-hidden transition-colors duration-300`}>
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          src={birthdayVideo}
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          style={{ filter: isDarkTheme ? 'brightness(0.4)' : 'brightness(0.7)' }}
        />
        {/* Overlay for content readability */}
        <div className={`absolute inset-0 ${
          isDarkTheme 
            ? 'bg-gradient-to-br from-gray-900/70 to-purple-900/50' 
            : 'bg-gradient-to-br from-blue-50/60 to-pink-50/50'
        }`} />
      </div>

      {/* Memory Card Download Success */}
      {showMemoryCard && (
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          className="fixed bottom-4 right-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-lg shadow-lg z-50 backdrop-blur-sm border border-white/20"
        >
          ✅ Memory card downloaded!
        </motion.div>
      )}
      
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 py-8">
        {/* Header with controls */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl p-4 sm:p-6 shadow-xl">
          <div className="text-center sm:text-left mb-4 sm:mb-0">
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              🎉 Happy Birthday {birthdayName}! 🎉
            </h1>
            <p className="text-gray-700 dark:text-gray-300 mt-2 text-sm sm:text-base">
              Your special day deserves special surprises
            </p>
          </div>
          
          {/* Control buttons */}
          <div className="flex gap-2 sm:gap-3">
            <button
              onClick={toggleTheme}
              className="p-2 sm:p-3 rounded-full bg-white/90 dark:bg-gray-800/90 shadow-lg hover:shadow-xl hover:scale-110 transition-all backdrop-blur-sm"
              title={isDarkTheme ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              <span className="text-sm sm:text-base">{isDarkTheme ? '☀️' : '🌙'}</span>
            </button>
            
            <button
              onClick={toggleMusic}
              className={`p-2 sm:p-3 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all backdrop-blur-sm ${
                isMusicPlaying 
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white ring-2 ring-green-400' 
                  : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
              }`}
              title={isMusicPlaying ? 'Pause Music' : 'Play Music'}
            >
              
            </button>
            <button
              onClick={generateMemoryCard}
              className="p-2 sm:p-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all backdrop-blur-sm"
              title="Download Memory Card"
            >
              <span className="text-sm sm:text-base">💾</span>
            </button>
          </div>
        </div>
        
        {/* Main content */}
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-xl border border-white/20">
          <h3 className="text-2xl sm:text-3xl font-bold text-purple-700 dark:text-purple-300 text-center mb-6">
            🎁 Open Your Surprise Gifts 🎁
          </h3>
          <p className="text-center text-gray-700 dark:text-gray-400 mb-8 text-sm sm:text-base">
            Click on each gift box to reveal a special message
          </p>

          {/* Gift boxes grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {gifts.map((gift) => {
              const isOpened = openedGifts.has(gift.id);

              return (
                <motion.button
                  key={gift.id}
                  onClick={() => handleGiftClick(gift)}
                  className="relative aspect-square cursor-pointer focus:outline-none group"
                  whileHover={{ scale: isOpened ? 1 : 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={isOpened}
                >
                  <AnimatePresence mode="wait">
                    {!isOpened ? (
                      <motion.div
                        key="closed"
                        className="absolute inset-0"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 0, rotate: 180 }}
                        transition={{ duration: 0.5 }}
                      >
                        {/* Gift box */}
                        <div
                          className={`absolute inset-0 bg-gradient-to-br ${gift.color} rounded-xl shadow-lg group-hover:shadow-2xl transition-all duration-300`}
                        >
                          {/* Ribbon vertical */}
                          <div
                            className={`absolute left-1/2 -translate-x-1/2 w-3 h-full ${gift.ribbonColor} group-hover:brightness-110 transition-all`}
                          />
                          {/* Ribbon horizontal */}
                          <div
                            className={`absolute top-1/2 -translate-y-1/2 w-full h-3 ${gift.ribbonColor} group-hover:brightness-110 transition-all`}
                          />
                          {/* Bow */}
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                            <motion.div
                              className="text-3xl sm:text-4xl"
                              animate={{ rotate: [0, 10, -10, 0] }}
                              transition={{ duration: 2, repeat: Infinity }}
                            >
                              🎀
                            </motion.div>
                          </div>
                        </div>

                        {/* Sparkles */}
                        <motion.div
                          className="absolute -top-2 -right-2 text-xl"
                          animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          ✨
                        </motion.div>
                        <motion.div
                          className="absolute -bottom-2 -left-2 text-lg"
                          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                        >
                          ✨
                        </motion.div>

                        {/* Hover instruction */}
                        <div className="absolute bottom-2 left-0 right-0 text-center">
                          <span className="text-xs text-white/80 bg-black/30 px-2 py-1 rounded-full backdrop-blur-sm">
                            Click to open
                          </span>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="opened"
                        className="absolute inset-0 flex items-center justify-center"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, type: 'spring' }}
                      >
                        <div className="bg-white/90 dark:bg-gray-700/90 backdrop-blur-sm rounded-xl p-4 border border-purple-300 dark:border-purple-700 shadow-lg w-full h-full flex items-center justify-center">
                          <motion.span
                            className="text-4xl sm:text-5xl"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            {gift.emoji}
                          </motion.span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>
              );
            })}
          </div>

          {/* Message modal */}
          <AnimatePresence>
            {activeGift && (
              <motion.div
                className="fixed inset-0 z-50 flex items-center justify-center px-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Backdrop */}
                <motion.div
                  className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                  onClick={closeMessage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                />

                {/* Message card */}
                <motion.div
                  className="relative bg-white/95 dark:bg-gray-800/95 backdrop-blur-md rounded-2xl p-6 sm:p-8 max-w-md w-full border border-purple-300 dark:border-purple-700 shadow-2xl"
                  initial={{ scale: 0, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 10 }}
                  transition={{ type: 'spring', damping: 15 }}
                >
                  {/* Decorative emojis */}
                  <div className="absolute -top-4 -left-4 text-3xl animate-bounce">🎉</div>
                  <div className="absolute -top-4 -right-4 text-3xl animate-bounce delay-100">🎊</div>

                  {/* Content */}
                  <div className="text-center">
                    <motion.div
                      className="text-6xl mb-4"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      {activeGift.emoji}
                    </motion.div>
                    <p className="text-lg sm:text-xl text-gray-800 dark:text-white leading-relaxed mb-6 font-medium">
                      {activeGift.message}
                    </p>
                    <button
                      onClick={closeMessage}
                      className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-semibold hover:opacity-90 hover:shadow-lg transition-all transform hover:-translate-y-0.5"
                    >
                      Thank You! 💕
                    </button>
                  </div>

                  {/* Bottom decoration */}
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-2xl">✨</div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Progress indicator */}
          <div className="mt-8 text-center">
            <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 mb-4">
              Gifts opened: {openedGifts.size} / {gifts.length}
              {openedGifts.size === gifts.length && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="ml-2 sm:ml-3 inline-block bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm"
                >
                  🎉 All gifts opened!
                </motion.span>
              )}
            </p>
            
            {/* Action buttons */}
            <div className="flex flex-wrap justify-center gap-3">
              {openedGifts.size === gifts.length && (
                <button
                  onClick={() => setOpenedGifts(new Set())}
                  className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-full text-sm hover:opacity-90 hover:shadow-lg transition-all transform hover:-translate-y-0.5"
                >
                  🔄 Reset Gifts
                </button>
              )}
              
              <button
                onClick={() => setShowConfetti(true)}
                className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-full text-sm hover:opacity-90 hover:shadow-lg transition-all transform hover:-translate-y-0.5"
              >
                🎆 More Confetti!
              </button>
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <div className="text-center mt-8 text-gray-600 dark:text-gray-400 text-sm bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl p-4">
          <p className="mb-2">Made with Vitamin for {birthdayName}'s special day</p>
          <p className="text-xs opacity-75">🎂 May your birthday be filled with joy and beautiful moments! 🎂</p>
        </div>
      </div>
      
      
    </div>
  );
};

export default AnimatedGiftBoxes;