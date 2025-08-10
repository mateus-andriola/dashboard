'use client'
import React from 'react'

export function UserProfileSection() {
  const user = {
    name: 'Mateus Andriola',
    jobTitle: 'Software Engineer',
    profilePicture: 'https://github.com/mateus-andriola.png',
  }

  return (
    <div className="flex flex-col items-center p-6">
      <img
        src={user.profilePicture}
        alt={user.name}
        className="w-20 h-20 rounded-full mb-4"
      />
      <h2 className="text-lg font-semibold">{user.name}</h2>
      <p className="text-sm text-gray-500">{user.jobTitle}</p>
    </div>
  )
}
