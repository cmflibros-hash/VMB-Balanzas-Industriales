import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Wrench } from 'lucide-react';
import { PageHeader, Table, Card } from '../components';
import { ordenesTrabajo, clientes, tecnicos } from '../mock-data';
export const OrdenesPage = () => {
    const columns = [
        { key: 'numero', label: 'Número OT', width: '12%' },
        { key: 'cliente', label: 'Cliente', width: '20%' },
        { key: 'descripcion', label: 'Descripción', width: '28%' },
        { key: 'tecnico', label: 'Técnico', width: '15%' },
        { key: 'fecha', label: 'Fecha', width: '12%' },
        { key: 'estado', label: 'Estado', width: '13%' }
    ];
    const data = ordenesTrabajo.map(ot => {
        const cliente = clientes.find(c => c.id === ot.clienteId);
        const tecnico = tecnicos.find(t => t.id === ot.tecnicoId);
        return {
            numero: ot.numero,
            cliente: cliente?.nombre || 'N/A',
            descripcion: ot.descripcion,
            tecnico: tecnico?.nombre || 'N/A',
            fecha: new Date(ot.fecha).toLocaleDateString('es-CL'),
            estado: (_jsx("span", { className: `px-3 py-1 rounded-full text-xs font-semibold ${ot.estado === 'Completada' ? 'bg-green-100 text-green-800' :
                    ot.estado === 'En Progreso' ? 'bg-blue-100 text-blue-800' :
                        ot.estado === 'Cancelada' ? 'bg-red-100 text-red-800' :
                            'bg-vmb-gray-100 text-vmb-text'}`, children: ot.estado })),
            id: ot.id
        };
    });
    // Contadores
    const pendientes = ordenesTrabajo.filter(o => o.estado === 'Pendiente').length;
    const enProgreso = ordenesTrabajo.filter(o => o.estado === 'En Progreso').length;
    const completadas = ordenesTrabajo.filter(o => o.estado === 'Completada').length;
    return (_jsxs("div", { children: [_jsx(PageHeader, { title: "\u00D3rdenes de Trabajo", subtitle: "Gesti\u00F3n de tareas t\u00E9cnicas en terreno", icon: _jsx(Wrench, { className: "text-vmb-accent" }) }), _jsxs("div", { className: "grid grid-cols-3 gap-4 mb-6", children: [_jsx(Card, { className: "p-6", children: _jsxs("div", { className: "text-center", children: [_jsx("p", { className: "text-sm text-vmb-gray-500 mb-1", children: "Pendientes" }), _jsx("p", { className: "text-3xl font-bold text-orange-600", children: pendientes })] }) }), _jsx(Card, { className: "p-6", children: _jsxs("div", { className: "text-center", children: [_jsx("p", { className: "text-sm text-vmb-gray-500 mb-1", children: "En Progreso" }), _jsx("p", { className: "text-3xl font-bold text-blue-600", children: enProgreso })] }) }), _jsx(Card, { className: "p-6", children: _jsxs("div", { className: "text-center", children: [_jsx("p", { className: "text-sm text-vmb-gray-500 mb-1", children: "Completadas" }), _jsx("p", { className: "text-3xl font-bold text-green-600", children: completadas })] }) })] }), _jsx(Card, { children: _jsx(Table, { columns: columns, data: data }) })] }));
};
