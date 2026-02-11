import React from 'react'
import { Calendar, AlertTriangle } from 'lucide-react'
import { PageHeader, Card, Panel } from '../components'
import { balanzas, clientes } from '../mock-data'

export const CronogramaPage: React.FC = () => {
  const today = new Date()
  const thirtyDaysFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000)

  // Clasificar balanzas
  const vencidas = balanzas.filter(b => new Date(b.proximoVencimiento) < today).sort((a, b) => 
    new Date(a.proximoVencimiento).getTime() - new Date(b.proximoVencimiento).getTime()
  )

  const porVencerProximo = balanzas.filter(b => {
    const venc = new Date(b.proximoVencimiento)
    return venc >= today && venc <= thirtyDaysFromNow
  }).sort((a, b) => 
    new Date(a.proximoVencimiento).getTime() - new Date(b.proximoVencimiento).getTime()
  )

  const vigentes = balanzas.filter(b => {
    const venc = new Date(b.proximoVencimiento)
    return venc > thirtyDaysFromNow
  }).sort((a, b) => 
    new Date(a.proximoVencimiento).getTime() - new Date(b.proximoVencimiento).getTime()
  )

  const BalanzaCard = ({ balanza }: { balanza: typeof balanzas[0] }) => {
    const cliente = clientes.find(c => c.id === balanza.clienteId)
    const vencimiento = new Date(balanza.proximoVencimiento)
    const dias = Math.ceil((vencimiento.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

    const borderColor = balanza.estado === 'Vencida' ? 'red' as const : 
                        balanza.estado === 'Por Vencer' ? 'orange' as const : 
                        'green' as const

    return (
      <Card borderColor={borderColor} className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="font-semibold text-vmb-text">{balanza.marca} {balanza.modelo}</p>
            <p className="text-xs text-vmb-gray-500">{cliente?.nombre}</p>
          </div>
          <span className={`text-xs font-bold px-2 py-1 rounded ${
            balanza.estado === 'Vencida' ? 'bg-red-100 text-red-800' :
            balanza.estado === 'Por Vencer' ? 'bg-orange-100 text-orange-800' :
            'bg-green-100 text-green-800'
          }`}>
            {balanza.estado}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <p className="text-vmb-gray-500">Serie</p>
            <p className="font-mono text-vmb-text">{balanza.serie}</p>
          </div>
          <div>
            <p className="text-vmb-gray-500">{balanza.estado === 'Vencida' ? 'Vencido hace' : 'Vence en'}</p>
            <p className={`font-bold ${dias < 0 ? 'text-red-600' : dias <= 30 ? 'text-orange-600' : 'text-green-600'}`}>
              {Math.abs(dias)} días
            </p>
          </div>
        </div>
        <div className="mt-2 pt-2 border-t border-vmb-border text-xs">
          <p className="text-vmb-gray-600">Próximo vencimiento:</p>
          <p className="font-semibold text-vmb-text">{vencimiento.toLocaleDateString('es-CL')}</p>
        </div>
      </Card>
    )
  }

  return (
    <div>
      <PageHeader
        title="Cronograma de Vencimientos"
        subtitle="Planificación de recalibraciones y visitas técnicas"
        icon={<Calendar className="text-vmb-accent" />}
      />

      {vencidas.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="text-vmb-danger" size={24} />
            <h2 className="text-lg font-bold text-vmb-text">Certificados Vencidos ({vencidas.length})</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {vencidas.map(balanza => (
              <BalanzaCard key={balanza.id} balanza={balanza} />
            ))}
          </div>
        </div>
      )}

      {porVencerProximo.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="text-vmb-warning" size={24} />
            <h2 className="text-lg font-bold text-vmb-text">Por Vencer en Próximos 30 Días ({porVencerProximo.length})</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {porVencerProximo.map(balanza => (
              <BalanzaCard key={balanza.id} balanza={balanza} />
            ))}
          </div>
        </div>
      )}

      {vigentes.length > 0 && (
        <div>
          <h2 className="text-lg font-bold text-vmb-text mb-4">Vigentes ({vigentes.length})</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {vigentes.slice(0, 6).map(balanza => (
              <BalanzaCard key={balanza.id} balanza={balanza} />
            ))}
            {vigentes.length > 6 && (
              <Card className="p-4 flex items-center justify-center">
                <p className="text-vmb-gray-500 font-semibold">y {vigentes.length - 6} más...</p>
              </Card>
            )}
          </div>
        </div>
      )}

      {/* Resumen general */}
      <div className="grid grid-cols-4 gap-4 mt-8">
        <Panel title="Resumen">
          <div className="space-y-3 text-center">
            <div>
              <p className="text-xs text-vmb-gray-500 uppercase">Total Balanzas</p>
              <p className="text-2xl font-bold text-vmb-accent">{balanzas.length}</p>
            </div>
            <div className="pt-2 border-t border-vmb-border">
              <p className="text-xs text-red-600 font-semibold">Vencidas: {vencidas.length}</p>
              <p className="text-xs text-orange-600 font-semibold">Por vencer: {porVencerProximo.length}</p>
              <p className="text-xs text-green-600 font-semibold">Vigentes: {vigentes.length}</p>
            </div>
          </div>
        </Panel>
      </div>
    </div>
  )
}
