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
    <div className="p-4 bg-white shadow rounded">
      <h2 className="text-lg font-bold mb-4">Data Table</h2>
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4 p-2 border rounded w-full"
      />
      <table className="w-full border-collapse border border-gray-200">
        <thead>
          <tr>
            <th
              className="border border-gray-200 p-2 cursor-pointer"
              onClick={() => handleSort('name')}
            >
              Name
            </th>
            <th
              className="border border-gray-200 p-2 cursor-pointer"
              onClick={() => handleSort('email')}
            >
              Email
            </th>
            <th
              className="border border-gray-200 p-2 cursor-pointer"
              onClick={() => handleSort('date')}
            >
              Date
            </th>
          </tr>
        </thead>
        <tbody>
          {filteredData.map((item) => (
            <tr key={item.id}>
              <td className="border border-gray-200 p-2">{item.name}</td>
              <td className="border border-gray-200 p-2">{item.email}</td>
              <td className="border border-gray-200 p-2">{item.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
