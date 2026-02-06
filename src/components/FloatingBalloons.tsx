import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

interface FloatingBalloonsProps {
  wishMade?: boolean;
}

const FloatingBalloons = ({ wishMade = false }: FloatingBalloonsProps) => {
  const balloons = ['🎈', '🎈', '🎈', '🎈', '🎈', '🎈'];
  const mangoes = Array.from({ length: 18 });

  const [showPopup, setShowPopup] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // 🎆 Fireworks on wish
  useEffect(() => {
    if (wishMade) {
      setShowPopup(true);

      const interval = setInterval(() => {
        confetti({
          particleCount: 80,
          spread: 120,
          startVelocity: 40,
          origin: {
            x: Math.random(),
            y: Math.random() * 0.4,
          },
          colors: ['#facc15', '#f472b6', '#a855f7', '#22d3ee'],
        });
      }, 700);

      setTimeout(() => clearInterval(interval), 4500);
    }
  }, [wishMade]);

  return (
    <>
      {/* 🌙 Embedded CSS */}
      <style>{`
        body {
          background: ${darkMode
            ? 'radial-gradient(circle at top, #0f172a, #020617)'
            : 'linear-gradient(to bottom, #fff7ed, #fde68a)'};
          transition: background 0.6s ease;
        }

        @keyframes float {
          0% { transform: translateY(0); opacity: 0 }
          10% { opacity: 0.9 }
          100% { transform: translateY(-120vh); opacity: 0 }
        }

        .float { animation: float 15s linear infinite }
        .float-slow { animation: float 20s linear infinite }

        @keyframes mangoRain {
          0% { transform: translateY(0) rotate(0deg) }
          100% { transform: translateY(120vh) rotate(360deg) }
        }

        .mango-rain {
          animation: mangoRain 3.8s linear forwards;
        }

        @keyframes popup {
          0% { transform: scale(0); opacity: 0 }
          100% { transform: scale(1); opacity: 1 }
        }

        .popup {
          animation: popup 0.6s ease-out;
        }
      `}</style>

      {/* 🌙 Dark / Light Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="fixed top-4 left-4 z-50 bg-white/80 backdrop-blur px-3 py-1 rounded-full text-sm shadow"
      >
        {darkMode ? '🌞 Light' : '🌙 Dark'}
      </button>

      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">

        {/* 🎈 Balloons */}
        {balloons.map((b, i) => (
          <span
            key={i}
            className={`absolute bottom-0 text-4xl ${i % 2 ? 'float-slow' : 'float'}`}
            style={{
              left: `${10 + i * 12}%`,
              animationDelay: `${i * 0.6}s`,
            }}
          >
            {b}
          </span>
        ))}

        {/* 🥭 Floating Mango */}
        <span className="absolute bottom-0 left-1/4 text-5xl float">🥭</span>
        <span className="absolute bottom-0 right-1/3 text-6xl float-slow">🥭</span>

        {/* 🥭 Mango Rain */}
        {wishMade &&
          mangoes.map((_, i) => (
            <span
              key={i}
              className="absolute top-[-40px] text-3xl mango-rain"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 1.5}s`,
              }}
            >
              🥭
            </span>
          ))}
      </div>

      {/* 🐶 HAPPY BIRTHDAY KUTTA POPUP */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="popup bg-white rounded-3xl p-6 text-center shadow-2xl max-w-sm">
            <div className="text-6xl mb-2">🐶🎂</div>
            <h2 className="text-2xl font-bold text-pink-600">
              Happy Birthday Kutta 😄
            </h2>
            <p className="mt-2 text-lg">Always smile 😊💖</p>

            <button
              onClick={() => setShowPopup(false)}
              className="mt-4 px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 text-white"
            >
              🎉 OK
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default FloatingBalloons;
