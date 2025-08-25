import React from 'react';

type MetricProps = {
  label: string;
  value: number | string;
  delta?: number;
};

export const Metric: React.FC<MetricProps> = ({ label, value, delta }) => {
  return (
    <div className="p-4 bg-white shadow rounded-lg">
      <h3 className="text-lg font-semibold">{label}</h3>
      <p className="text-2xl font-bold">{value}</p>
      {delta && (
        <p className={`text-sm ${delta > 0 ? 'text-green-500' : 'text-red-500'}`}>{delta > 0 ? '+' : ''}{delta}%</p>
      )}
    </div>
  );
};
