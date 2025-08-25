import React from 'react';
import { Pie } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';
import 'chart.js/auto';
import 'tailwindcss/tailwind.css';

interface PieChartProps {
  data: ChartData<'pie'>;
  options?: ChartOptions<'pie'>;
}

const PieChart: React.FC<PieChartProps> = ({ data, options }) => {
  return (
    <div className="w-full max-w-lg mx-auto">
      <Pie data={data} options={options} aria-label="Pie chart representation" role="img" />
    </div>
  );
};

export default PieChart;
