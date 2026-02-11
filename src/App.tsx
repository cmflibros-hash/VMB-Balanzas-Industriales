import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AppLayout } from './layouts/AppLayout'
import { Dashboard } from './pages/Dashboard'
import { ClientesPage } from './pages/ClientesPage'
import { BalanzasPage } from './pages/BalanzasPage'
import { CertificadosPage } from './pages/CertificadosPage'
import { CotizacionesPage } from './pages/CotizacionesPage'
import { OrdenesPage } from './pages/OrdenesPage'
import { TecnicosPage } from './pages/TecnicosPage'
import { TicketsPage } from './pages/TicketsPage'
import { CronogramaPage } from './pages/CronogramaPage'

const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/clientes" element={<ClientesPage />} />
          <Route path="/balanzas" element={<BalanzasPage />} />
          <Route path="/certificados" element={<CertificadosPage />} />
          <Route path="/cotizaciones" element={<CotizacionesPage />} />
          <Route path="/ordenes" element={<OrdenesPage />} />
          <Route path="/tecnicos" element={<TecnicosPage />} />
          <Route path="/tickets" element={<TicketsPage />} />
          <Route path="/cronograma" element={<CronogramaPage />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
