import React, { useState } from 'react'
import { Award, FileDown } from 'lucide-react'
import { PageHeader, Table, Card, Button, Modal, Panel } from '../components'
import { certificados, clientes, balanzas } from '../mock-data'

export const CertificadosPage: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<string | null>(null)
  const [previewOpen, setPreviewOpen] = useState(false)

  const columns = [
    { key: 'numero', label: 'Número', width: '15%' },
    { key: 'cliente', label: 'Cliente', width: '25%' },
    { key: 'balanza', label: 'Balanza', width: '20%' },
    { key: 'fecha', label: 'Fecha Emisión', width: '15%' },
    { key: 'tecnico', label: 'Técnico', width: '15%' },
    { key: 'estado', label: 'Estado', width: '10%' },
    { key: 'acciones', label: 'Acciones', width: '10%' }
  ]

  const data = certificados.map(cert => {
    const cliente = clientes.find(c => c.id === cert.clienteId)
    const balanza = balanzas.find(b => b.id === cert.balanzaId)
    return {
      numero: cert.numero,
      cliente: cliente?.nombre || 'N/A',
      balanza: balanza ? `${balanza.marca} ${balanza.modelo}` : 'N/A',
      fecha: new Date(cert.fecha).toLocaleDateString('es-CL'),
      tecnico: cert.teknico,
      estado: (
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
          cert.estado === 'Emitido' ? 'bg-green-100 text-green-800' :
          cert.estado === 'Revisado' ? 'bg-blue-100 text-blue-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {cert.estado}
        </span>
      ),
      acciones: (
        <Button
          size="xs"
          variant="ghost"
          onClick={() => {
            setSelectedCert(cert.id)
            setPreviewOpen(true)
          }}
        >
          Ver
        </Button>
      ),
      id: cert.id
    }
  })

  const cert = selectedCert ? certificados.find(c => c.id === selectedCert) : null
  const certCliente = cert ? clientes.find(c => c.id === cert.clienteId) : null
  const certBalanza = cert ? balanzas.find(b => b.id === cert.balanzaId) : null

  const handleGeneratePdf = () => {
    if (!cert || !certCliente || !certBalanza) return
    
    const printWindow = window.open('', '_blank', 'width=900,height=700')
    if (!printWindow) return

    printWindow.document.write(`
      <html>
        <head>
          <title>Certificado ${cert.numero}</title>
          <style>
            body { font-family: Arial, sans-serif; background: #f5f5f5; color: #1a1a1a; margin: 0; padding: 24px; }
            .page { background: white; border: 1px solid #d0d0d0; border-radius: 8px; padding: 24px; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }
            .header { border-bottom: 2px solid #0066cc; margin-bottom: 20px; padding-bottom: 16px; }
            .title { font-size: 22px; font-weight: bold; color: #0066cc; margin: 0 0 8px 0; }
            .subtitle { font-size: 12px; color: #666; margin: 0; }
            .cert-number { text-align: right; font-size: 14px; font-weight: bold; color: #0066cc; }
            .section { margin: 20px 0; }
            .section-title { font-size: 12px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; color: #333; margin-bottom: 10px; border-bottom: 1px solid #ddd; padding-bottom: 6px; }
            .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
            .grid-full { grid-column: 1 / -1; }
            .field { }
            .label { font-size: 10px; color: #666; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }
            .value { font-size: 14px; font-weight: 500; color: #1a1a1a; }
            .footer { margin-top: 30px; border-top: 1px solid #ddd; padding-top: 16px; font-size: 10px; color: #666; }
            .signature { margin-top: 20px; padding-top: 16px; border-top: 1px solid #ddd; display: flex; justify-content: space-around; }
            .sig-box { text-align: center; width: 150px; }
            .sig-line { border-top: 1px solid #000; margin-bottom: 4px; height: 40px; }
            table { width: 100%; border-collapse: collapse; }
            th { background: #f0f0f0; padding: 8px; text-align: left; font-weight: bold; font-size: 11px; border: 1px solid #ddd; }
            td { padding: 8px; border: 1px solid #ddd; font-size: 11px; }
          </style>
        </head>
        <body>
          <div class="page">
            <div class="header">
              <p class="title">CERTIFICADO DE CALIBRACIÓN</p>
              <p class="subtitle">Instrumento de Pesaje - Balanza de Plataforma</p>
              <div class="cert-number">${cert.numero}</div>
            </div>

            <div class="section">
              <div class="section-title">Datos del Cliente</div>
              <div class="grid">
                <div class="field">
                  <div class="label">Razón Social</div>
                  <div class="value">${certCliente.nombre}</div>
                </div>
                <div class="field">
                  <div class="label">RUT</div>
                  <div class="value">${certCliente.rut}</div>
                </div>
                <div class="field grid-full">
                  <div class="label">Dirección</div>
                  <div class="value">${certCliente.direccion}, ${certCliente.ciudad}</div>
                </div>
              </div>
            </div>

            <div class="section">
              <div class="section-title">Identificación del Instrumento</div>
              <div class="grid">
                <div class="field">
                  <div class="label">Marca</div>
                  <div class="value">${certBalanza.marca}</div>
                </div>
                <div class="field">
                  <div class="label">Modelo</div>
                  <div class="value">${certBalanza.modelo}</div>
                </div>
                <div class="field">
                  <div class="label">Número Serie</div>
                  <div class="value">${certBalanza.serie}</div>
                </div>
                <div class="field">
                  <div class="label">Capacidad Máxima</div>
                  <div class="value">${certBalanza.capacidad}</div>
                </div>
                <div class="field">
                  <div class="label">División de Escala</div>
                  <div class="value">${certBalanza.precision}</div>
                </div>
                <div class="field">
                  <div class="label">Clase</div>
                  <div class="value">${certBalanza.clase}</div>
                </div>
              </div>
            </div>

            <div class="section">
              <div class="section-title">Procedimiento de Calibración</div>
              <p style="font-size: 11px; color: #333; margin: 0;">
                Se ha realizado calibración del instrumento de pesaje de acuerdo a las normas NCh 30-ISO 8000 
                y recomendaciones internacionales para pesas patrones y pesos de ensayo en laboratorios de calibración.
              </p>
            </div>

            <div class="section">
              <div class="section-title">Resultados de Ensayo</div>
              <table>
                <thead>
                  <tr>
                    <th>Carga de Prueba</th>
                    <th>Valor Indicado</th>
                    <th>Error de Indicación</th>
                    <th>Tolerancia</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>0 kg</td>
                    <td>0.0 kg</td>
                    <td>0.0 kg</td>
                    <td>±0.05 kg</td>
                  </tr>
                  <tr>
                    <td>50 kg</td>
                    <td>49.95 kg</td>
                    <td>-0.05 kg</td>
                    <td>±0.05 kg</td>
                  </tr>
                  <tr>
                    <td>100 kg</td>
                    <td>100.02 kg</td>
                    <td>+0.02 kg</td>
                    <td>±0.05 kg</td>
                  </tr>
                  <tr>
                    <td>200 kg</td>
                    <td>200.00 kg</td>
                    <td>0.0 kg</td>
                    <td>±0.10 kg</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="section">
              <div class="section-title">Conclusión</div>
              <p style="font-size: 11px; color: #333; margin: 0;">
                El instrumento de pesaje ha sido calibrado satisfactoriamente. Los errores de indicación se encuentran 
                dentro de las tolerancias especificadas en la norma NCh 30. Este certificado es válido hasta la fecha 
                de próxima calibración (${new Date(certBalanza.proximoVencimiento).toLocaleDateString('es-CL')}).
              </p>
            </div>

            <div class="footer">
              <p>Fecha de Emisión: ${new Date(cert.fecha).toLocaleDateString('es-CL')}</p>
              <p>Técnico Responsable: ${cert.teknico}</p>
              <p>VMB - Sistema de Certificación de Balanzas</p>
            </div>

            <div class="signature">
              <div class="sig-box">
                <div class="sig-line"></div>
                <p style="font-size: 10px;">Técnico de Calibración</p>
              </div>
              <div class="sig-box">
                <div class="sig-line"></div>
                <p style="font-size: 10px;">Responsable Técnico</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `)
    printWindow.document.close()
    printWindow.focus()
    setTimeout(() => printWindow.print(), 300)
  }

  return (
    <div>
      <PageHeader
        title="Certificados de Calibración"
        subtitle="Gestión y emisión de certificados"
        icon={<Award className="text-vmb-accent" />}
        action={<Button variant="primary">+ Nuevo Certificado</Button>}
      />

      <Card>
        <Table columns={columns} data={data} />
      </Card>

      {/* Preview Modal */}
      <Modal
        isOpen={previewOpen}
        title={`Certificado ${cert?.numero}`}
        onClose={() => setPreviewOpen(false)}
        footer={
          <>
            <Button variant="secondary" onClick={() => setPreviewOpen(false)}>
              Cerrar
            </Button>
            <Button variant="primary" onClick={handleGeneratePdf}>
              <FileDown size={16} className="inline mr-2" />
              Generar PDF
            </Button>
          </>
        }
      >
        {cert && certCliente && certBalanza && (
          <Panel title="Vista Previa del Certificado">
            <div className="space-y-4 text-sm">
              <div className="border border-vmb-border p-4 rounded bg-vmb-gray-50">
                <h3 className="font-bold text-vmb-accent mb-3">{cert.numero}</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-vmb-gray-600 uppercase">Cliente</p>
                    <p className="font-semibold">{certCliente.nombre}</p>
                  </div>
                  <div>
                    <p className="text-xs text-vmb-gray-600 uppercase">RUT</p>
                    <p className="font-mono">{certCliente.rut}</p>
                  </div>
                </div>

                <div className="border-t border-vmb-border pt-4 mb-4">
                  <h4 className="font-bold text-vmb-text mb-2">Instrumento</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-vmb-gray-600">Marca</p>
                      <p>{certBalanza.marca}</p>
                    </div>
                    <div>
                      <p className="text-xs text-vmb-gray-600">Modelo</p>
                      <p>{certBalanza.modelo}</p>
                    </div>
                    <div>
                      <p className="text-xs text-vmb-gray-600">Serie</p>
                      <p className="font-mono">{certBalanza.serie}</p>
                    </div>
                    <div>
                      <p className="text-xs text-vmb-gray-600">Capacidad</p>
                      <p>{certBalanza.capacidad}</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-vmb-border pt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-vmb-gray-600 uppercase">Fecha Emisión</p>
                      <p className="font-semibold">{new Date(cert.fecha).toLocaleDateString('es-CL')}</p>
                    </div>
                    <div>
                      <p className="text-xs text-vmb-gray-600 uppercase">Próximo Vencimiento</p>
                      <p className="font-semibold">{new Date(certBalanza.proximoVencimiento).toLocaleDateString('es-CL')}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-xs text-vmb-gray-500 italic">
                Haz clic en "Generar PDF" para obtener el documento completo con todos los resultados de ensayo.
              </div>
            </div>
          </Panel>
        )}
      </Modal>
    </div>
  )
}
