'use client'
import { useState } from 'react'

type DataItem = {
  id: number
  name: string
  email: string
  date: string
}

const mockData: DataItem[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', date: '2023-10-01' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', date: '2023-10-02' },
]

type SortableColumn = 'name' | 'email' | 'date'

export function DataTable() {
  const [search, setSearch] = useState('')
  const [sortColumn, setSortColumn] = useState<SortableColumn>('name')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc')

  const filteredData = mockData
    .filter((item) =>
      Object.values(item).some((value) =>
        value.toString().toLowerCase().includes(search.toLowerCase()),
      ),
    )
    .sort((a, b) => {
      if (a[sortColumn] < b[sortColumn]) return sortOrder === 'asc' ? -1 : 1
      if (a[sortColumn] > b[sortColumn]) return sortOrder === 'asc' ? 1 : -1
      return 0
    })

  const handleSort = (column: SortableColumn) => {
    if (sortColumn === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortColumn(column)
      setSortOrder('asc')
    }
  }

  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-lg transition-transform transform">
      <h2 className="text-lg font-bold text-white mb-4">Data Table</h2>
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4 p-2 border border-slate-600 rounded w-full bg-slate-700 text-white"
      />
      <table className="w-full border-collapse border border-slate-700">
        <thead>
          <tr>
            <th
              className="border border-slate-600 p-2 cursor-pointer text-white"
              onClick={() => handleSort('name')}
            >
              Name
            </th>
            <th
              className="border border-slate-600 p-2 cursor-pointer text-white"
              onClick={() => handleSort('email')}
            >
              Email
            </th>
            <th
              className="border border-slate-600 p-2 cursor-pointer text-white"
              onClick={() => handleSort('date')}
            >
              Date
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((item) => (
            <tr key={item.id} className="hover:bg-slate-700">
              <td className="border border-slate-600 p-2 text-slate-300">
                {item.name}
              </td>
              <td className="border border-slate-600 p-2 text-slate-300">
                {item.email}
              </td>
              <td className="border border-slate-600 p-2 text-slate-300">
                {item.date}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
