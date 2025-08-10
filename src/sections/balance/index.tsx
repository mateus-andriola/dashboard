'use client'
import 'chart.js/auto'

import React from 'react'
import { Pie } from 'react-chartjs-2'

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

  const totalIncome = 7000
  const totalExpenses = 3000
  const spendingPercentage = (totalExpenses / totalIncome) * 100

  return (
    <div
      style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}
    >
      <h3>Financial Balance</h3>
      <Pie
        data={data}
        style={{ maxHeight: '200px', maxWidth: '200px', margin: '0 auto' }}
      />
      <div style={{ marginTop: '20px' }}>
        <p>Spending Distribution:</p>
        <div
          style={{
            background: '#ddd',
            borderRadius: '4px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${spendingPercentage}%`,
              background: '#f44336',
              height: '10px',
            }}
          ></div>
        </div>
        <p>{spendingPercentage.toFixed(2)}% of income spent</p>
      </div>
    </div>
  )
}
