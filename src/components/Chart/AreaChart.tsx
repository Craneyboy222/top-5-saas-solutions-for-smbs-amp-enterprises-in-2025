import React from 'react';
import { Line } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';
import 'chart.js/auto';
import 'tailwindcss/tailwind.css';

interface AreaChartProps {
  data: ChartData<'line'>;
  options?: ChartOptions<'line'>;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, options }) => {
  const defaultOptions: ChartOptions<'line'> = {
    ...options,
    fill: true,
  };
  return (
    <div className="w-full max-w-lg mx-auto">
      <Line data={data} options={defaultOptions} aria-label="Area chart representation" role="img" />
    </div>
  );
};

export default AreaChart;
