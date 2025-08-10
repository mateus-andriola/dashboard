'use client'
import { useState } from 'react'

type NewsItem = {
  id: string
  avatar: string
  title: string
  description: string
  timestamp: string
}

export function NewsFeed() {
  const [news] = useState<NewsItem[]>([
    {
      id: '1',
      avatar: 'https://via.placeholder.com/40',
      title: 'Product X was added to stock',
      description: 'Product X is now available in the inventory.',
      timestamp: '2 hours ago',
    },
    {
      id: '2',
      avatar: 'https://via.placeholder.com/40',
      title: 'User Y completed a task',
      description: 'User Y has finished the task "Update Documentation."',
      timestamp: '5 hours ago',
    },
    {
      id: '3',
      avatar: 'https://via.placeholder.com/40',
      title: 'New Feature Released',
      description: 'The new analytics dashboard is now live.',
      timestamp: '1 day ago',
    },
  ])

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="w-full max-w-2xl">
        <h2 className="text-xl font-semibold mb-4">Recent Updates</h2>
        <ul className="space-y-4">
          {news.map((item) => (
            <li
              key={item.id}
              className="flex items-start bg-gray-100 p-4 rounded shadow"
            >
              <img
                src={item.avatar}
                alt="Avatar"
                className="w-10 h-10 rounded-full mr-4"
              />
              <div>
                <h3 className="font-bold text-gray-900">{item.title}</h3>
                <p className="text-gray-700">{item.description}</p>
                <span className="text-sm text-gray-500">{item.timestamp}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
