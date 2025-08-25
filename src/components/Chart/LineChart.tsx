import React from 'react';
import { Line } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';

type LineChartProps = {
  data: ChartData<'line'>;
  options?: ChartOptions<'line'>;
};

export const LineChart: React.FC<LineChartProps> = ({ data, options }) => {
  return (
    <div className="p-4 bg-white shadow rounded-lg">
      <Line data={data} options={options} />
    </div>
  );
};
