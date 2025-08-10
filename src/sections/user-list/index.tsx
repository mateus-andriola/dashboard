'use client'
import { useCountUp } from '@/hooks'
import { useVerifyProfileContext } from '@/hooks/use-verify-profile'

export function UserList() {
  const { users } = useVerifyProfileContext()

  const usersCount = useCountUp(users.length)

  const showingUsers = users.slice(0, Math.floor(usersCount))

  return (
    <section className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg transition-transform transform">
      <h2 className="text-xl font-bold text-white mb-4">User List</h2>
      <ul className="space-y-4 max-h-64 overflow-y-auto">
        {showingUsers.map((user) => (
          <li
            key={user.id}
            className="flex items-center bg-slate-700 p-4 rounded-lg"
          >
            <img
              src={user.image}
              alt={`${user.name}'s avatar`}
              width={50}
              height={50}
              className="rounded-full border border-slate-600"
            />
            <div className="ml-4">
              <p className="text-white font-medium">{user.name}</p>
              <p className="text-slate-400 text-sm">{user.email}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
