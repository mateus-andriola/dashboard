'use client'
import { useVerifyProfileContext } from '@/hooks/use-verify-profile'

export function SelectedUserSection() {
  const { selectedUser } = useVerifyProfileContext()

  if (!selectedUser) {
    return (
      <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg text-center">
        <p className="text-slate-400">No user selected</p>
      </div>
    )
  }

  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg">
      <h2 className="text-xl font-semibold text-white mb-4">Selected User</h2>
      <p className="text-slate-400">
        <strong className="text-white">Name:</strong> {selectedUser.name}
      </p>
      <p className="text-slate-400">
        <strong className="text-white">Email:</strong>{' '}
        {selectedUser.email || 'N/A'}
      </p>
      <p className="text-slate-400">
        <strong className="text-white">Image:</strong>{' '}
        <img
          src={selectedUser.image}
          alt={selectedUser.name}
          width={50}
          className="rounded-full border border-slate-700"
        />
      </p>
      <h3 className="text-lg font-semibold text-white mt-6">Chat Metrics</h3>
      <ul className="text-slate-400 space-y-2 mt-2">
        <li>
          <strong className="text-white">Total Messages:</strong>{' '}
          {Math.floor(Math.random() * 1000)}
        </li>
        <li>
          <strong className="text-white">Active Chats:</strong>{' '}
          {Math.floor(Math.random() * 100)}
        </li>
        <li>
          <strong className="text-white">Response Rate:</strong>{' '}
          {Math.floor(Math.random() * 100)}%
        </li>
      </ul>
    </div>
  )
}
