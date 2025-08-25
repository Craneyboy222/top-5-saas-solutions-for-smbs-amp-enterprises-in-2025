import React from 'react';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';
import clsx from 'clsx';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center space-x-4">
      <button
        onClick={handlePrevious}
        disabled={currentPage === 1}
        className={clsx(
          'p-2 rounded-full hover:bg-gray-200',
          currentPage === 1 && 'cursor-not-allowed opacity-50'
        )}
        aria-label="Previous Page"
      >
        <MdChevronLeft />
      </button>
      <span aria-live="polite">
        Page {currentPage} of {totalPages}
      </span>
      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className={clsx(
          'p-2 rounded-full hover:bg-gray-200',
          currentPage === totalPages && 'cursor-not-allowed opacity-50'
        )}
        aria-label="Next Page"
      >
        <MdChevronRight />
      </button>
    </nav>
  );
};

export default Pagination;
