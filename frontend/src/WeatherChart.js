import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  CategoryScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  Title,
  CategoryScale,
  Tooltip,
  Legend
);

const WeatherChart = ({ weatherData }) => {
  const weatherChartData = {
    labels: weatherData.days, // Array of days
    datasets: [
      {
        label: "Temperature (°C)",
        data: weatherData.temperature, // Array of temperatures
        fill: false,
        borderColor: "rgba(75,192,192,1)",
        backgroundColor: "rgba(75,192,192,0.4)",
        tension: 0.3,
      },
    ],
  };

  const weatherChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
    },
  };

  return (
    <div className="weather-chart">
      <h3>Weekly Temperature Trend</h3>
      <Line data={weatherChartData} options={weatherChartOptions} />
    </div>
  );
};

export default WeatherChart;
