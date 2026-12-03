import '../App.css'
import { useState } from 'react'
import { formatCurrency, formatJoinDate, getInitials } from '../utils/formatters'

// mock data
const data: any[] = [
  { id: 1, name: "Nguyễn Minh Anh", email: "minhanh@company.vn", role: "admin", status: "active", rate: 32000000, joined: "2024-03-15" },
  { id: 2, name: "Trần Quốc Bảo", email: "quocbao@company.vn", role: "developer", status: "active", rate: 28000000, joined: "2024-06-01" },
  { id: 3, name: "Lê Thảo Vy", email: "thaovy@company.vn", role: "designer", status: "pending", rate: 24000000, joined: "2025-01-10" },
  { id: 4, name: "Phạm Đức Huy", email: "duchuy@company.vn", role: "developer", status: "inactive", rate: 26000000, joined: "2023-11-20" }
]

export function UserListPage() {
  // state for search
  const [s, setS] = useState('')
  // state for role filter
  const [r, setR] = useState('all')

  // filter users
  const list = data.filter((u: any) => {
    const matchName = u.name.toLowerCase().includes(s.toLowerCase())
    const matchRole = r == 'all' || u.role == r
    return matchName && matchRole
  })

  console.log("render list", list.length)

  return (
    <div className="app-shell">
      <h1>Team Directory</h1>
      <input value={s} onChange={(e) => setS(e.target.value)} placeholder="Search..." />
      <button onClick={() => setR('all')}>All</button>
      <button onClick={() => setR('developer')}>Developer</button>
      <div>
        {list.map((u: any) => (
          <div key={u.id} className="user-card">
            <div>{getInitials(u.name)} - {u.name}</div>
            <div>{u.email}</div>
            <div>{formatCurrency(u.rate)} | {formatJoinDate(u.joined)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
