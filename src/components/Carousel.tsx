import React from 'react';
import { useState } from 'react';

interface CarouselProps {
  images: string[];
}

const Carousel: React.FC<CarouselProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  return (
    <div className="relative">
      <img src={images[currentIndex]} alt="carousel image" className="w-full h-auto" />
      <button onClick={handlePrev} className="absolute left-0 top-1/2">Prev</button>
      <button onClick={handleNext} className="absolute right-0 top-1/2">Next</button>
    </div>
  );
};

export default Carousel;