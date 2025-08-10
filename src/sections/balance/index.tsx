'use client'
import 'chart.js/auto'

import React from 'react'
import { Pie } from 'react-chartjs-2'

import { useCountUp } from '@/hooks'

export function BalanceSection() {
  const data = {
    labels: ['Income', 'Expenses'],
    datasets: [
      {
        data: [7000, 3000],
        backgroundColor: ['#4caf50', '#f44336'],
        hoverBackgroundColor: ['#66bb6a', '#e57373'],
      },
    ],
  }

  const totalIncome = useCountUp(7000)
  const totalExpenses = useCountUp(3000)
  const spendingPercentage = (totalExpenses / totalIncome) * 100

  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg transition-transform transform">
      <div className="w-full">
        <h2 className="text-xl font-semibold text-white mb-4">
          Financial Balance
        </h2>
        <Pie
          data={data}
          style={{ maxHeight: '200px', maxWidth: '200px', margin: '0 auto' }}
        />
        <div className="mt-4">
          <p className="text-slate-300">Spending Distribution:</p>
          <div className="bg-slate-700 rounded overflow-hidden">
            <div
              style={{ width: `${spendingPercentage}%` }}
              className="bg-red-500 h-2"
            ></div>
          </div>
          <p className="mt-2 text-slate-300">
            {spendingPercentage.toFixed(2)}% of income spent
          </p>
        </div>
      </div>
    </div>
  )
}
