"use client";

import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip
} from "chart.js";
import { Bar, Line, Pie } from "react-chartjs-2";
import { GlassCard } from "@/components/ui/GlassCard";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
);

interface SalesChartProps {
  title: string;
  labels: string[];
  data: number[];
  type?: "line" | "bar" | "pie";
}

export function SalesChart({ title, labels, data, type = "line" }: SalesChartProps) {
  const palette = ["#7BA8C7", "#A8C7A8", "#C9B6E5", "#F5F0E8", "#E8E8E8", "#6F95B5", "#90B490"];
  const chartData = {
    labels,
    datasets: [
      {
        label: title,
        data,
        borderColor: "#7BA8C7",
        backgroundColor: type === "pie" ? palette : "rgba(123, 168, 199, 0.35)",
        fill: true,
        tension: 0.35,
        borderWidth: 2
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        labels: {
          color: "#64748b"
        }
      }
    },
    scales:
      type === "pie"
        ? undefined
        : {
            x: {
              ticks: { color: "#64748b" },
              grid: { color: "rgba(255,255,255,0.08)" }
            },
            y: {
              ticks: { color: "#64748b" },
              grid: { color: "rgba(255,255,255,0.08)" }
            }
          }
  };

  return (
    <GlassCard title={title}>
      <div className="h-[320px]">
        {type === "bar" ? <Bar data={chartData} options={options} /> : null}
        {type === "line" ? <Line data={chartData} options={options} /> : null}
        {type === "pie" ? <Pie data={chartData} options={options} /> : null}
      </div>
    </GlassCard>
  );
}
