import React from 'react';
import { AiOutlineLoading3Quarters } from 'react-icons/ai';

const Loading: React.FC = () => (
  <div role="status" aria-label="Loading" className="flex justify-center items-center">
    <AiOutlineLoading3Quarters className="animate-spin text-xl" />
    <span className="sr-only">Loading...</span>
  </div>
);

export default Loading;