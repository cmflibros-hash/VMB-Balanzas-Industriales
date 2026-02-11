import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Users, Scale, Award, FileText, Wrench, User, Ticket, Calendar, Home, Menu, X } from 'lucide-react';
export const AppLayout = () => {
    const [sidebarOpen, setSidebarOpen] = React.useState(true);
    const location = useLocation();
    const navItems = [
        { path: '/', label: 'Dashboard', icon: _jsx(Home, { size: 20 }) },
        { path: '/clientes', label: 'Clientes', icon: _jsx(Users, { size: 20 }) },
        { path: '/balanzas', label: 'Balanzas', icon: _jsx(Scale, { size: 20 }) },
        { path: '/certificados', label: 'Certificados', icon: _jsx(Award, { size: 20 }) },
        { path: '/cotizaciones', label: 'Cotizaciones', icon: _jsx(FileText, { size: 20 }) },
        { path: '/ordenes', label: 'Órdenes', icon: _jsx(Wrench, { size: 20 }) },
        { path: '/tecnicos', label: 'Técnicos', icon: _jsx(User, { size: 20 }) },
        { path: '/tickets', label: 'Tickets', icon: _jsx(Ticket, { size: 20 }) },
        { path: '/cronograma', label: 'Cronograma', icon: _jsx(Calendar, { size: 20 }) },
    ];
    const isActive = (path) => location.pathname === path;
    return (_jsxs("div", { className: "flex h-screen bg-vmb-bg", children: [_jsxs("aside", { className: `
          bg-white border-r border-vmb-border transition-all duration-300
          ${sidebarOpen ? 'w-64' : 'w-20'}
          overflow-hidden flex flex-col
        `, children: [_jsxs("div", { className: "p-4 border-b border-vmb-border flex items-center justify-between", children: [sidebarOpen && (_jsxs("div", { children: [_jsx("h1", { className: "text-lg font-bold text-vmb-accent", children: "VMB" }), _jsx("p", { className: "text-xs text-vmb-gray-500", children: "Certific. Balanzas" })] })), _jsx("button", { onClick: () => setSidebarOpen(!sidebarOpen), className: "p-1 hover:bg-vmb-gray-100 rounded-md", children: sidebarOpen ? _jsx(X, { size: 20 }) : _jsx(Menu, { size: 20 }) })] }), _jsx("nav", { className: "flex-1 overflow-y-auto py-4", children: navItems.map(item => (_jsxs(Link, { to: item.path, className: `
                flex items-center gap-3 px-4 py-3 mx-2 rounded-md
                transition-colors duration-200
                ${isActive(item.path)
                                ? 'bg-vmb-accent-light text-vmb-accent font-semibold'
                                : 'text-vmb-text hover:bg-vmb-gray-100'}
              `, title: !sidebarOpen ? item.label : '', children: [item.icon, sidebarOpen && _jsx("span", { children: item.label })] }, item.path))) }), sidebarOpen && (_jsxs("div", { className: "p-4 border-t border-vmb-border text-xs text-vmb-gray-500", children: [_jsx("p", { children: "v1.0.0" }), _jsx("p", { children: "\u00A9 2024 VMB Ltda." })] }))] }), _jsx("main", { className: "flex-1 overflow-auto", children: _jsx("div", { className: "p-8", children: _jsx(Outlet, {}) }) })] }));
};
