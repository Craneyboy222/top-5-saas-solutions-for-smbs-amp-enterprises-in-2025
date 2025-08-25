import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

type ChartProps = {
  data: any;
  options?: any;
};

const Chart: React.FC<ChartProps> = ({ data, options }) => {
  return <Line data={data} options={options} aria-label="Data Chart" />;
};

export default Chart;