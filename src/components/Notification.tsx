import React from 'react';

interface NotificationProps {
  title: string;
  message: string;
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, message, onClose }) => {
  return (
    <div className="fixed top-4 right-4 bg-white shadow-md rounded-lg p-4">
      <div className="flex justify-between items-center">
        <div>
          <h4 className="font-bold">{title}</h4>
          <p>{message}</p>
        </div>
        <button onClick={onClose} aria-label="Close notification">&times;</button>
      </div>
    </div>
  );
};

export default Notification;
