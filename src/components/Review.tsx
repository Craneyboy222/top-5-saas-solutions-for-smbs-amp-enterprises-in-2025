import React from 'react';

interface ReviewProps {
  author: string;
  rating: number;
  comment: string;
  date: string;
}

const Review: React.FC<ReviewProps> = ({ author, rating, comment, date }) => {
  return (
    <div className="border rounded p-4 mb-4">
      <div className="flex justify-between items-center">
        <h5 className="font-bold text-lg">{author}</h5>
        <span className="text-yellow-500">{'★'.repeat(rating)}{'☆'.repeat(5 - rating)}</span>
      </div>
      <p className="text-gray-600">{comment}</p>
      <div className="text-sm text-gray-500 mt-2">{new Date(date).toLocaleDateString()}</div>
    </div>
  );
};

export default Review;
