import { useState, useRef, useEffect } from 'react';

interface MusicPlayerProps {
  onMusicStart?: () => void;
}

const MusicPlayer = ({ onMusicStart }: MusicPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [hasStartedOnce, setHasStartedOnce] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio('/Happy_Bday_Full_Song.m4a');
    audioRef.current.loop = true;
    audioRef.current.volume = volume;

    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }

    audioRef.current
      .play()
      .then(() => {
        if (!hasStartedOnce) {
          onMusicStart?.();
          setHasStartedOnce(true);

          setTimeout(() => {
            alert('Happy Birthday  Mango🎉😄');
          }, 400);
        }
        setIsPlaying(true);
      })
      .catch((err) => {
        console.error('Audio play error:', err);
      });
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col items-end gap-2">
      <button
        onClick={toggleMusic}
        className={`
          px-5 py-3 rounded-full
          backdrop-blur-md
          border border-primary/40
          shadow-xl
          transition-all duration-300
          hover:scale-105 active:scale-95
          flex items-center gap-2
          text-sm sm:text-base
          bg-card/90 dark:bg-black/60
          ${isPlaying ? 'animate-pulse' : ''}
        `}
      >
        <span className="text-xl">🎵</span>
        <span className="font-medium">
          {isPlaying ? 'Pause Music' : 'Play Music'}
        </span>
        <span>{isPlaying ? '⏸️' : '▶️'}</span>
      </button>

      {isPlaying && (
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
          className="w-28 cursor-pointer"
        />
      )}
    </div>
  );
};

export default MusicPlayer;
