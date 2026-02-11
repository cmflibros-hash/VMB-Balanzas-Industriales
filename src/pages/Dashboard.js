import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { Users, Scale, Award, FileText, Wrench, User, Ticket, Calendar, AlertCircle, TrendingUp } from 'lucide-react';
import { Card, PageHeader } from '../components';
import { clientes, balanzas, certificados, cotizaciones, ordenesTrabajo, tecnicos, tickets } from '../mock-data';
export const Dashboard = () => {
    // Estadísticas
    const balanzasVencidas = balanzas.filter(b => b.estado === 'Vencida').length;
    const balanzasPorVencer = balanzas.filter(b => b.estado === 'Por Vencer').length;
    const cotizacionesPendientes = cotizaciones.filter(c => c.estado === 'Pendiente').length;
    const ticketAbiertos = tickets.filter(t => t.estado === 'Abierto').length;
    const modulos = [
        {
            title: 'Clientes',
            icon: _jsx(Users, { size: 32 }),
            path: '/clientes',
            count: clientes.length,
            color: 'text-blue-600'
        },
        {
            title: 'Balanzas',
            icon: _jsx(Scale, { size: 32 }),
            path: '/balanzas',
            count: balanzas.length,
            color: 'text-amber-600'
        },
        {
            title: 'Certificados',
            icon: _jsx(Award, { size: 32 }),
            path: '/certificados',
            count: certificados.length,
            color: 'text-green-600'
        },
        {
            title: 'Cotizaciones',
            icon: _jsx(FileText, { size: 32 }),
            path: '/cotizaciones',
            count: cotizaciones.length,
            color: 'text-purple-600'
        },
        {
            title: 'Órdenes',
            icon: _jsx(Wrench, { size: 32 }),
            path: '/ordenes',
            count: ordenesTrabajo.length,
            color: 'text-cyan-600'
        },
        {
            title: 'Técnicos',
            icon: _jsx(User, { size: 32 }),
            path: '/tecnicos',
            count: tecnicos.length,
            color: 'text-rose-600'
        },
        {
            title: 'Tickets',
            icon: _jsx(Ticket, { size: 32 }),
            path: '/tickets',
            count: tickets.length,
            color: 'text-orange-600'
        },
        {
            title: 'Cronograma',
            icon: _jsx(Calendar, { size: 32 }),
            path: '/cronograma',
            count: balanzasPorVencer,
            color: 'text-red-600'
        }
    ];
    return (_jsxs("div", { children: [_jsx(PageHeader, { title: "Dashboard", subtitle: "Sistema de Certificaci\u00F3n y Calibraci\u00F3n de Balanzas", icon: _jsx(TrendingUp, { className: "text-vmb-accent" }) }), (balanzasVencidas > 0 || balanzasPorVencer > 0 || ticketAbiertos > 0) && (_jsxs("div", { className: "mb-6 space-y-3", children: [balanzasVencidas > 0 && (_jsx(Card, { className: "border-l-4 border-l-vmb-danger bg-red-50", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx(AlertCircle, { className: "text-vmb-danger", size: 24 }), _jsxs("div", { children: [_jsxs("p", { className: "font-semibold text-vmb-danger", children: [balanzasVencidas, " balanza(s) con certificado vencido"] }), _jsx("p", { className: "text-sm text-vmb-gray-600", children: "Requieren recalibraci\u00F3n inmediata" })] })] }) })), balanzasPorVencer > 0 && (_jsx(Card, { className: "border-l-4 border-l-vmb-warning bg-orange-50", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx(AlertCircle, { className: "text-vmb-warning", size: 24 }), _jsxs("div", { children: [_jsxs("p", { className: "font-semibold text-orange-800", children: [balanzasPorVencer, " balanza(s) pr\u00F3xima a vencer"] }), _jsx("p", { className: "text-sm text-vmb-gray-600", children: "Planificar recalibraci\u00F3n en los pr\u00F3ximos 30 d\u00EDas" })] })] }) })), ticketAbiertos > 0 && (_jsx(Card, { className: "border-l-4 border-l-vmb-info bg-blue-50", children: _jsxs("div", { className: "flex items-center gap-3", children: [_jsx(AlertCircle, { className: "text-vmb-info", size: 24 }), _jsxs("div", { children: [_jsxs("p", { className: "font-semibold text-vmb-info", children: [ticketAbiertos, " ticket(s) de servicio sin asignar"] }), _jsx("p", { className: "text-sm text-vmb-gray-600", children: "Revisar y asignar tareas pendientes" })] })] }) }))] })), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4", children: modulos.map(modulo => (_jsx(Link, { to: modulo.path, children: _jsx(Card, { className: "h-full hover:shadow-lg transition-all duration-200 cursor-pointer", children: _jsxs("div", { className: "flex flex-col items-center text-center gap-3", children: [_jsx("div", { className: modulo.color, children: modulo.icon }), _jsx("h3", { className: "font-semibold text-lg text-vmb-text", children: modulo.title }), _jsx("p", { className: "text-3xl font-bold text-vmb-accent", children: modulo.count }), _jsx("p", { className: "text-xs text-vmb-gray-500", children: "registros" })] }) }) }, modulo.path))) }), _jsxs("div", { className: "mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6", children: [_jsxs(Card, { className: "p-6", children: [_jsx("h3", { className: "font-bold text-lg mb-4 text-vmb-text", children: "Cotizaciones Pendientes" }), _jsxs("div", { className: "space-y-3", children: [cotizaciones
                                        .filter(c => c.estado === 'Pendiente')
                                        .slice(0, 3)
                                        .map(cot => (_jsxs("div", { className: "flex justify-between items-center pb-3 border-b border-vmb-border last:border-0", children: [_jsxs("div", { children: [_jsx("p", { className: "font-medium text-vmb-text", children: cot.numero }), _jsx("p", { className: "text-xs text-vmb-gray-500", children: cot.descripcion })] }), _jsxs("p", { className: "font-bold text-vmb-accent", children: ["$", cot.monto.toLocaleString()] })] }, cot.id))), cotizacionesPendientes === 0 && (_jsx("p", { className: "text-vmb-gray-500 text-center py-4", children: "Sin cotizaciones pendientes" }))] })] }), _jsxs(Card, { className: "p-6", children: [_jsx("h3", { className: "font-bold text-lg mb-4 text-vmb-text", children: "Tickets de Servicio" }), _jsxs("div", { className: "space-y-3", children: [tickets
                                        .filter(t => t.estado === 'Abierto' || t.estado === 'Asignado')
                                        .slice(0, 3)
                                        .map(ticket => (_jsxs("div", { className: "flex justify-between items-start pb-3 border-b border-vmb-border last:border-0", children: [_jsxs("div", { children: [_jsx("p", { className: "font-medium text-vmb-text", children: ticket.numero }), _jsx("p", { className: "text-xs text-vmb-gray-500", children: ticket.asunto })] }), _jsx("span", { className: `text-xs font-semibold px-2 py-1 rounded ${ticket.prioridad === 'Urgente' ? 'bg-red-100 text-red-800' :
                                                    ticket.prioridad === 'Alta' ? 'bg-orange-100 text-orange-800' :
                                                        'bg-blue-100 text-blue-800'}`, children: ticket.prioridad })] }, ticket.id))), ticketAbiertos === 0 && (_jsx("p", { className: "text-vmb-gray-500 text-center py-4", children: "Sin tickets pendientes" }))] })] })] })] }));
};
