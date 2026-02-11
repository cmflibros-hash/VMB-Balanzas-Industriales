import React, { useState } from 'react'
import { Users, Phone, Mail, MapPin } from 'lucide-react'
import { PageHeader, Table, Button, Card, Panel } from '../components'
import { clientes, balanzas, certificados, cotizaciones, ordenesTrabajo } from '../mock-data'

export const ClientesPage: React.FC = () => {
  const [selectedClient, setSelectedClient] = useState<string | null>(null)

  const client = selectedClient ? clientes.find(c => c.id === selectedClient) : null
  const clientBalanzas = client ? balanzas.filter(b => b.clienteId === client.id) : []
  const clientCerts = client ? certificados.filter(c => c.clienteId === client.id) : []
  const clientCots = client ? cotizaciones.filter(c => c.clienteId === client.id) : []
  const clientOTs = client ? ordenesTrabajo.filter(o => o.clienteId === client.id) : []

  const columns = [
    { key: 'nombre', label: 'Nombre', width: '25%' },
    { key: 'rut', label: 'RUT', width: '15%' },
    { key: 'contacto', label: 'Contacto', width: '20%' },
    { key: 'tipo', label: 'Tipo', width: '15%' },
    { key: 'estado', label: 'Estado', width: '10%' },
    { key: 'balanzas', label: 'Balanzas', width: '10%' }
  ]

  const data = clientes.map(c => ({
    nombre: c.nombre,
    rut: c.rut,
    contacto: c.contacto,
    tipo: c.tipo,
    estado: <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
      c.estado === 'Activo' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
    }`}>{c.estado}</span>,
    balanzas: c.balanzasCount,
    id: c.id
  }))

  return (
    <div>
      <PageHeader
        title="Clientes"
        subtitle="Gestión de clientes y contactos"
        icon={<Users className="text-vmb-accent" />}
        action={<Button variant="primary">+ Nuevo Cliente</Button>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tabla de Clientes */}
        <div className="lg:col-span-2">
          <Card>
            <Table
              columns={columns}
              data={data}
              onRowClick={(_row, idx) => setSelectedClient(clientes[idx].id)}
              rowClassName={(_row, idx) => 
                selectedClient === clientes[idx].id ? 'bg-vmb-accent-light' : ''
              }
            />
          </Card>
        </div>

        {/* Detalles del Cliente */}
        {client && (
          <div className="space-y-4">
            <Panel title="Datos del Cliente">
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-vmb-gray-500 uppercase">Nombre</p>
                  <p className="font-semibold text-vmb-text">{client.nombre}</p>
                </div>
                <div>
                  <p className="text-xs text-vmb-gray-500 uppercase">RUT</p>
                  <p className="font-mono text-vmb-text">{client.rut}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-vmb-gray-500" />
                  <span className="text-vmb-text">{client.telefono}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-vmb-gray-500" />
                  <span className="text-vmb-text text-sm">{client.email}</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin size={16} className="text-vmb-gray-500 mt-1" />
                  <div className="text-sm text-vmb-text">
                    <p>{client.direccion}</p>
                    <p>{client.ciudad}</p>
                  </div>
                </div>
              </div>
            </Panel>

            <Panel title="Resumen">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <p className="text-vmb-gray-600">Balanzas</p>
                  <p className="font-bold text-vmb-accent">{clientBalanzas.length}</p>
                </div>
                <div className="flex justify-between">
                  <p className="text-vmb-gray-600">Certificados</p>
                  <p className="font-bold text-vmb-accent">{clientCerts.length}</p>
                </div>
                <div className="flex justify-between">
                  <p className="text-vmb-gray-600">Cotizaciones</p>
                  <p className="font-bold text-vmb-accent">{clientCots.length}</p>
                </div>
                <div className="flex justify-between">
                  <p className="text-vmb-gray-600">Órdenes</p>
                  <p className="font-bold text-vmb-accent">{clientOTs.length}</p>
                </div>
              </div>
            </Panel>

            {clientBalanzas.length > 0 && (
              <Panel title={`Balanzas (${clientBalanzas.length})`}>
                <div className="space-y-2">
                  {clientBalanzas.map(b => (
                    <div key={b.id} className="text-sm border-b border-vmb-border pb-2 last:border-0">
                      <p className="font-medium text-vmb-text">{b.marca} {b.modelo}</p>
                      <p className="text-xs text-vmb-gray-500">Serie: {b.serie}</p>
                      <p className={`text-xs font-semibold mt-1 ${
                        b.estado === 'Vigente' ? 'text-green-600' :
                        b.estado === 'Por Vencer' ? 'text-orange-600' :
                        'text-red-600'
                      }`}>{b.estado}</p>
                    </div>
                  ))}
                </div>
              </Panel>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
