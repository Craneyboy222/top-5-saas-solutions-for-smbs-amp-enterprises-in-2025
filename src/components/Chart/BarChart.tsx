import React from 'react';
import { Bar } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';

type BarChartProps = {
  data: ChartData<'bar'>;
  options?: ChartOptions<'bar'>;
};

export const BarChart: React.FC<BarChartProps> = ({ data, options }) => {
  return (
    <div className="p-4 bg-white shadow rounded-lg">
      <Bar data={data} options={options} />
    </div>
  );
};
