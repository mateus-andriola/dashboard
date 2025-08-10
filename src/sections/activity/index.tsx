'use client'
import {
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
} from 'chart.js'
import { Line } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
)

const data = {
  labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
  datasets: [
    {
      label: 'Sales',
      data: [30, 45, 60, 50, 70, 90, 100],
      borderColor: '#4F46E5',
      backgroundColor: 'rgba(79, 70, 229, 0.2)',
      tension: 0.4,
    },
  ],
}

const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
      labels: {
        color: '#374151',
      },
    },
    title: {
      display: true,
      text: 'Sales per Day',
      color: '#374151',
    },
  },
} as const

export function Activity() {
  const isDataAvailable = data.datasets[0].data.length > 0

  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg transition-transform transform">
      <div className="w-full max-w-4xl mt-8">
        <h2 className="text-xl font-semibold text-white mb-4">Sales per Day</h2>
        {isDataAvailable ? (
          <Line data={data} options={options} />
        ) : (
          <p className="text-red-500">
            No data available to display the chart.
          </p>
        )}
      </div>
    </div>
  )
}
