'use client'
import {
  createContext,
  type PropsWithChildren,
  useContext,
  useState,
} from 'react'

const users: User[] = [
  {
    id: '1',
    name: 'Alice',
    email: 'alice@example.com',
    image: 'https://avatar.iran.liara.run/public/girl',
  },
  {
    id: '2',
    name: 'Bob',
    email: 'bob@example.com',
    image: 'https://avatar.iran.liara.run/public/boy',
  },
  {
    id: '3',
    name: 'Charlie',
    email: 'charlie@example.com',
    image: 'https://avatar.iran.liara.run/public/boy',
  },
  {
    id: '4',
    name: 'Diana',
    email: 'diana@example.com',
    image: 'https://avatar.iran.liara.run/public/girl',
  },
  {
    id: '5',
    name: 'Eve',
    email: 'eve@example.com',
    image: 'https://avatar.iran.liara.run/public/girl',
  },
]

type VerifyProfileContextType = {
  users: User[]
  selectedUser: User | null
  setSelectedUser: (user: User | null) => void
}

const VerifyProfileContext = createContext<VerifyProfileContextType>(
  {} as VerifyProfileContextType,
)

export const useVerifyProfileContext = () => useContext(VerifyProfileContext)

export const VerifyProfileProvider = ({ children }: PropsWithChildren) => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null)

  return (
    <VerifyProfileContext.Provider
      value={{ users, selectedUser, setSelectedUser }}
    >
      {children}
    </VerifyProfileContext.Provider>
  )
}
