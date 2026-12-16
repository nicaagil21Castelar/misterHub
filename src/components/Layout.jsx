import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

export default function Layout() {
  return (
    <div className="d-flex flex-column min-vh-100 mh-app" data-bs-theme="light">
      <Navbar />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <footer className="mh-footer py-3 text-center small">
        misterHub · Gestión amateur de fútbol base
      </footer>
    </div>
  )
}
