import { Outlet } from 'react-router-dom'
import { Navbar } from './Navbar'
import Footer from './Footer'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
      <Navbar />

      <main className="max-w-6xl w-full mx-auto p-6 flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}