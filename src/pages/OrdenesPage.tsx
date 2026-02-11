import React from 'react'
import { Wrench } from 'lucide-react'
import { PageHeader, Table, Card } from '../components'
import { ordenesTrabajo, clientes, tecnicos } from '../mock-data'

export const OrdenesPage: React.FC = () => {
  const columns = [
    { key: 'numero', label: 'Número OT', width: '12%' },
    { key: 'cliente', label: 'Cliente', width: '20%' },
    { key: 'descripcion', label: 'Descripción', width: '28%' },
    { key: 'tecnico', label: 'Técnico', width: '15%' },
    { key: 'fecha', label: 'Fecha', width: '12%' },
    { key: 'estado', label: 'Estado', width: '13%' }
  ]

  const data = ordenesTrabajo.map(ot => {
    const cliente = clientes.find(c => c.id === ot.clienteId)
    const tecnico = tecnicos.find(t => t.id === ot.tecnicoId)
    return {
      numero: ot.numero,
      cliente: cliente?.nombre || 'N/A',
      descripcion: ot.descripcion,
      tecnico: tecnico?.nombre || 'N/A',
      fecha: new Date(ot.fecha).toLocaleDateString('es-CL'),
      estado: (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          ot.estado === 'Completada' ? 'bg-green-100 text-green-800' :
          ot.estado === 'En Progreso' ? 'bg-blue-100 text-blue-800' :
          ot.estado === 'Cancelada' ? 'bg-red-100 text-red-800' :
          'bg-vmb-gray-100 text-vmb-text'
        }`}>
          {ot.estado}
        </span>
      ),
      id: ot.id
    }
  })

  // Contadores
  const pendientes = ordenesTrabajo.filter(o => o.estado === 'Pendiente').length
  const enProgreso = ordenesTrabajo.filter(o => o.estado === 'En Progreso').length
  const completadas = ordenesTrabajo.filter(o => o.estado === 'Completada').length

  return (
    <div>
      <PageHeader
        title="Órdenes de Trabajo"
        subtitle="Gestión de tareas técnicas en terreno"
        icon={<Wrench className="text-vmb-accent" />}
      />

      {/* Resumen */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card className="p-6">
          <div className="text-center">
            <p className="text-sm text-vmb-gray-500 mb-1">Pendientes</p>
            <p className="text-3xl font-bold text-orange-600">{pendientes}</p>
          </div>
        </Card>
        <Card className="p-6">
          <div className="text-center">
            <p className="text-sm text-vmb-gray-500 mb-1">En Progreso</p>
            <p className="text-3xl font-bold text-blue-600">{enProgreso}</p>
          </div>
        </Card>
        <Card className="p-6">
          <div className="text-center">
            <p className="text-sm text-vmb-gray-500 mb-1">Completadas</p>
            <p className="text-3xl font-bold text-green-600">{completadas}</p>
          </div>
        </Card>
      </div>

      <Card>
        <Table columns={columns} data={data} />
      </Card>
    </div>
  )
}
