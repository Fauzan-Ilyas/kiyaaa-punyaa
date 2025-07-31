import React, { useState, useEffect, useRef } from "react";
import BirthdayHeader from "./components/BirthdayHeader";
import SpecialMessage from "./components/SpecialMessage";
import InteractiveCake from "./components/InteractiveCake";
import GallerySection from "./components/GallerySection";
import Footer from "./components/Footer";
import AnimatedConfetti from "./components/AnimatedConfetti";
import "./index.css"; // jangan lupa path-nya sesuaiin kalau beda folder

const App: React.FC = () => {
  const [showConfetti, setShowConfetti] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const triggerConfetti = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 5000);
  };

  useEffect(() => {
    triggerConfetti();

    const tryPlayAudio = () => {
      if (audioRef.current) {
        audioRef.current.muted = isMuted;
        audioRef.current.play().catch(() => {
          console.warn("audio autoplay dicekal, tunggu klik user");
        });
      }
    };

    tryPlayAudio();
    document.addEventListener("click", tryPlayAudio, { once: true });

    return () => {
      document.removeEventListener("click", tryPlayAudio);
    };
  }, []);

  const toggleMute = () => {
    if (audioRef.current) {
      const newMuteState = !isMuted;
      audioRef.current.muted = newMuteState;
      setIsMuted(newMuteState);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* background music */}
      <audio ref={audioRef} loop preload="auto" muted={isMuted}>
        <source src="/audio/happy-birthday.mp3" type="audio/mpeg" />
        your browser does not support the audio element.
      </audio>

      {/* mute/unmute button */}
      <button
        onClick={toggleMute}
        className={`audio-button ${!isMuted ? "playing" : ""}`}
        title={isMuted ? "unmute" : "mute"}
      >
        {isMuted ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M16.5 12c0-.83-.67-1.5-1.5-1.5h-1.17l-.58-.59C12.67 9.36 12.34 9 12 9H9c-.83 0-1.5.67-1.5 1.5v3c0 .83.67 1.5 1.5 1.5h3c.34 0 .67-.36.75-.91l.58-.59H15c.83 0 1.5-.67 1.5-1.5z" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
                     2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 
                     2.09C13.09 3.81 14.76 3 16.5 3
                     19.58 3 22 5.42 22 8.5c0 3.78-3.4 
                     6.86-8.55 11.54L12 21.35z"
            />
          </svg>
        )}
      </button>

      {showConfetti && <AnimatedConfetti />}

      <div className="container mx-auto max-w-3xl bg-white/80 backdrop-blur-md shadow-2xl rounded-xl p-6 md:p-10 text-center space-y-8 z-10">
        <BirthdayHeader name="Someone Truly Special" />

        <div className="relative w-full max-w-xs mx-auto my-6">
          {/* gambar utama */}
          <img
            src="./images/kiyaaaa.png"
            alt="Celebration"
            className="rounded-full shadow-lg border-4 border-pink-300 animate-subtle-pulse"
          />

          {/* gambar kecil kotak */}
          <img
            src="./images/kiyaaaa1.jpg"
            alt="mini 1"
            className="mini-image style-1"
            style={{ top: "-20px", left: "-20px" }}
          />
          <img
            src="./images/kiyaaaa2.jpg"
            alt="mini 2"
            className="mini-image style-2"
            style={{ top: "0", right: "-25px" }}
          />
          <img
            src="./images/kiyaaaa3.jpg"
            alt="mini 3"
            className="mini-image style-3"
            style={{ bottom: "-20px", left: "10px" }}
          />
        </div>

        <SpecialMessage />
        <InteractiveCake onWishMade={triggerConfetti} />
        <GallerySection />
        <Footer />
      </div>

      {[...Array(5)].map((_, i) => (
        <Heart key={i} delay={i * 0.5} />
      ))}
    </div>
  );
};

const Heart: React.FC<{ delay: number }> = ({ delay }) => {
  const randomX = Math.random() * 80 + 10;
  const randomY = Math.random() * 80 + 10;
  const randomSize = Math.random() * 20 + 20;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="text-pink-400/70 absolute animate-float"
      style={{
        width: `${randomSize}px`,
        height: `${randomSize}px`,
        left: `${randomX}%`,
        top: `${randomY}%`,
        animationDelay: `${delay}s`,
        zIndex: 0,
      }}
    >
      <path
        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 
               2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 
               2.09C13.09 3.81 14.76 3 16.5 3 
               19.58 3 22 5.42 22 8.5c0 3.78-3.4 
               6.86-8.55 11.54L12 21.35z"
      />
    </svg>
  );
};

export default App;
