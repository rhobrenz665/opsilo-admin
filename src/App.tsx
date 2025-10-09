import { Outlet } from 'react-router-dom'
import Sidebar from './layouts/Sidebar'
import Header from './layouts/Header'

export default function App() {
  return (
    <div className="app-layout">
      <Header />
      <Sidebar />
      <main>
        <Outlet />
      </main>
    </div>
  )
}
