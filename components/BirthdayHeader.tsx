
import React from 'react';

interface BirthdayHeaderProps {
  name: string;
}

const BirthdayHeader: React.FC<BirthdayHeaderProps> = ({ name }) => {
  return (
    <header className="mb-6">
      <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 mb-2">
        Happy Birthday!
      </h1>
      <p className="text-2xl md:text-3xl text-purple-700 font-semibold">
        To {name}
      </p>
      <p className="text-md text-pink-600 italic mt-2">Wishing you a day as lovely as you are!</p>
    </header>
  );
};

export default BirthdayHeader;
