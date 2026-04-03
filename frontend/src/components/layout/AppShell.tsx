import { Outlet } from 'react-router-dom'

import Navbar from './Navbar'

export default function AppShell() {
  return (
    <div>
      <div className="topBar">
        <Navbar />
      </div>
      <div className="appContainer">
        <div className="page">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

