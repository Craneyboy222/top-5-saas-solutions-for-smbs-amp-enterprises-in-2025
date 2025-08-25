import React from 'react';

const Spinner: React.FC = () => {
  return (
    <div role="status" className="flex justify-center items-center">
      <svg
        className="animate-spin -ml-1 mr-3 h-5 w-5 text-blue-600"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        ></circle>
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8v1.5a6.5 6.5 0 000 13V20a8 8 0 01-8-8z"
        ></path>
      </svg>
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default Spinner;
