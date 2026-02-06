/**
 * Birthday Wishes Page
 * A beautiful, animated birthday celebration page with:
 * - Soft pastel color theme
 * - Floating balloon animations
 * - Background music with play button
 * - Heartfelt birthday message
 * - Glowing "Make a Wish" button with confetti
 * - Birthday countdown timer
 * - Photo gallery
 * - Guest book for visitors
 */

import FloatingBalloons from '../components/FloatingBalloons';
import BirthdayMessage from '../components/BirthdayMessage';
import MakeWishButton from '../components/MakeWishButton';
import MusicPlayer from '../components/MusicPlayer';
import BirthdayCountdown from '../components/BirthdayCountdown';
import PhotoGallery from '../components/PhotoGallery';
import BirthdayCake from '../components/BirthdayCake';
import SparklingStars from '../components/SparklingStars';
import FireworksEffect from '../components/FireworksEffect';
import AnimatedGiftBoxes from '../components/AnimatedGiftBoxes';

// The birthday person's name - dynamically used in the message
const BIRTHDAY_NAME = "Taksh Singh";

// Set the birthday date (Month is 0-indexed: 0 = January, 11 = December)
// Birthday: February 2nd, 2002
const BIRTHDAY_DATE = new Date(2002, 1, 7); // 7 February 2002


const Index = () => {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-background via-secondary to-accent/30">
      {/* Sparkling stars background */}
      <SparklingStars />
      
      {/* Fireworks effect */}
      <FireworksEffect />
      
      {/* Floating balloon decorations */}
      <FloatingBalloons />

      {/* Music player button */}
      <MusicPlayer />

      {/* Main content container */}
      <main className="relative z-10 min-h-screen flex flex-col items-center py-12 px-4">
        
        {/* Hero Section with Main Heading */}
        <header className="text-center mb-8 sm:mb-12 opacity-0 animate-fade-in-up">
          {/* Party emoji decorations */}
          <div className="text-3xl sm:text-4xl mb-4 space-x-2">
            <span className="inline-block animate-float-balloon">🎊</span>
            <span className="inline-block animate-float-balloon-alt">🎉</span>
            <span className="inline-block animate-float-balloon">🎊</span>
          </div>

          {/* Main birthday heading */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold font-display text-foreground mb-4 drop-shadow-lg">
            Happy Birthday
            <span className="text-5xl sm:text-7xl md:text-8xl inline-block ml-2 animate-sparkle">
              🎉
            </span>
          </h1>

          {/* Birthday person's name */}
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-cursive text-primary drop-shadow-md opacity-0 animate-fade-in-up-delay-1">
            {BIRTHDAY_NAME}
          </h2>

          {/* Decorative line */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="h-px w-16 sm:w-24 bg-gradient-to-r from-transparent to-primary/50" />
            <span className="text-2xl">🎁</span>
            <div className="h-px w-16 sm:w-24 bg-gradient-to-l from-transparent to-primary/50" />
          </div>
        </header>

        {/* Birthday Countdown Section */}
        <section className="w-full max-w-md mb-10 opacity-0 animate-fade-in-up-delay-1">
          <BirthdayCountdown birthdayDate={BIRTHDAY_DATE} />
        </section>

        {/* Birthday Message Section */}
        <section className="w-full mb-10 sm:mb-12">
          <BirthdayMessage name={BIRTHDAY_NAME} />
        </section>

        {/* Make a Wish Button Section */}
        <section className="mb-12 sm:mb-16 opacity-0 animate-fade-in-up-delay-3">
          <MakeWishButton />
        </section>

        {/* Interactive Birthday Cake Section */}
        <section className="w-full max-w-lg mb-12 sm:mb-16 p-6 bg-card/60 backdrop-blur-sm rounded-3xl border border-primary/20 shadow-xl opacity-0 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
          <BirthdayCake />
        </section>

        {/* Photo Gallery Section */}
        <section className="w-full mb-12 sm:mb-16 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <PhotoGallery />
        </section>

        {/* Animated Gift Boxes Section */}
        <section className="w-full mb-12 sm:mb-16 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
          <AnimatedGiftBoxes />
        </section>

        {/* Footer with additional decoration */}
        <footer className="mt-8 sm:mt-12 text-center opacity-0 animate-fade-in-up" style={{ animationDelay: '1.2s' }}>
          <div className="text-3xl sm:text-4xl space-x-1">
            <span className="animate-float-balloon">🎈</span>
            <span className="animate-sparkle">🎂</span>
            <span className="animate-float-balloon-alt">🎈</span>
            <span className="animate-sparkle">🎁</span>
            <span className="animate-float-balloon">🎈</span>
          </div>
          <p className="mt-4 text-sm sm:text-base text-muted-foreground font-display">
            Made with Bittu Rao for your special day
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Index;