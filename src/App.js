import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppLayout } from './layouts/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { ClientesPage } from './pages/ClientesPage';
import { BalanzasPage } from './pages/BalanzasPage';
import { CertificadosPage } from './pages/CertificadosPage';
import { CotizacionesPage } from './pages/CotizacionesPage';
import { OrdenesPage } from './pages/OrdenesPage';
import { TecnicosPage } from './pages/TecnicosPage';
import { TicketsPage } from './pages/TicketsPage';
import { CronogramaPage } from './pages/CronogramaPage';
const App = () => {
    return (_jsx(Router, { children: _jsx(Routes, { children: _jsxs(Route, { element: _jsx(AppLayout, {}), children: [_jsx(Route, { path: "/", element: _jsx(Dashboard, {}) }), _jsx(Route, { path: "/clientes", element: _jsx(ClientesPage, {}) }), _jsx(Route, { path: "/balanzas", element: _jsx(BalanzasPage, {}) }), _jsx(Route, { path: "/certificados", element: _jsx(CertificadosPage, {}) }), _jsx(Route, { path: "/cotizaciones", element: _jsx(CotizacionesPage, {}) }), _jsx(Route, { path: "/ordenes", element: _jsx(OrdenesPage, {}) }), _jsx(Route, { path: "/tecnicos", element: _jsx(TecnicosPage, {}) }), _jsx(Route, { path: "/tickets", element: _jsx(TicketsPage, {}) }), _jsx(Route, { path: "/cronograma", element: _jsx(CronogramaPage, {}) })] }) }) }));
};
export default App;
