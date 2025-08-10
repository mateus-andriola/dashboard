'use client'
import { useVerifyProfileContext } from '@/hooks/use-verify-profile'

export function UserList() {
  const { users } = useVerifyProfileContext()

  return (
    <section>
      <h2>User List</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <img
              src={user.image}
              alt={`${user.name}'s avatar`}
              width={50}
              height={50}
            />
            <div>
              <p>{user.name}</p>
              <p>{user.email}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
