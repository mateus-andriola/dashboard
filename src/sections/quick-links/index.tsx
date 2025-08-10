'use client'

type QuickLink = {
  id: string
  label: string
  icon: string
  url: string
}

export function QuickLinks() {
  const links: QuickLink[] = [
    {
      id: '1',
      label: 'Create New Report',
      icon: '📄',
      url: '/reports/new',
    },
    {
      id: '2',
      label: 'View Profile',
      icon: '👤',
      url: '/profile',
    },
    {
      id: '3',
      label: 'Settings',
      icon: '⚙️',
      url: '/settings',
    },
    {
      id: '4',
      label: 'Help Center',
      icon: '❓',
      url: '/help',
    },
  ]

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="w-full max-w-2xl">
        <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
        <div className="grid grid-cols-2 gap-4">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.url}
              className="flex flex-col items-center justify-center bg-gray-100 p-4 rounded shadow hover:bg-gray-200"
            >
              <span className="text-3xl mb-2">{link.icon}</span>
              <span className="font-semibold text-gray-900">{link.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
