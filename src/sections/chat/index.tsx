'use client'

import { type Dispatch, type SetStateAction, useEffect, useState } from 'react'

import { useVerifyProfileContext } from '@/hooks/use-verify-profile'

const defaultMessages: Message[] = [
  { sender: 'Alice', text: 'Hi there!' },
  { sender: 'Bob', text: 'How are you?' },
  { sender: 'Charlie', text: 'What’s up?' },
  { sender: 'Diana', text: 'Are you free tomorrow?' },
  { sender: 'Eve', text: 'Let’s catch up soon.' },
]

function MessageContent({ sender, text }: Message) {
  const { users, setSelectedUser } = useVerifyProfileContext()

  const handleClick = () => {
    setSelectedUser(users.find((user) => user.name === sender) || null)
  }

  return (
    <p className="mb-2">
      <strong
        onClick={handleClick}
        className="hover:cursor-pointer text-blue-600 hover:underline"
      >
        {sender}:
      </strong>
      &nbsp;
      {text}
    </p>
  )
}

const randomMessage = (
  users: User[],
  setMessages: Dispatch<SetStateAction<Message[]>>,
) => {
  const randomUser = users[Math.floor(Math.random() * users.length)]
  const randomText = `Random message from ${randomUser.name}`
  setMessages((prev) => [
    ...prev,
    { sender: randomUser.name, text: randomText },
  ])
}

function useRandomMessages() {
  const [messages, setMessages] = useState<Message[]>(defaultMessages)
  const { users } = useVerifyProfileContext()

  useEffect(() => {
    if (messages.length < 50) {
      const interval = setInterval(() => {
        randomMessage(users, setMessages)
      }, 700)

      return () => clearInterval(interval)
    }
  }, [messages])

  return { messages, setMessages }
}

export function ChatSection() {
  const { selectedUser } = useVerifyProfileContext()
  const { messages, setMessages } = useRandomMessages()
  const [messageInput, setMessageInput] = useState('')

  const sendMessage = () => {
    if (selectedUser && messageInput.trim()) {
      setMessages((prev) => [
        ...prev,
        { sender: selectedUser.name, text: messageInput.trim() },
      ])
      setMessageInput('')
    }
  }

  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg transition-transform transform">
      <div className="w-full">
        <h2 className="text-xl font-semibold text-white mb-4">Chat</h2>
        <div className="border border-slate-700 rounded p-4 h-64 overflow-y-auto bg-slate-700">
          {messages.map((msg, index) => (
            <MessageContent key={index} sender={msg.sender} text={msg.text} />
          ))}
        </div>
        <div className="mt-4 flex space-x-2">
          <input
            type="text"
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            placeholder="Type a message"
            className="flex-1 px-4 py-2 border border-slate-700 rounded bg-slate-800 text-white focus:outline-none focus:ring focus:ring-blue-500"
          />
          <button
            onClick={sendMessage}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-slate-600"
            disabled={!selectedUser}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  )
}
