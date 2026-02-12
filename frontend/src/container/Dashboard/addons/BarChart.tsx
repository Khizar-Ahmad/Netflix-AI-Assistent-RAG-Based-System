import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions, // Import ChartOptions type
} from "chart.js";
import { Bar } from "react-chartjs-2";

// Register the necessary components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

// Define chart data
const data = {
  labels: ["Jan", "Feb", "Mar",'Apr','May'],
  datasets: [
    {
      label: "Income",
      data: [4000, 3000, 5000,3000,4300],
      backgroundColor: "rgba(75, 192, 192, 0.6)",
    },
    {
      label: "Expenses",
      data: [2400, 2210, 2800,2000,3500],
      backgroundColor: "rgba(255, 99, 132, 0.6)",
    },
  ],
};

// ✅ Explicitly define the type of options
const options: ChartOptions<"bar"> = {
  responsive: true,
  plugins: {
    legend: {
      position: "top",
    },
  },
};

const ExpenseChart = () => (
  <div className="w-1/2 h-[50vh]">
    <Bar data={data} options={options} />
  </div>
);

export default ExpenseChart;
