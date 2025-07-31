
import React, { useState } from 'react';

interface InteractiveCakeProps {
  onWishMade: () => void;
}

// Candle SVG Component
const Candle: React.FC<{ lit: boolean; positionClass: string }> = ({ lit, positionClass }) => (
  <div className={`absolute w-3 h-10 bg-pink-400 rounded-t-sm ${positionClass}`}>
    {/* Wick */}
    <div className="absolute top-[-4px] left-1/2 transform -translate-x-1/2 w-0.5 h-2 bg-gray-600"></div>
    {/* Flame */}
    {lit && (
      <div 
        className="absolute top-[-16px] left-1/2 transform -translate-x-1/2 w-4 h-6 bg-yellow-400 rounded-full blur-[3px] opacity-90"
        style={{ clipPath: 'ellipse(50% 60% at 50% 100%)' }} // Flame shape
      >
        <div className="absolute inset-0 w-2 h-4 bg-orange-500 rounded-full blur-[4px] opacity-70 top-1 left-1/2 transform -translate-x-1/2"></div>
      </div>
    )}
  </div>
);

const InteractiveCake: React.FC<InteractiveCakeProps> = ({ onWishMade }) => {
  const [candlesLit, setCandlesLit] = useState(false);
  const [wishMade, setWishMade] = useState(false);

  const handleLightCandles = () => {
    setCandlesLit(true);
  };

  const handleMakeWish = () => {
    setCandlesLit(false);
    setWishMade(true);
    onWishMade(); // Trigger confetti
  };

  return (
    <section className="my-8 p-6 bg-purple-100/50 rounded-lg shadow-md flex flex-col items-center">
      <h2 className="text-2xl font-semibold text-purple-700 mb-6">Time for Cake!</h2>
      
      <div className="relative w-48 h-32 md:w-60 md:h-40 mt-5 mb-8">
        {/* Cake Layers */}
        <div className="absolute bottom-0 left-0 w-full h-1/3 bg-pink-300 rounded-md shadow-inner"></div>
        <div className="absolute bottom-[30%] left-0 w-full h-1/3 bg-purple-300 rounded-md shadow-inner"></div>
        <div className="absolute bottom-[60%] left-0 w-full h-1/3 bg-pink-200 rounded-md shadow-inner"></div>
        {/* Icing */}
        <div className="absolute top-[-10px] left-0 w-full h-6 bg-white rounded-t-lg shadow-md">
           {/* Drips */}
          <div className="absolute top-full left-[15%] w-4 h-4 bg-white rounded-bl-full rounded-br-full"></div>
          <div className="absolute top-full left-[45%] w-5 h-5 bg-white rounded-bl-full rounded-br-full"></div>
          <div className="absolute top-full left-[75%] w-4 h-4 bg-white rounded-bl-full rounded-br-full"></div>
        </div>

        {/* Candles */}
        <Candle lit={candlesLit} positionClass="top-[-30px] left-[20%]" />
        <Candle lit={candlesLit} positionClass="top-[-35px] left-[45%]" />
        <Candle lit={candlesLit} positionClass="top-[-30px] left-[70%]" />
      </div>

      {!wishMade ? (
        !candlesLit ? (
          <button
            onClick={handleLightCandles}
            className="px-6 py-3 bg-pink-500 hover:bg-pink-600 text-white font-semibold rounded-lg shadow-md transition-colors duration-300 transform hover:scale-105"
          >
            nyalainn sndrii yaa:)
          </button>
        ) : (
          <button
            onClick={handleMakeWish}
            className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white font-semibold rounded-lg shadow-md transition-colors duration-300 transform hover:scale-105"
          >
            pura pura ajaa tiup lilinyaa
          </button>
        )
      ) : (
        <p className="text-xl font-semibold text-green-600 animate-bounce">
          semoga harapan dan semuaa impian nyaa terwujud!!
        </p>
      )}
    </section>
  );
};

export default InteractiveCake;
