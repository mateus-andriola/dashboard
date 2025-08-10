'use client'
import {
  ArrowDownRight,
  ArrowUpRight,
  CheckCircle,
  DollarSign,
  Target,
  Users,
} from 'lucide-react'
import { type ComponentType, type SVGProps } from 'react'

import { useCountUp } from '@/hooks'

type KpiCardProps = {
  title: string
  metric: string
  change: string
  changeType: 'positive' | 'negative'
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

const KpiCard = ({
  title,
  metric,
  change,
  changeType,
  icon: Icon,
}: KpiCardProps) => {
  const isPositive = changeType === 'positive'
  const trendColor = isPositive ? 'text-green-500' : 'text-red-500'
  const TrendIcon = isPositive ? ArrowUpRight : ArrowDownRight
  const value = useCountUp(parseFloat(change))
  const metricValue = useCountUp(parseFloat(metric.replace(/[^0-9.-]+/g, '')))

  return (
    <div>
      {/* Card Header */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-slate-400">{title}</p>
        <div className="bg-slate-700 p-2 rounded-lg">
          <Icon className="h-6 w-6 text-slate-300" />
        </div>
      </div>

      {/* Main Metric */}
      <h2 className="text-4xl font-bold text-white mb-2">{metricValue}</h2>

      {/* Trend Information */}
      <div className="flex items-center space-x-1 text-sm">
        <TrendIcon className={`h-4 w-4 ${trendColor}`} />
        <span className={trendColor}>{value}</span>
        <span className="text-slate-500">vs last month</span>
      </div>
    </div>
  )
}

type CircularProgressProps = {
  percentage: number
  size?: number
  strokeWidth?: number
}

const CircularProgress = ({
  percentage,
  size = 100,
  strokeWidth = 10,
}: CircularProgressProps) => {
  const radius = (size - strokeWidth) / 2
  const circumference = useCountUp(2 * Math.PI * radius)
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg className="transform -rotate-90" width={size} height={size}>
        <circle
          className="text-slate-700"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className="text-blue-500"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          style={{ transition: 'stroke-dashoffset 0.5s ease-in-out' }}
        />
      </svg>
      <span className="absolute text-xl font-bold text-white">{`${percentage}%`}</span>
    </div>
  )
}

type KpiData = {
  title: string
  metric: string
  change: string
  changeType: 'positive' | 'negative'
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

// Main App component to display a dashboard of KPI cards
export function KPISection() {
  const kpiData: KpiData[] = [
    {
      title: 'Monthly Revenue',
      metric: '$45,231.89',
      change: '+20.1%',
      changeType: 'positive',
      icon: DollarSign,
    },
    {
      title: 'New Users',
      metric: '+2,350',
      change: '+180.1%',
      changeType: 'positive',
      icon: Users,
    },
    {
      title: 'Completed Tasks',
      metric: '5,789',
      change: '-12.5%',
      changeType: 'negative',
      icon: CheckCircle,
    },
  ]

  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg transition-transform transform hover:scale-[1.01]">
      <div className="grid grid-cols-2 gap-6">
        {kpiData.map((kpi, index) => (
          <KpiCard
            key={index}
            title={kpi.title}
            metric={kpi.metric}
            change={kpi.change}
            changeType={kpi.changeType}
            icon={kpi.icon}
          />
        ))}
        {/* New Card with Circular Progress */}
        <div>
          <div className="flex items-center justify-between w-full mb-4">
            <p className="text-sm font-medium text-slate-400">
              Goal Completion
            </p>
            <div className="bg-slate-700 p-2 rounded-lg">
              <Target className="h-6 w-6 text-slate-300" />
            </div>
          </div>
          <CircularProgress percentage={76} />
        </div>
      </div>
    </div>
  )
}
