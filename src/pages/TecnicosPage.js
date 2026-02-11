import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { User, Mail, Phone } from 'lucide-react';
import { PageHeader, Table, Card, Panel } from '../components';
import { tecnicos } from '../mock-data';
export const TecnicosPage = () => {
    const columns = [
        { key: 'nombre', label: 'Nombre', width: '25%' },
        { key: 'email', label: 'Email', width: '25%' },
        { key: 'telefono', label: 'Teléfono', width: '15%' },
        { key: 'especialidades', label: 'Especialidades', width: '20%' },
        { key: 'trabajos', label: 'Trabajos', width: '10%' },
        { key: 'estado', label: 'Estado', width: '10%' }
    ];
    const data = tecnicos.map(tec => ({
        nombre: tec.nombre,
        email: tec.email,
        telefono: tec.telefono,
        especialidades: tec.especialidades.slice(0, 2).join(', '),
        trabajos: tec.trabajosCount,
        estado: (_jsx("span", { className: `px-3 py-1 rounded-full text-xs font-semibold ${tec.estado === 'Activo' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`, children: tec.estado })),
        id: tec.id
    }));
    const activos = tecnicos.filter(t => t.estado === 'Activo').length;
    const totalTrabajos = tecnicos.reduce((sum, t) => sum + t.trabajosCount, 0);
    const promedio = (totalTrabajos / tecnicos.length).toFixed(1);
    return (_jsxs("div", { children: [_jsx(PageHeader, { title: "T\u00E9cnicos", subtitle: "Equipo de especialistas en calibraci\u00F3n", icon: _jsx(User, { className: "text-vmb-accent" }) }), _jsxs("div", { className: "grid grid-cols-3 gap-4 mb-6", children: [_jsx(Card, { className: "p-6", children: _jsxs("div", { className: "text-center", children: [_jsx("p", { className: "text-sm text-vmb-gray-500 mb-1", children: "Total T\u00E9cnicos" }), _jsx("p", { className: "text-3xl font-bold text-vmb-accent", children: tecnicos.length }), _jsxs("p", { className: "text-xs text-green-600 font-semibold", children: [activos, " activos"] })] }) }), _jsx(Card, { className: "p-6", children: _jsxs("div", { className: "text-center", children: [_jsx("p", { className: "text-sm text-vmb-gray-500 mb-1", children: "Total Trabajos" }), _jsx("p", { className: "text-3xl font-bold text-vmb-accent", children: totalTrabajos })] }) }), _jsx(Card, { className: "p-6", children: _jsxs("div", { className: "text-center", children: [_jsx("p", { className: "text-sm text-vmb-gray-500 mb-1", children: "Promedio por T\u00E9cnico" }), _jsx("p", { className: "text-3xl font-bold text-vmb-accent", children: promedio })] }) })] }), _jsx(Card, { children: _jsx(Table, { columns: columns, data: data }) }), _jsx("div", { className: "grid grid-cols-2 gap-6 mt-6", children: tecnicos.map(tec => (_jsx(Panel, { title: tec.nombre, children: _jsxs("div", { className: "space-y-3", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Mail, { size: 16, className: "text-vmb-gray-500" }), _jsx("span", { className: "text-sm text-vmb-text", children: tec.email })] }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Phone, { size: 16, className: "text-vmb-gray-500" }), _jsx("span", { className: "text-sm text-vmb-text", children: tec.telefono })] }), _jsxs("div", { children: [_jsx("p", { className: "text-xs text-vmb-gray-500 uppercase mb-2", children: "Especialidades" }), _jsx("div", { className: "flex flex-wrap gap-2", children: tec.especialidades.map(esp => (_jsx("span", { className: "px-2 py-1 bg-vmb-accent-light text-vmb-accent text-xs rounded", children: esp }, esp))) })] }), _jsx("div", { className: "pt-2 border-t border-vmb-border", children: _jsxs("p", { className: "text-sm text-vmb-text", children: [_jsx("span", { className: "text-vmb-gray-500", children: "Trabajos completados:" }), " ", _jsx("strong", { children: tec.trabajosCount })] }) })] }) }, tec.id))) })] }));
};
