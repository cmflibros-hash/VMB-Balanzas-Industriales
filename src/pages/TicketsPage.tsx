import React from 'react'
import { Ticket, AlertCircle } from 'lucide-react'
import { PageHeader, Table, Card } from '../components'
import { tickets, clientes } from '../mock-data'

export const TicketsPage: React.FC = () => {
  const columns = [
    { key: 'numero', label: 'Número', width: '12%' },
    { key: 'cliente', label: 'Cliente', width: '20%' },
    { key: 'asunto', label: 'Asunto', width: '25%' },
    { key: 'prioridad', label: 'Prioridad', width: '12%' },
    { key: 'fecha', label: 'Fecha', width: '12%' },
    { key: 'estado', label: 'Estado', width: '13%' }
  ]

  const data = tickets.map(ticket => {
    const cliente = clientes.find(c => c.id === ticket.clienteId)
    return {
      numero: ticket.numero,
      cliente: cliente?.nombre || 'N/A',
      asunto: ticket.asunto,
      prioridad: (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          ticket.prioridad === 'Urgente' ? 'bg-red-100 text-red-800' :
          ticket.prioridad === 'Alta' ? 'bg-orange-100 text-orange-800' :
          'bg-blue-100 text-blue-800'
        }`}>
          {ticket.prioridad}
        </span>
      ),
      fecha: new Date(ticket.fecha).toLocaleDateString('es-CL'),
      estado: (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          ticket.estado === 'Resuelto' ? 'bg-green-100 text-green-800' :
          ticket.estado === 'Cerrado' ? 'bg-gray-100 text-gray-800' :
          ticket.estado === 'En Progreso' ? 'bg-blue-100 text-blue-800' :
          'bg-vmb-gray-100 text-vmb-text'
        }`}>
          {ticket.estado}
        </span>
      ),
      id: ticket.id
    }
  })

  const abiertos = tickets.filter(t => t.estado === 'Abierto').length
  const urgentes = tickets.filter(t => t.prioridad === 'Urgente').length
  const resueltos = tickets.filter(t => t.estado === 'Resuelto' || t.estado === 'Cerrado').length

  return (
    <div>
      <PageHeader
        title="Tickets de Servicio Técnico"
        subtitle="Solicitudes de servicio de clientes"
        icon={<Ticket className="text-vmb-accent" />}
      />

      {/* Alertas */}
      {urgentes > 0 && (
        <Card className="mb-6 border-l-4 border-l-vmb-danger bg-red-50">
          <div className="flex items-center gap-3">
            <AlertCircle className="text-vmb-danger" size={24} />
            <div>
              <p className="font-semibold text-vmb-danger">
                {urgentes} ticket(s) con prioridad urgente
              </p>
              <p className="text-sm text-vmb-gray-600">Requieren atención inmediata</p>
            </div>
          </div>
        </Card>
      )}

      {/* Resumen */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card className="p-6">
          <div className="text-center">
            <p className="text-sm text-vmb-gray-500 mb-1">Abiertos</p>
            <p className="text-3xl font-bold text-orange-600">{abiertos}</p>
          </div>
        </Card>
        <Card className="p-6">
          <div className="text-center">
            <p className="text-sm text-vmb-gray-500 mb-1">Urgentes</p>
            <p className="text-3xl font-bold text-red-600">{urgentes}</p>
          </div>
        </Card>
        <Card className="p-6">
          <div className="text-center">
            <p className="text-sm text-vmb-gray-500 mb-1">Resueltos</p>
            <p className="text-3xl font-bold text-green-600">{resueltos}</p>
          </div>
        </Card>
      </div>

      <Card>
        <Table columns={columns} data={data} />
      </Card>
    </div>
  )
}
