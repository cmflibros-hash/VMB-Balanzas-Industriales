import React from 'react'
import { Link } from 'react-router-dom'
import {
  Users,
  Scale,
  Award,
  FileText,
  Wrench,
  User,
  Ticket,
  Calendar,
  AlertCircle,
  TrendingUp
} from 'lucide-react'
import { Card, PageHeader } from '../components'
import { clientes, balanzas, certificados, cotizaciones, ordenesTrabajo, tecnicos, tickets } from '../mock-data'

export const Dashboard: React.FC = () => {
  // Estadísticas
  const balanzasVencidas = balanzas.filter(b => b.estado === 'Vencida').length
  const balanzasPorVencer = balanzas.filter(b => b.estado === 'Por Vencer').length
  const cotizacionesPendientes = cotizaciones.filter(c => c.estado === 'Pendiente').length
  const ticketAbiertos = tickets.filter(t => t.estado === 'Abierto').length

  const modulos = [
    {
      title: 'Clientes',
      icon: <Users size={32} />,
      path: '/clientes',
      count: clientes.length,
      color: 'text-blue-600'
    },
    {
      title: 'Balanzas',
      icon: <Scale size={32} />,
      path: '/balanzas',
      count: balanzas.length,
      color: 'text-amber-600'
    },
    {
      title: 'Certificados',
      icon: <Award size={32} />,
      path: '/certificados',
      count: certificados.length,
      color: 'text-green-600'
    },
    {
      title: 'Cotizaciones',
      icon: <FileText size={32} />,
      path: '/cotizaciones',
      count: cotizaciones.length,
      color: 'text-purple-600'
    },
    {
      title: 'Órdenes',
      icon: <Wrench size={32} />,
      path: '/ordenes',
      count: ordenesTrabajo.length,
      color: 'text-cyan-600'
    },
    {
      title: 'Técnicos',
      icon: <User size={32} />,
      path: '/tecnicos',
      count: tecnicos.length,
      color: 'text-rose-600'
    },
    {
      title: 'Tickets',
      icon: <Ticket size={32} />,
      path: '/tickets',
      count: tickets.length,
      color: 'text-orange-600'
    },
    {
      title: 'Cronograma',
      icon: <Calendar size={32} />,
      path: '/cronograma',
      count: balanzasPorVencer,
      color: 'text-red-600'
    }
  ]

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Sistema de Certificación y Calibración de Balanzas"
        icon={<TrendingUp className="text-vmb-accent" />}
      />

      {/* Alertas */}
      {(balanzasVencidas > 0 || balanzasPorVencer > 0 || ticketAbiertos > 0) && (
        <div className="mb-6 space-y-3">
          {balanzasVencidas > 0 && (
            <Card className="border-l-4 border-l-vmb-danger bg-red-50">
              <div className="flex items-center gap-3">
                <AlertCircle className="text-vmb-danger" size={24} />
                <div>
                  <p className="font-semibold text-vmb-danger">
                    {balanzasVencidas} balanza(s) con certificado vencido
                  </p>
                  <p className="text-sm text-vmb-gray-600">Requieren recalibración inmediata</p>
                </div>
              </div>
            </Card>
          )}
          {balanzasPorVencer > 0 && (
            <Card className="border-l-4 border-l-vmb-warning bg-orange-50">
              <div className="flex items-center gap-3">
                <AlertCircle className="text-vmb-warning" size={24} />
                <div>
                  <p className="font-semibold text-orange-800">
                    {balanzasPorVencer} balanza(s) próxima a vencer
                  </p>
                  <p className="text-sm text-vmb-gray-600">Planificar recalibración en los próximos 30 días</p>
                </div>
              </div>
            </Card>
          )}
          {ticketAbiertos > 0 && (
            <Card className="border-l-4 border-l-vmb-info bg-blue-50">
              <div className="flex items-center gap-3">
                <AlertCircle className="text-vmb-info" size={24} />
                <div>
                  <p className="font-semibold text-vmb-info">
                    {ticketAbiertos} ticket(s) de servicio sin asignar
                  </p>
                  <p className="text-sm text-vmb-gray-600">Revisar y asignar tareas pendientes</p>
                </div>
              </div>
            </Card>
          )}
        </div>
      )}

      {/* Módulos Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {modulos.map(modulo => (
          <Link key={modulo.path} to={modulo.path}>
            <Card className="h-full hover:shadow-lg transition-all duration-200 cursor-pointer">
              <div className="flex flex-col items-center text-center gap-3">
                <div className={modulo.color}>
                  {modulo.icon}
                </div>
                <h3 className="font-semibold text-lg text-vmb-text">{modulo.title}</h3>
                <p className="text-3xl font-bold text-vmb-accent">{modulo.count}</p>
                <p className="text-xs text-vmb-gray-500">registros</p>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      {/* Resumen de Actividad */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cotizaciones Recientes */}
        <Card className="p-6">
          <h3 className="font-bold text-lg mb-4 text-vmb-text">Cotizaciones Pendientes</h3>
          <div className="space-y-3">
            {cotizaciones
              .filter(c => c.estado === 'Pendiente')
              .slice(0, 3)
              .map(cot => (
                <div key={cot.id} className="flex justify-between items-center pb-3 border-b border-vmb-border last:border-0">
                  <div>
                    <p className="font-medium text-vmb-text">{cot.numero}</p>
                    <p className="text-xs text-vmb-gray-500">{cot.descripcion}</p>
                  </div>
                  <p className="font-bold text-vmb-accent">${cot.monto.toLocaleString()}</p>
                </div>
              ))}
            {cotizacionesPendientes === 0 && (
              <p className="text-vmb-gray-500 text-center py-4">Sin cotizaciones pendientes</p>
            )}
          </div>
        </Card>

        {/* Tickets Abiertos */}
        <Card className="p-6">
          <h3 className="font-bold text-lg mb-4 text-vmb-text">Tickets de Servicio</h3>
          <div className="space-y-3">
            {tickets
              .filter(t => t.estado === 'Abierto' || t.estado === 'Asignado')
              .slice(0, 3)
              .map(ticket => (
                <div key={ticket.id} className="flex justify-between items-start pb-3 border-b border-vmb-border last:border-0">
                  <div>
                    <p className="font-medium text-vmb-text">{ticket.numero}</p>
                    <p className="text-xs text-vmb-gray-500">{ticket.asunto}</p>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-1 rounded ${
                    ticket.prioridad === 'Urgente' ? 'bg-red-100 text-red-800' :
                    ticket.prioridad === 'Alta' ? 'bg-orange-100 text-orange-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {ticket.prioridad}
                  </span>
                </div>
              ))}
            {ticketAbiertos === 0 && (
              <p className="text-vmb-gray-500 text-center py-4">Sin tickets pendientes</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
