import React from 'react';
import classNames from 'classnames';

interface AlertProps {
  type: 'success' | 'warning' | 'error' | 'info';
  message: string;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  return (
    <div
      role="alert"
      className={classNames('border-l-4 p-4', {
        'bg-green-100 border-green-500 text-green-700': type === 'success',
        'bg-yellow-100 border-yellow-500 text-yellow-700': type === 'warning',
        'bg-red-100 border-red-500 text-red-700': type === 'error',
        'bg-blue-100 border-blue-500 text-blue-700': type === 'info',
      })}
    >
      <div className="flex justify-between">
        <span>{message}</span>
        {onClose && <button onClick={onClose} aria-label="Close alert">&times;</button>}
      </div>
    </div>
  );
};

export default Alert;
