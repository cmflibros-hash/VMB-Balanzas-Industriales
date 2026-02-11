import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { FileText } from 'lucide-react';
import { PageHeader, Table, Card, Badge } from '../components';
import { cotizaciones, clientes } from '../mock-data';
export const CotizacionesPage = () => {
    const columns = [
        { key: 'numero', label: 'Número', width: '15%' },
        { key: 'cliente', label: 'Cliente', width: '25%' },
        { key: 'descripcion', label: 'Descripción', width: '30%' },
        { key: 'monto', label: 'Monto', width: '15%' },
        { key: 'fecha', label: 'Fecha', width: '15%' },
        { key: 'estado', label: 'Estado', width: '12%' }
    ];
    const data = cotizaciones.map(cot => {
        const cliente = clientes.find(c => c.id === cot.clienteId);
        return {
            numero: cot.numero,
            cliente: cliente?.nombre || 'N/A',
            descripcion: cot.descripcion,
            monto: `$${cot.monto.toLocaleString('es-CL')}`,
            fecha: new Date(cot.fecha).toLocaleDateString('es-CL'),
            estado: (_jsx(Badge, { text: cot.estado, status: cot.estado === 'Pagada' ? 'success' :
                    cot.estado === 'Aceptada' ? 'warning' :
                        cot.estado === 'Rechazada' ? 'danger' :
                            'pending' })),
            id: cot.id
        };
    });
    // Cálculos
    const totalCotizado = cotizaciones.reduce((sum, c) => sum + c.monto, 0);
    const pagado = cotizaciones.filter(c => c.estado === 'Pagada').reduce((sum, c) => sum + c.monto, 0);
    const pendiente = cotizaciones.filter(c => c.estado === 'Pendiente').reduce((sum, c) => sum + c.monto, 0);
    return (_jsxs("div", { children: [_jsx(PageHeader, { title: "Cotizaciones", subtitle: "Presupuestos y propuestas comerciales", icon: _jsx(FileText, { className: "text-vmb-accent" }) }), _jsxs("div", { className: "grid grid-cols-3 gap-4 mb-6", children: [_jsx(Card, { className: "p-6", children: _jsxs("div", { className: "text-center", children: [_jsx("p", { className: "text-sm text-vmb-gray-500 mb-1", children: "Total Cotizado" }), _jsxs("p", { className: "text-2xl font-bold text-vmb-accent", children: ["$", totalCotizado.toLocaleString('es-CL')] })] }) }), _jsx(Card, { className: "p-6", children: _jsxs("div", { className: "text-center", children: [_jsx("p", { className: "text-sm text-vmb-gray-500 mb-1", children: "Pagado" }), _jsxs("p", { className: "text-2xl font-bold text-green-600", children: ["$", pagado.toLocaleString('es-CL')] })] }) }), _jsx(Card, { className: "p-6", children: _jsxs("div", { className: "text-center", children: [_jsx("p", { className: "text-sm text-vmb-gray-500 mb-1", children: "Pendiente" }), _jsxs("p", { className: "text-2xl font-bold text-orange-600", children: ["$", pendiente.toLocaleString('es-CL')] })] }) })] }), _jsx(Card, { children: _jsx(Table, { columns: columns, data: data }) })] }));
};
