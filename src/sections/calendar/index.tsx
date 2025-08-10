'use client'
import { addDays, endOfMonth, format, isSameDay, startOfMonth } from 'date-fns'
import { useState } from 'react'

import { useCountUp } from '@/hooks'

type Event = {
  id: string
  date: Date
  title: string
}

export function Calendar() {
  const [events] = useState<Event[]>([
    { id: '1', date: new Date(), title: 'Team Meeting' },
    { id: '2', date: addDays(new Date(), 3), title: 'Project Deadline' },
    { id: '3', date: addDays(new Date(), 7), title: 'Client Presentation' },
  ])

  const today = new Date()
  const startDate = startOfMonth(today)
  const endDate = endOfMonth(today)
  const daysInMonth = Array.from({ length: endDate.getDate() }, (_, i) =>
    addDays(startDate, i),
  )

  const upcomingEvents = events.filter((event) => event.date >= today)

  const eventsLength = useCountUp(upcomingEvents.length)

  const showingEvents = upcomingEvents.slice(0, Math.floor(eventsLength))

  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg transition-transform transform">
      <div className="w-full">
        <h2 className="text-xl font-semibold text-white mb-4">
          Upcoming Events
        </h2>
        <div className="grid grid-cols-7 gap-2 mb-4">
          {daysInMonth.map((day) => {
            const hasEvent = events.some((event) => isSameDay(event.date, day))
            return (
              <div
                key={day.toISOString()}
                className={`p-2 text-center rounded ${
                  hasEvent
                    ? 'bg-blue-500 text-white'
                    : 'bg-slate-700 text-slate-300'
                }`}
              >
                {format(day, 'd')}
              </div>
            )
          })}
        </div>
        <ul className="space-y-2">
          {showingEvents.map((event) => (
            <li
              key={event.id}
              className="flex items-center justify-between bg-slate-700 p-4 rounded border border-slate-600"
            >
              <span className="text-slate-300">
                {format(event.date, 'MMM d, yyyy')}
              </span>
              <span className="font-semibold text-blue-500">{event.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
