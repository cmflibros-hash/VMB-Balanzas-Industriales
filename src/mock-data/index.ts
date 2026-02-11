// Mock data para el sistema de certificación de balanzas

export interface Cliente {
  id: string
  nombre: string
  rut: string
  email: string
  telefono: string
  direccion: string
  ciudad: string
  contacto: string
  tipo: 'Industria' | 'Comercio' | 'Laboratorio' | 'Otro'
  estado: 'Activo' | 'Inactivo'
  balanzasCount: number
  certificadosCount: number
}

export interface Balanza {
  id: string
  clienteId: string
  marca: string
  modelo: string
  serie: string
  capacidad: string
  precision: string
  clase: 'I' | 'II' | 'III' | 'IIII'
  ultimaCalibracion: string
  proximoVencimiento: string
  estado: 'Vigente' | 'Por Vencer' | 'Vencida'
}

export interface Certificado {
  id: string
  numero: string
  clienteId: string
  balanzaId: string
  fecha: string
  teknico: string
  estado: 'Emitido' | 'Revisado' | 'Archivado'
}

export interface Cotizacion {
  id: string
  numero: string
  clienteId: string
  fecha: string
  monto: number
  estado: 'Pendiente' | 'Aceptada' | 'Pagada' | 'Rechazada'
  descripcion: string
}

export interface OrdenTrabajo {
  id: string
  numero: string
  clienteId: string
  cotizacionId?: string
  ticketId?: string
  fecha: string
  tecnicoId: string
  estado: 'Pendiente' | 'En Progreso' | 'Completada' | 'Cancelada'
  descripcion: string
}

export interface Tecnico {
  id: string
  nombre: string
  email: string
  telefono: string
  especialidades: string[]
  estado: 'Activo' | 'Inactivo'
  trabajosCount: number
}

export interface Ticket {
  id: string
  numero: string
  clienteId: string
  fecha: string
  asunto: string
  descripcion: string
  estado: 'Abierto' | 'Asignado' | 'En Progreso' | 'Resuelto' | 'Cerrado'
  prioridad: 'Baja' | 'Normal' | 'Alta' | 'Urgente'
}

// CLIENTES
export const clientes: Cliente[] = [
  {
    id: 'CLI001',
    nombre: 'Supermercado Central',
    rut: '12.345.678-9',
    email: 'contacto@supercentral.cl',
    telefono: '+56 2 2345 6789',
    direccion: 'Av. Libertador Bernardo O\'Higgins 1234',
    ciudad: 'Santiago',
    contacto: 'Juan Pérez',
    tipo: 'Comercio',
    estado: 'Activo',
    balanzasCount: 5,
    certificadosCount: 12
  },
  {
    id: 'CLI002',
    nombre: 'Industrias Lácteas del Sur',
    rut: '98.765.432-1',
    email: 'compras@ilacteas.cl',
    telefono: '+56 63 2456 7890',
    direccion: 'Ruta 5 km 45, Puerto Montt',
    ciudad: 'Puerto Montt',
    contacto: 'María González',
    tipo: 'Industria',
    estado: 'Activo',
    balanzasCount: 8,
    certificadosCount: 16
  },
  {
    id: 'CLI003',
    nombre: 'Laboratorio Clínico & Análisis',
    rut: '56.789.012-3',
    email: 'administrativo@labclinico.cl',
    telefono: '+56 41 2567 8901',
    direccion: 'Calle 12 de Febrero 987, Piso 3',
    ciudad: 'Valparaíso',
    contacto: 'Dr. Carlos Morales',
    tipo: 'Laboratorio',
    estado: 'Activo',
    balanzasCount: 3,
    certificadosCount: 9
  },
  {
    id: 'CLI004',
    nombre: 'Planta Procesadora Agroalimentaria',
    rut: '34.567.890-1',
    email: 'produccion@agroprocesa.cl',
    telefono: '+56 45 2678 9012',
    direccion: 'Sector Industrial, Calle Los Obreros 2100',
    ciudad: 'Temuco',
    contacto: 'Ing. Roberto López',
    tipo: 'Industria',
    estado: 'Activo',
    balanzasCount: 12,
    certificadosCount: 24
  },
  {
    id: 'CLI005',
    nombre: 'Farmacéutica Nacional S.A.',
    rut: '12.987.654-3',
    email: 'calidad@farmanacional.cl',
    telefono: '+56 2 2789 0123',
    direccion: 'Edificio Farma, Av. Apoquindo 4567',
    ciudad: 'Santiago',
    contacto: 'Lic. Patricia Soto',
    tipo: 'Industria',
    estado: 'Activo',
    balanzasCount: 6,
    certificadosCount: 18
  }
]

// BALANZAS
export const balanzas: Balanza[] = [
  {
    id: 'BAL001',
    clienteId: 'CLI001',
    marca: 'Mettler Toledo',
    modelo: 'AX-200',
    serie: 'MT-2023-0001',
    capacidad: '200 kg',
    precision: '0.05 kg',
    clase: 'III',
    ultimaCalibracion: '2024-02-15',
    proximoVencimiento: '2025-02-15',
    estado: 'Vigente'
  },
  {
    id: 'BAL002',
    clienteId: 'CLI001',
    marca: 'Ohaus',
    modelo: 'CS5000',
    serie: 'OH-2023-1245',
    capacidad: '5000 g',
    precision: '0.1 g',
    clase: 'II',
    ultimaCalibracion: '2024-01-20',
    proximoVencimiento: '2025-01-20',
    estado: 'Vigente'
  },
  {
    id: 'BAL003',
    clienteId: 'CLI002',
    marca: 'Radwag',
    modelo: 'WHP-3000P',
    serie: 'RW-2023-5678',
    capacidad: '200 kg',
    precision: '0.1 kg',
    clase: 'III',
    ultimaCalibracion: '2023-11-10',
    proximoVencimiento: '2024-11-10',
    estado: 'Vencida'
  },
  {
    id: 'BAL004',
    clienteId: 'CLI002',
    marca: 'Sartorius',
    modelo: 'PB3002-S',
    serie: 'SA-2023-9999',
    capacidad: '3100 g',
    precision: '0.01 g',
    clase: 'II',
    ultimaCalibracion: '2023-12-05',
    proximoVencimiento: '2024-12-05',
    estado: 'Por Vencer'
  },
  {
    id: 'BAL005',
    clienteId: 'CLI003',
    marca: 'Shimadzu',
    modelo: 'UFX-700',
    serie: 'SM-2023-3456',
    capacidad: '700 g',
    precision: '0.001 g',
    clase: 'I',
    ultimaCalibracion: '2024-03-01',
    proximoVencimiento: '2025-03-01',
    estado: 'Vigente'
  },
  {
    id: 'BAL006',
    clienteId: 'CLI004',
    marca: 'Mettler Toledo',
    modelo: 'IND780',
    serie: 'MT-2023-7890',
    capacidad: '300 kg',
    precision: '0.1 kg',
    clase: 'III',
    ultimaCalibracion: '2024-01-15',
    proximoVencimiento: '2025-01-15',
    estado: 'Vigente'
  }
]

// CERTIFICADOS
export const certificados: Certificado[] = [
  {
    id: 'CERT001',
    numero: 'VMB-2024-00001',
    clienteId: 'CLI001',
    balanzaId: 'BAL001',
    fecha: '2024-02-15',
    teknico: 'TEC001',
    estado: 'Emitido'
  },
  {
    id: 'CERT002',
    numero: 'VMB-2024-00002',
    clienteId: 'CLI001',
    balanzaId: 'BAL002',
    fecha: '2024-01-20',
    teknico: 'TEC002',
    estado: 'Emitido'
  },
  {
    id: 'CERT003',
    numero: 'VMB-2023-00145',
    clienteId: 'CLI002',
    balanzaId: 'BAL003',
    fecha: '2023-11-10',
    teknico: 'TEC001',
    estado: 'Archivado'
  },
  {
    id: 'CERT004',
    numero: 'VMB-2023-00146',
    clienteId: 'CLI002',
    balanzaId: 'BAL004',
    fecha: '2023-12-05',
    teknico: 'TEC003',
    estado: 'Emitido'
  }
]

// COTIZACIONES
export const cotizaciones: Cotizacion[] = [
  {
    id: 'COT001',
    numero: 'COT-2024-001',
    clienteId: 'CLI001',
    fecha: '2024-02-10',
    monto: 450000,
    estado: 'Pagada',
    descripcion: 'Calibración anual balanzas comerciales'
  },
  {
    id: 'COT002',
    numero: 'COT-2024-002',
    clienteId: 'CLI002',
    fecha: '2024-02-12',
    monto: 890000,
    estado: 'Aceptada',
    descripcion: 'Servicio técnico y calibración parque de balanzas'
  },
  {
    id: 'COT003',
    numero: 'COT-2024-003',
    clienteId: 'CLI003',
    fecha: '2024-02-14',
    monto: 250000,
    estado: 'Pendiente',
    descripcion: 'Calibración balanza analítica de laboratorio'
  }
]

// ÓRDENES DE TRABAJO
export const ordenesTrabajo: OrdenTrabajo[] = [
  {
    id: 'OT001',
    numero: 'OT-2024-001',
    clienteId: 'CLI001',
    cotizacionId: 'COT001',
    fecha: '2024-02-15',
    tecnicoId: 'TEC001',
    estado: 'Completada',
    descripcion: 'Calibración y verificación balanzas comerciales'
  },
  {
    id: 'OT002',
    numero: 'OT-2024-002',
    clienteId: 'CLI002',
    cotizacionId: 'COT002',
    fecha: '2024-02-18',
    tecnicoId: 'TEC002',
    estado: 'En Progreso',
    descripcion: 'Mantenimiento preventivo y calibración'
  },
  {
    id: 'OT003',
    numero: 'OT-2024-003',
    clienteId: 'CLI003',
    ticketId: 'TIC001',
    fecha: '2024-02-20',
    tecnicoId: 'TEC003',
    estado: 'Pendiente',
    descripcion: 'Reparación y calibración balanza analítica'
  }
]

// TÉCNICOS
export const tecnicos: Tecnico[] = [
  {
    id: 'TEC001',
    nombre: 'Luis Martínez García',
    email: 'l.martinez@vmbbalanzas.cl',
    telefono: '+56 9 1234 5678',
    especialidades: ['Calibración', 'Mantenimiento', 'Reparación'],
    estado: 'Activo',
    trabajosCount: 18
  },
  {
    id: 'TEC002',
    nombre: 'Andrés Rodríguez Flores',
    email: 'a.rodriguez@vmbbalanzas.cl',
    telefono: '+56 9 2234 5679',
    especialidades: ['Calibración', 'Documentación Técnica'],
    estado: 'Activo',
    trabajosCount: 12
  },
  {
    id: 'TEC003',
    nombre: 'Carla Espinoza Valenzuela',
    email: 'c.espinoza@vmbbalanzas.cl',
    telefono: '+56 9 3234 5680',
    especialidades: ['Calibración Precisa', 'Normas Internacionales'],
    estado: 'Activo',
    trabajosCount: 15
  }
]

// TICKETS
export const tickets: Ticket[] = [
  {
    id: 'TIC001',
    numero: 'TIC-2024-001',
    clienteId: 'CLI003',
    fecha: '2024-02-18',
    asunto: 'Balanza analítica descalibrada',
    descripcion: 'La balanza analítica del laboratorio muestra variaciones en las mediciones. Requiere calibración urgente.',
    estado: 'Asignado',
    prioridad: 'Alta'
  },
  {
    id: 'TIC002',
    numero: 'TIC-2024-002',
    clienteId: 'CLI002',
    fecha: '2024-02-19',
    asunto: 'Solicitud de certificado duplicado',
    descripcion: 'Se necesita copia del certificado de calibración de balanza MT-2023-7890',
    estado: 'Resuelto',
    prioridad: 'Normal'
  },
  {
    id: 'TIC003',
    numero: 'TIC-2024-003',
    clienteId: 'CLI004',
    fecha: '2024-02-20',
    asunto: 'Próximo vencimiento certificados',
    descripcion: 'Pronto vencen tres certificados. Solicitar presupuesto para recalibración.',
    estado: 'Abierto',
    prioridad: 'Normal'
  }
]
