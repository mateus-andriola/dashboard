'use client'
import React from 'react'

export function UserProfileSection() {
  const user = {
    name: 'Mateus Andriola',
    jobTitle: 'Software Engineer',
    profilePicture: 'https://github.com/mateus-andriola.png',
  }

  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg flex flex-col items-center">
      <img
        src={user.profilePicture}
        alt={user.name}
        className="w-20 h-20 rounded-full mb-4 border border-slate-700"
      />
      <h2 className="text-lg font-semibold text-white">{user.name}</h2>
      <p className="text-sm text-slate-400">{user.jobTitle}</p>
    </div>
  )
}
