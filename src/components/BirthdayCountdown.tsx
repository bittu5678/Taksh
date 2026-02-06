import { useState, useEffect } from 'react';

/**
 * BirthdayCountdown Component
 * Shows countdown to the birthday or days since if already passed
 */

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface BirthdayCountdownProps {
  birthdayDate: Date; // The birthday date (month and day matter)
}

const BirthdayCountdown = ({ birthdayDate }: BirthdayCountdownProps) => {
  const [timeData, setTimeData] = useState<{
    timeLeft: TimeLeft;
    isBirthdayToday: boolean;
    isPast: boolean;
  }>({
    timeLeft: { days: 0, hours: 0, minutes: 0, seconds: 0 },
    isBirthdayToday: false,
    isPast: false,
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const currentYear = now.getFullYear();
      
      // Set birthday to this year
      let nextBirthday = new Date(
        currentYear,
        birthdayDate.getMonth(),
        birthdayDate.getDate()
      );

      // Check if birthday is today
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const birthdayThisYear = new Date(currentYear, birthdayDate.getMonth(), birthdayDate.getDate());
      
      if (today.getTime() === birthdayThisYear.getTime()) {
        setTimeData({
          timeLeft: { days: 0, hours: 0, minutes: 0, seconds: 0 },
          isBirthdayToday: true,
          isPast: false,
        });
        return;
      }

      // If birthday has passed this year, use next year
      if (nextBirthday < now) {
        nextBirthday = new Date(
          currentYear + 1,
          birthdayDate.getMonth(),
          birthdayDate.getDate()
        );
      }

      const difference = nextBirthday.getTime() - now.getTime();

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeData({
        timeLeft: { days, hours, minutes, seconds },
        isBirthdayToday: false,
        isPast: false,
      });
    };

    calculateTime();
    const timer = setInterval(calculateTime, 1000);

    return () => clearInterval(timer);
  }, [birthdayDate]);

  const { timeLeft, isBirthdayToday } = timeData;

  // Birthday is today!
  if (isBirthdayToday) {
    return (
      <div className="text-center p-6 bg-card/80 backdrop-blur-sm rounded-2xl border border-primary/30 shadow-lg">
        <div className="text-4xl mb-2 animate-sparkle">🎂</div>
        <h3 className="text-2xl font-cursive text-primary mb-2">
          It's Birthday Time!
        </h3>
        <p className="text-muted-foreground font-display">
          The celebration is happening NOW! 🎉
        </p>
      </div>
    );
  }

  return (
    <div className="text-center p-6 bg-card/80 backdrop-blur-sm rounded-2xl border border-primary/30 shadow-lg">
      <h3 className="text-xl font-cursive text-primary mb-4">
        ⏰Your Birthday Time
      </h3>
      
      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        {/* Days */}
        <div className="flex flex-col items-center">
          <div className="text-2xl sm:text-4xl font-bold text-foreground bg-secondary/50 rounded-xl px-3 py-2 sm:px-4 sm:py-3 min-w-[60px] sm:min-w-[80px]">
            {timeLeft.days}
          </div>
          <span className="text-xs sm:text-sm text-muted-foreground mt-1 font-display">Days</span>
        </div>

        {/* Hours */}
        <div className="flex flex-col items-center">
          <div className="text-2xl sm:text-4xl font-bold text-foreground bg-secondary/50 rounded-xl px-3 py-2 sm:px-4 sm:py-3 min-w-[60px] sm:min-w-[80px]">
            {String(timeLeft.hours).padStart(2, '0')}
          </div>
          <span className="text-xs sm:text-sm text-muted-foreground mt-1 font-display">Hours</span>
        </div>

        {/* Minutes */}
        <div className="flex flex-col items-center">
          <div className="text-2xl sm:text-4xl font-bold text-foreground bg-secondary/50 rounded-xl px-3 py-2 sm:px-4 sm:py-3 min-w-[60px] sm:min-w-[80px]">
            {String(timeLeft.minutes).padStart(2, '0')}
          </div>
          <span className="text-xs sm:text-sm text-muted-foreground mt-1 font-display">Mins</span>
        </div>

        {/* Seconds */}
        <div className="flex flex-col items-center">
          <div className="text-2xl sm:text-4xl font-bold text-foreground bg-secondary/50 rounded-xl px-3 py-2 sm:px-4 sm:py-3 min-w-[60px] sm:min-w-[80px] animate-pulse">
            {String(timeLeft.seconds).padStart(2, '0')}
          </div>
          <span className="text-xs sm:text-sm text-muted-foreground mt-1 font-display">Secs</span>
        </div>
      </div>

      <div className="mt-4 text-2xl space-x-1">
        <span className="animate-float-balloon">🎈</span>
        <span className="animate-sparkle">✨</span>
        <span className="animate-float-balloon-alt">🎈</span>
      </div>
    </div>
  );
};

export default BirthdayCountdown;
