import React from 'react';

interface RatingProps {
  rating: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ rating, onRate }) => {
  const [hoverRating, setHoverRating] = React.useState(0);

  const handleMouseEnter = (index: number) => {
    setHoverRating(index);
  };

  const handleMouseLeave = () => {
    setHoverRating(0);
  };

  const handleRate = (index: number) => {
    onRate(index);
  };

  return (
    <div className="flex">
      {[1, 2, 3, 4, 5].map((index) => (
        <span
          key={index}
          onMouseEnter={() => handleMouseEnter(index)}
          onMouseLeave={handleMouseLeave}
          onClick={() => handleRate(index)}
          className={`cursor-pointer ${index <= (hoverRating || rating) ? 'text-yellow-500' : 'text-gray-300'}`}
          aria-label={`Rate ${index}`}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default Rating;