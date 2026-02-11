import React from 'react'
import { Outlet, Link, useLocation } from 'react-router-dom'
import {
  Users,
  Scale,
  Award,
  FileText,
  Wrench,
  User,
  Ticket,
  Calendar,
  Home,
  Menu,
  X
} from 'lucide-react'

export const AppLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = React.useState(true)
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Dashboard', icon: <Home size={20} /> },
    { path: '/clientes', label: 'Clientes', icon: <Users size={20} /> },
    { path: '/balanzas', label: 'Balanzas', icon: <Scale size={20} /> },
    { path: '/certificados', label: 'Certificados', icon: <Award size={20} /> },
    { path: '/cotizaciones', label: 'Cotizaciones', icon: <FileText size={20} /> },
    { path: '/ordenes', label: 'Órdenes', icon: <Wrench size={20} /> },
    { path: '/tecnicos', label: 'Técnicos', icon: <User size={20} /> },
    { path: '/tickets', label: 'Tickets', icon: <Ticket size={20} /> },
    { path: '/cronograma', label: 'Cronograma', icon: <Calendar size={20} /> },
  ]

  const isActive = (path: string) => location.pathname === path

  return (
    <div className="flex h-screen bg-vmb-bg">
      {/* Sidebar */}
      <aside
        className={`
          bg-white border-r border-vmb-border transition-all duration-300
          ${sidebarOpen ? 'w-64' : 'w-20'}
          overflow-hidden flex flex-col
        `}
      >
        {/* Logo/Header */}
        <div className="p-4 border-b border-vmb-border flex items-center justify-between">
          {sidebarOpen && (
            <div>
              <h1 className="text-lg font-bold text-vmb-accent">VMB</h1>
              <p className="text-xs text-vmb-gray-500">Certific. Balanzas</p>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1 hover:bg-vmb-gray-100 rounded-md"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`
                flex items-center gap-3 px-4 py-3 mx-2 rounded-md
                transition-colors duration-200
                ${isActive(item.path)
                  ? 'bg-vmb-accent-light text-vmb-accent font-semibold'
                  : 'text-vmb-text hover:bg-vmb-gray-100'
                }
              `}
              title={!sidebarOpen ? item.label : ''}
            >
              {item.icon}
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>

        {/* Footer */}
        {sidebarOpen && (
          <div className="p-4 border-t border-vmb-border text-xs text-vmb-gray-500">
            <p>v1.0.0</p>
            <p>© 2024 VMB Ltda.</p>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
