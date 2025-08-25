import React from 'react';

type TimelineItemProps = {
  title: string;
  description: string;
  date: string;
};

type TimelineProps = {
  items: TimelineItemProps[];
};

export const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <div className="relative">
      <div className="border-l-2 border-gray-300 absolute h-full left-8 top-0"></div>
      {items.map((item, index) => (
        <div key={index} className="mb-8 flex items-center">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center -ml-4">
            <div className="text-white">{index + 1}</div>
          </div>
          <div className="ml-6">
            <h3 className="text-lg font-bold">{item.title}</h3>
            <p className="text-gray-500">{item.date}</p>
            <p>{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
