'use client'
import { addDays, endOfMonth, format, isSameDay, startOfMonth } from 'date-fns'
import { useState } from 'react'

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

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="w-full max-w-2xl">
        <h2 className="text-xl font-semibold mb-4">Upcoming Events</h2>
        <div className="grid grid-cols-7 gap-2 mb-4">
          {daysInMonth.map((day) => {
            const hasEvent = events.some((event) => isSameDay(event.date, day))
            return (
              <div
                key={day.toISOString()}
                className={`p-2 text-center rounded ${
                  hasEvent ? 'bg-indigo-200' : 'bg-gray-100'
                }`}
              >
                {format(day, 'd')}
              </div>
            )
          })}
        </div>
        <ul className="space-y-2">
          {upcomingEvents.map((event) => (
            <li
              key={event.id}
              className="flex items-center justify-between bg-gray-100 p-4 rounded"
            >
              <span>{format(event.date, 'MMM d, yyyy')}</span>
              <span className="font-semibold">{event.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
