import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Scale, AlertTriangle, AlertCircle } from 'lucide-react';
import { PageHeader, Table, Card } from '../components';
import { balanzas, clientes } from '../mock-data';
export const BalanzasPage = () => {
    const columns = [
        { key: 'cliente', label: 'Cliente', width: '20%' },
        { key: 'marca', label: 'Marca', width: '15%' },
        { key: 'modelo', label: 'Modelo', width: '15%' },
        { key: 'capacidad', label: 'Capacidad', width: '12%' },
        { key: 'calibracion', label: 'Última Calibración', width: '15%' },
        { key: 'vencimiento', label: 'Próximo Vencimiento', width: '15%' },
        { key: 'estado', label: 'Estado', width: '12%' }
    ];
    const data = balanzas.map(b => {
        const cliente = clientes.find(c => c.id === b.clienteId);
        return {
            cliente: cliente?.nombre || 'N/A',
            marca: b.marca,
            modelo: b.modelo,
            capacidad: b.capacidad,
            calibracion: new Date(b.ultimaCalibracion).toLocaleDateString('es-CL'),
            vencimiento: new Date(b.proximoVencimiento).toLocaleDateString('es-CL'),
            estado: (_jsx("span", { className: `px-3 py-1 rounded-full text-xs font-semibold${b.estado === 'Vigente' ? ' bg-green-100 text-green-800' :
                    b.estado === 'Por Vencer' ? ' bg-orange-100 text-orange-800' :
                        ' bg-red-100 text-red-800'}`, children: b.estado })),
            id: b.id
        };
    });
    // Contadores por estado
    const vigentes = balanzas.filter(b => b.estado === 'Vigente').length;
    const porVencer = balanzas.filter(b => b.estado === 'Por Vencer').length;
    const vencidas = balanzas.filter(b => b.estado === 'Vencida').length;
    return (_jsxs("div", { children: [_jsx(PageHeader, { title: "Balanzas", subtitle: "Registro de instrumentos de pesaje", icon: _jsx(Scale, { className: "text-vmb-accent" }) }), _jsxs("div", { className: "grid grid-cols-3 gap-4 mb-6", children: [_jsx(Card, { className: "p-6", children: _jsxs("div", { className: "text-center", children: [_jsx("p", { className: "text-sm text-vmb-gray-500 mb-1", children: "Vigentes" }), _jsx("p", { className: "text-3xl font-bold text-green-600", children: vigentes })] }) }), _jsx(Card, { className: "p-6", children: _jsxs("div", { className: "text-center", children: [_jsxs("div", { className: "flex items-center justify-center gap-2 mb-1", children: [_jsx(AlertCircle, { size: 16, className: "text-orange-600" }), _jsx("p", { className: "text-sm text-vmb-gray-500", children: "Por Vencer" })] }), _jsx("p", { className: "text-3xl font-bold text-orange-600", children: porVencer })] }) }), _jsx(Card, { className: "p-6", children: _jsxs("div", { className: "text-center", children: [_jsxs("div", { className: "flex items-center justify-center gap-2 mb-1", children: [_jsx(AlertTriangle, { size: 16, className: "text-red-600" }), _jsx("p", { className: "text-sm text-vmb-gray-500", children: "Vencidas" })] }), _jsx("p", { className: "text-3xl font-bold text-red-600", children: vencidas })] }) })] }), _jsx(Card, { children: _jsx(Table, { columns: columns, data: data }) })] }));
};
