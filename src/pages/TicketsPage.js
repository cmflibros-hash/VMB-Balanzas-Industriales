import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Ticket, AlertCircle } from 'lucide-react';
import { PageHeader, Table, Card } from '../components';
import { tickets, clientes } from '../mock-data';
export const TicketsPage = () => {
    const columns = [
        { key: 'numero', label: 'Número', width: '12%' },
        { key: 'cliente', label: 'Cliente', width: '20%' },
        { key: 'asunto', label: 'Asunto', width: '25%' },
        { key: 'prioridad', label: 'Prioridad', width: '12%' },
        { key: 'fecha', label: 'Fecha', width: '12%' },
        { key: 'estado', label: 'Estado', width: '13%' }
    ];
    const data = tickets.map(ticket => {
        const cliente = clientes.find(c => c.id === ticket.clienteId);
        return {
            numero: ticket.numero,
            cliente: cliente?.nombre || 'N/A',
            asunto: ticket.asunto,
            prioridad: (_jsx("span", { className: `px-3 py-1 rounded-full text-xs font-semibold ${ticket.prioridad === 'Urgente' ? 'bg-red-100 text-red-800' :
                    ticket.prioridad === 'Alta' ? 'bg-orange-100 text-orange-800' :
                        'bg-blue-100 text-blue-800'}`, children: ticket.prioridad })),
            fecha: new Date(ticket.fecha).toLocaleDateString('es-CL'),
            estado: (_jsx("span", { className: `px-3 py-1 rounded-full text-xs font-semibold ${ticket.estado === 'Resuelto' ? 'bg-green-100 text-green-800' :
                    ticket.estado === 'Cerrado' ? 'bg-gray-100 text-gray-800' :
                        ticket.estado === 'En Progreso' ? 'bg-blue-100 text-blue-800' :
                            'bg-vmb-gray-100 text-vmb-text'}`, children: ticket.estado })),
            id: ticket.id
        };
    });
    const abiertos = tickets.filter(t => t.estado === 'Abierto').length;
    const urgentes = tickets.filter(t => t.prioridad === 'Urgente').length;
    const resueltos = tickets.filter(t => t.estado === 'Resuelto' || t.estado === 'Cerrado').length;
    return (_jsxs("div", { children: [_jsx(PageHeader, { title: "Tickets de Servicio T\u00E9cnico", subtitle: "Solicitudes de servicio de clientes", icon: _jsx(Ticket, { className: "text-vmb-accent" }) }), urgentes > 0 && (_jsx(Card, { className: "mb-6 border-l-4 border-l-vmb-danger bg-red-50", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx(AlertCircle, { className: "text-vmb-danger", size: 24 }), _jsxs("div", { children: [_jsxs("p", { className: "font-semibold text-vmb-danger", children: [urgentes, " ticket(s) con prioridad urgente"] }), _jsx("p", { className: "text-sm text-vmb-gray-600", children: "Requieren atenci\u00F3n inmediata" })] })] }) })), _jsxs("div", { className: "grid grid-cols-3 gap-4 mb-6", children: [_jsx(Card, { className: "p-6", children: _jsxs("div", { className: "text-center", children: [_jsx("p", { className: "text-sm text-vmb-gray-500 mb-1", children: "Abiertos" }), _jsx("p", { className: "text-3xl font-bold text-orange-600", children: abiertos })] }) }), _jsx(Card, { className: "p-6", children: _jsxs("div", { className: "text-center", children: [_jsx("p", { className: "text-sm text-vmb-gray-500 mb-1", children: "Urgentes" }), _jsx("p", { className: "text-3xl font-bold text-red-600", children: urgentes })] }) }), _jsx(Card, { className: "p-6", children: _jsxs("div", { className: "text-center", children: [_jsx("p", { className: "text-sm text-vmb-gray-500 mb-1", children: "Resueltos" }), _jsx("p", { className: "text-3xl font-bold text-green-600", children: resueltos })] }) })] }), _jsx(Card, { children: _jsx(Table, { columns: columns, data: data }) })] }));
};
