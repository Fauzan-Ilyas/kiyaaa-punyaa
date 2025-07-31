
import React from 'react';

interface WishCardProps {
  author: string;
  message: string;
}

const WishCard: React.FC<WishCardProps> = ({ author, message }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1 h-full flex flex-col">
      <p className="text-gray-700 italic mb-3 flex-grow">"{message}"</p>
      <p className="text-sm font-semibold text-pink-600 text-right">- {author}</p>
    </div>
  );
};

export default WishCard;
