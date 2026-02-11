import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Users, Phone, Mail, MapPin } from 'lucide-react';
import { PageHeader, Table, Button, Card, Panel } from '../components';
import { clientes, balanzas, certificados, cotizaciones, ordenesTrabajo } from '../mock-data';
export const ClientesPage = () => {
    const [selectedClient, setSelectedClient] = useState(null);
    const client = selectedClient ? clientes.find(c => c.id === selectedClient) : null;
    const clientBalanzas = client ? balanzas.filter(b => b.clienteId === client.id) : [];
    const clientCerts = client ? certificados.filter(c => c.clienteId === client.id) : [];
    const clientCots = client ? cotizaciones.filter(c => c.clienteId === client.id) : [];
    const clientOTs = client ? ordenesTrabajo.filter(o => o.clienteId === client.id) : [];
    const columns = [
        { key: 'nombre', label: 'Nombre', width: '25%' },
        { key: 'rut', label: 'RUT', width: '15%' },
        { key: 'contacto', label: 'Contacto', width: '20%' },
        { key: 'tipo', label: 'Tipo', width: '15%' },
        { key: 'estado', label: 'Estado', width: '10%' },
        { key: 'balanzas', label: 'Balanzas', width: '10%' }
    ];
    const data = clientes.map(c => ({
        nombre: c.nombre,
        rut: c.rut,
        contacto: c.contacto,
        tipo: c.tipo,
        estado: _jsx("span", { className: `px-3 py-1 rounded-full text-xs font-semibold ${c.estado === 'Activo' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`, children: c.estado }),
        balanzas: c.balanzasCount,
        id: c.id
    }));
    return (_jsxs("div", { children: [_jsx(PageHeader, { title: "Clientes", subtitle: "Gesti\u00F3n de clientes y contactos", icon: _jsx(Users, { className: "text-vmb-accent" }), action: _jsx(Button, { variant: "primary", children: "+ Nuevo Cliente" }) }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [_jsx("div", { className: "lg:col-span-2", children: _jsx(Card, { children: _jsx(Table, { columns: columns, data: data, onRowClick: (_row, idx) => setSelectedClient(clientes[idx].id), rowClassName: (_row, idx) => selectedClient === clientes[idx].id ? 'bg-vmb-accent-light' : '' }) }) }), client && (_jsxs("div", { className: "space-y-4", children: [_jsx(Panel, { title: "Datos del Cliente", children: _jsxs("div", { className: "space-y-3", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs text-vmb-gray-500 uppercase", children: "Nombre" }), _jsx("p", { className: "font-semibold text-vmb-text", children: client.nombre })] }), _jsxs("div", { children: [_jsx("p", { className: "text-xs text-vmb-gray-500 uppercase", children: "RUT" }), _jsx("p", { className: "font-mono text-vmb-text", children: client.rut })] }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Phone, { size: 16, className: "text-vmb-gray-500" }), _jsx("span", { className: "text-vmb-text", children: client.telefono })] }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Mail, { size: 16, className: "text-vmb-gray-500" }), _jsx("span", { className: "text-vmb-text text-sm", children: client.email })] }), _jsxs("div", { className: "flex items-start gap-2", children: [_jsx(MapPin, { size: 16, className: "text-vmb-gray-500 mt-1" }), _jsxs("div", { className: "text-sm text-vmb-text", children: [_jsx("p", { children: client.direccion }), _jsx("p", { children: client.ciudad })] })] })] }) }), _jsx(Panel, { title: "Resumen", children: _jsxs("div", { className: "space-y-2", children: [_jsxs("div", { className: "flex justify-between", children: [_jsx("p", { className: "text-vmb-gray-600", children: "Balanzas" }), _jsx("p", { className: "font-bold text-vmb-accent", children: clientBalanzas.length })] }), _jsxs("div", { className: "flex justify-between", children: [_jsx("p", { className: "text-vmb-gray-600", children: "Certificados" }), _jsx("p", { className: "font-bold text-vmb-accent", children: clientCerts.length })] }), _jsxs("div", { className: "flex justify-between", children: [_jsx("p", { className: "text-vmb-gray-600", children: "Cotizaciones" }), _jsx("p", { className: "font-bold text-vmb-accent", children: clientCots.length })] }), _jsxs("div", { className: "flex justify-between", children: [_jsx("p", { className: "text-vmb-gray-600", children: "\u00D3rdenes" }), _jsx("p", { className: "font-bold text-vmb-accent", children: clientOTs.length })] })] }) }), clientBalanzas.length > 0 && (_jsx(Panel, { title: `Balanzas (${clientBalanzas.length})`, children: _jsx("div", { className: "space-y-2", children: clientBalanzas.map(b => (_jsxs("div", { className: "text-sm border-b border-vmb-border pb-2 last:border-0", children: [_jsxs("p", { className: "font-medium text-vmb-text", children: [b.marca, " ", b.modelo] }), _jsxs("p", { className: "text-xs text-vmb-gray-500", children: ["Serie: ", b.serie] }), _jsx("p", { className: `text-xs font-semibold mt-1 ${b.estado === 'Vigente' ? 'text-green-600' :
                                                    b.estado === 'Por Vencer' ? 'text-orange-600' :
                                                        'text-red-600'}`, children: b.estado })] }, b.id))) }) }))] }))] })] }));
};
