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
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
      <h2 className="text-xl font-semibold text-white mb-4">Quick Links</h2>
      <div className="grid grid-cols-2 gap-4">
        {links.map((link) => (
          <a
            key={link.id}
            href={link.url}
            className="flex flex-col items-center justify-center bg-slate-700 p-4 rounded-lg shadow hover:bg-slate-600 transition"
          >
            <span className="text-3xl mb-2 text-white">{link.icon}</span>
            <span className="font-semibold text-slate-300">{link.label}</span>
          </a>
        ))}
      </div>
    </div>
  )
}
