import React from 'react';

export const Stats: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="p-4 bg-white shadow rounded-lg">
        <h3 className="text-lg font-semibold">Users</h3>
        <p className="text-2xl font-bold">1,234</p>
      </div>
      <div className="p-4 bg-white shadow rounded-lg">
        <h3 className="text-lg font-semibold">Reviews</h3>
        <p className="text-2xl font-bold">567</p>
      </div>
      <div className="p-4 bg-white shadow rounded-lg">
        <h3 className="text-lg font-semibold">SaaS Solutions</h3>
        <p className="text-2xl font-bold">89</p>
      </div>
      <div className="p-4 bg-white shadow rounded-lg">
        <h3 className="text-lg font-semibold">Comparisons</h3>
        <p className="text-2xl font-bold">34</p>
      </div>
    </div>
  );
};
