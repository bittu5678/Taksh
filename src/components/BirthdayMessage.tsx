import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';

interface BirthdayMessageProps {
  name: string;
}

const messageLines = [
  `🎉 Happy Birthday Mere Pyare  Bhai 🎂💙

Aaj ka din bahut hi special hai kyunki aaj mere sabse cute, smart aur loving little brother ka birthday hai 🥰
Tumhari smile sabko khush kar deti hai aur tumhari presence se ghar hamesha positive rehta hai ✨

Bhagwan kare tumhari life ka har saal khushiyon se bhara ho,
har dream poora ho, har goal achieve karo aur hamesha aise hi chamakte raho 🌟
Tumhe duniya ki saari success, pyaar aur magic mile ❤️

Love you always, mere chhote superstar! 🚀🎁
Enjoy your day to the fullest 🎉🥳`,
];

const BirthdayMessage = ({ name }: BirthdayMessageProps) => {
  const [visibleLines, setVisibleLines] = useState(0);
  const [musicOn, setMusicOn] = useState(true);
  const [completed, setCompleted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // 🎵 Happy Birthday Music (instrumental)
  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio('/sounds/happy-birthday.mp3');
      audioRef.current.loop = true;
      audioRef.current.volume = 0;
    }

    const audio = audioRef.current;

    if (musicOn) {
      audio.play();
      let vol = 0;
      const fadeIn = setInterval(() => {
        vol += 0.05;
        audio.volume = Math.min(vol, 0.4);
        if (vol >= 0.4) clearInterval(fadeIn);
      }, 100);
    } else {
      let vol = audio.volume;
      const fadeOut = setInterval(() => {
        vol -= 0.05;
        audio.volume = Math.max(vol, 0);
        if (vol <= 0) {
          audio.pause();
          clearInterval(fadeOut);
        }
      }, 100);
    }

    return () => {};
  }, [musicOn]);

  // ⌨️ Typewriter reveal
  useEffect(() => {
    if (visibleLines < messageLines.length) {
      const timer = setTimeout(() => {
        setVisibleLines((v) => v + 1);
      }, 2000);
      return () => clearTimeout(timer);
    } else if (!completed) {
      setCompleted(true);

      // 🎉 Final mega celebration
      confetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#f472b6', '#c084fc', '#fcd34d', '#fb7185'],
      });
    }
  }, [visibleLines, completed]);

  const replayMessage = () => {
    setVisibleLines(0);
    setCompleted(false);
  };

  return (
    <div className="max-w-2xl mx-auto text-center px-4 relative">
      {/* Floating ambient emojis */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <span className="absolute left-8 top-10 animate-float">💖</span>
        <span className="absolute right-10 top-20 animate-float delay-200">✨</span>
        <span className="absolute left-1/2 bottom-8 animate-float delay-400">🌸</span>
      </div>

      {/* Cake */}
      <div className="text-6xl mb-6 animate-bounce">🎂</div>

      {/* Music toggle */}
      <button
        onClick={() => setMusicOn(!musicOn)}
        className="absolute top-2 right-4 text-sm underline opacity-80"
      >
       
      </button>

      {/* Message card */}
      <div className="bg-card/80 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-2xl border border-primary/20 relative z-10">
        <p className="text-lg sm:text-xl mb-4">
          Dear{' '}
          <span className="font-cursive text-3xl text-primary font-bold animate-heartbeat animate-glow">
            {name}
          </span>
          <span className="ml-1 animate-blink">|</span>
        </p>

        {messageLines.slice(0, visibleLines).map((line, i) => (
          <p
            key={i}
            className="text-base sm:text-lg italic text-muted-foreground mb-4 animate-fade-in-up"
          >
            {line}
          </p>
        ))}

        {completed && (
          <>
            <p className="text-xl sm:text-2xl font-cursive text-primary mt-6 animate-fade-in">
              With all my love and warmest wishes 💕
            </p>

            {/* Sparkles */}
            <div className="mt-6 text-2xl space-x-2">
              {['🌸', '🎀', '💝', '🎀', '🌸'].map((e, i) => (
                <span
                  key={i}
                  className="animate-sparkle"
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  {e}
                </span>
              ))}
            </div>

            {/* Replay */}
            <button
              onClick={replayMessage}
              className="mt-6 px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white font-semibold hover:scale-105 transition"
            >
              🔁 Read Again
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default BirthdayMessage;
