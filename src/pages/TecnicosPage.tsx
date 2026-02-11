import React from 'react'
import { User, Mail, Phone } from 'lucide-react'
import { PageHeader, Table, Card, Panel } from '../components'
import { tecnicos } from '../mock-data'

export const TecnicosPage: React.FC = () => {
  const columns = [
    { key: 'nombre', label: 'Nombre', width: '25%' },
    { key: 'email', label: 'Email', width: '25%' },
    { key: 'telefono', label: 'Teléfono', width: '15%' },
    { key: 'especialidades', label: 'Especialidades', width: '20%' },
    { key: 'trabajos', label: 'Trabajos', width: '10%' },
    { key: 'estado', label: 'Estado', width: '10%' }
  ]

  const data = tecnicos.map(tec => ({
    nombre: tec.nombre,
    email: tec.email,
    telefono: tec.telefono,
    especialidades: tec.especialidades.slice(0, 2).join(', '),
    trabajos: tec.trabajosCount,
    estado: (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
        tec.estado === 'Activo' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
      }`}>
        {tec.estado}
      </span>
    ),
    id: tec.id
  }))

  const activos = tecnicos.filter(t => t.estado === 'Activo').length
  const totalTrabajos = tecnicos.reduce((sum, t) => sum + t.trabajosCount, 0)
  const promedio = (totalTrabajos / tecnicos.length).toFixed(1)

  return (
    <div>
      <PageHeader
        title="Técnicos"
        subtitle="Equipo de especialistas en calibración"
        icon={<User className="text-vmb-accent" />}
      />

      {/* Resumen */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card className="p-6">
          <div className="text-center">
            <p className="text-sm text-vmb-gray-500 mb-1">Total Técnicos</p>
            <p className="text-3xl font-bold text-vmb-accent">{tecnicos.length}</p>
            <p className="text-xs text-green-600 font-semibold">{activos} activos</p>
          </div>
        </Card>
        <Card className="p-6">
          <div className="text-center">
            <p className="text-sm text-vmb-gray-500 mb-1">Total Trabajos</p>
            <p className="text-3xl font-bold text-vmb-accent">{totalTrabajos}</p>
          </div>
        </Card>
        <Card className="p-6">
          <div className="text-center">
            <p className="text-sm text-vmb-gray-500 mb-1">Promedio por Técnico</p>
            <p className="text-3xl font-bold text-vmb-accent">{promedio}</p>
          </div>
        </Card>
      </div>

      <Card>
        <Table columns={columns} data={data} />
      </Card>

      {/* Detalles adicionales */}
      <div className="grid grid-cols-2 gap-6 mt-6">
        {tecnicos.map(tec => (
          <Panel key={tec.id} title={tec.nombre}>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-vmb-gray-500" />
                <span className="text-sm text-vmb-text">{tec.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-vmb-gray-500" />
                <span className="text-sm text-vmb-text">{tec.telefono}</span>
              </div>
              <div>
                <p className="text-xs text-vmb-gray-500 uppercase mb-2">Especialidades</p>
                <div className="flex flex-wrap gap-2">
                  {tec.especialidades.map(esp => (
                    <span key={esp} className="px-2 py-1 bg-vmb-accent-light text-vmb-accent text-xs rounded">
                      {esp}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-2 border-t border-vmb-border">
                <p className="text-sm text-vmb-text">
                  <span className="text-vmb-gray-500">Trabajos completados:</span> <strong>{tec.trabajosCount}</strong>
                </p>
              </div>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  )
}
