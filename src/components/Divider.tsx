import React from 'react';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
}

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal' }) => {
  return (
    <div
      role="separator"
      className={orientation === 'horizontal' ? 'border-t my-4' : 'border-l mx-4 h-full'}
    ></div>
  );
};

export default Divider;
