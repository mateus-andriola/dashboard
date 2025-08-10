'use client'
import { useState } from 'react'

type Task = {
  id: string
  text: string
  completed: boolean
}

export function ToDoList() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', text: 'Buy groceries', completed: false },
    { id: '2', text: 'Complete project report', completed: true },
    { id: '3', text: 'Call the bank', completed: false },
  ])
  const [filter, setFilter] = useState<'all' | 'completed' | 'pending'>('all')
  const [newTask, setNewTask] = useState('')

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed
    if (filter === 'pending') return !task.completed
    return true
  })

  const handleAddTask = () => {
    if (newTask.trim()) {
      setTasks([
        ...tasks,
        { id: Date.now().toString(), text: newTask.trim(), completed: false },
      ])
      setNewTask('')
    }
  }

  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const handleRemoveTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg transition-transform transform">
      <div className="w-full max-w-2xl">
        <div className="flex items-center mb-4">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 border border-slate-600 bg-slate-700 text-white rounded px-4 py-2 mr-2"
          />
          <select
            value={filter}
            onChange={(e) =>
              setFilter(e.target.value as 'all' | 'completed' | 'pending')
            }
            className="border border-slate-600 bg-slate-700 text-white rounded px-4 py-2 mr-2"
          >
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </select>
          <button
            onClick={handleAddTask}
            className="bg-indigo-600 text-white px-4 py-2 rounded"
          >
            Add
          </button>
        </div>
        <ul className="space-y-2 max-h-48 overflow-y-auto">
          {filteredTasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between bg-slate-700 p-4 rounded-lg"
            >
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleTask(task.id)}
                  className="mr-2"
                />
                <span
                  className={`${
                    task.completed
                      ? 'line-through text-slate-400'
                      : 'text-white'
                  }`}
                >
                  {task.text}
                </span>
              </div>
              <button
                onClick={() => handleRemoveTask(task.id)}
                className="text-red-500"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
