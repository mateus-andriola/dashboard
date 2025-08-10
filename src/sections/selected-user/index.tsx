'use client'
import { useVerifyProfileContext } from '@/hooks/use-verify-profile'

export function SelectedUserSection() {
  const { selectedUser } = useVerifyProfileContext()

  if (!selectedUser) {
    return <p>No user selected</p>
  }

  return (
    <div>
      <h2>Selected User</h2>
      <p>
        <strong>Name:</strong> {selectedUser.name}
      </p>
      <p>
        <strong>Email:</strong> {selectedUser.email || 'N/A'}
      </p>
      <p>
        <strong>Image:</strong>{' '}
        <img src={selectedUser.image} alt={selectedUser.name} width={50} />
      </p>
      <h3>Chat Metrics</h3>
      <ul>
        <li>
          <strong>Total Messages:</strong> {Math.floor(Math.random() * 1000)}
        </li>
        <li>
          <strong>Active Chats:</strong> {Math.floor(Math.random() * 100)}
        </li>
        <li>
          <strong>Response Rate:</strong> {Math.floor(Math.random() * 100)}%
        </li>
      </ul>
    </div>
  )
}
