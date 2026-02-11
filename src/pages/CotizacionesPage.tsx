import React from 'react'
import { FileText } from 'lucide-react'
import { PageHeader, Table, Card, Badge } from '../components'
import { cotizaciones, clientes } from '../mock-data'

export const CotizacionesPage: React.FC = () => {
  const columns = [
    { key: 'numero', label: 'Número', width: '15%' },
    { key: 'cliente', label: 'Cliente', width: '25%' },
    { key: 'descripcion', label: 'Descripción', width: '30%' },
    { key: 'monto', label: 'Monto', width: '15%' },
    { key: 'fecha', label: 'Fecha', width: '15%' },
    { key: 'estado', label: 'Estado', width: '12%' }
  ]

  const data = cotizaciones.map(cot => {
    const cliente = clientes.find(c => c.id === cot.clienteId)
    return {
      numero: cot.numero,
      cliente: cliente?.nombre || 'N/A',
      descripcion: cot.descripcion,
      monto: `$${cot.monto.toLocaleString('es-CL')}`,
      fecha: new Date(cot.fecha).toLocaleDateString('es-CL'),
      estado: (
        <Badge
          text={cot.estado}
          status={
            cot.estado === 'Pagada' ? 'success' :
            cot.estado === 'Aceptada' ? 'warning' :
            cot.estado === 'Rechazada' ? 'danger' :
            'pending'
          }
        />
      ),
      id: cot.id
    }
  })

  // Cálculos
  const totalCotizado = cotizaciones.reduce((sum, c) => sum + c.monto, 0)
  const pagado = cotizaciones.filter(c => c.estado === 'Pagada').reduce((sum, c) => sum + c.monto, 0)
  const pendiente = cotizaciones.filter(c => c.estado === 'Pendiente').reduce((sum, c) => sum + c.monto, 0)

  return (
    <div>
      <PageHeader
        title="Cotizaciones"
        subtitle="Presupuestos y propuestas comerciales"
        icon={<FileText className="text-vmb-accent" />}
      />

      {/* ResumenFinanciero */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card className="p-6">
          <div className="text-center">
            <p className="text-sm text-vmb-gray-500 mb-1">Total Cotizado</p>
            <p className="text-2xl font-bold text-vmb-accent">${totalCotizado.toLocaleString('es-CL')}</p>
          </div>
        </Card>
        <Card className="p-6">
          <div className="text-center">
            <p className="text-sm text-vmb-gray-500 mb-1">Pagado</p>
            <p className="text-2xl font-bold text-green-600">${pagado.toLocaleString('es-CL')}</p>
          </div>
        </Card>
        <Card className="p-6">
          <div className="text-center">
            <p className="text-sm text-vmb-gray-500 mb-1">Pendiente</p>
            <p className="text-2xl font-bold text-orange-600">${pendiente.toLocaleString('es-CL')}</p>
          </div>
        </Card>
      </div>

      <Card>
        <Table columns={columns} data={data} />
      </Card>
    </div>
  )
}
