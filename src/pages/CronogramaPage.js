import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { Calendar, AlertTriangle } from 'lucide-react';
import { PageHeader, Card, Panel } from '../components';
import { balanzas, clientes } from '../mock-data';
export const CronogramaPage = () => {
    const today = new Date();
    const thirtyDaysFromNow = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);
    // Clasificar balanzas
    const vencidas = balanzas.filter(b => new Date(b.proximoVencimiento) < today).sort((a, b) => new Date(a.proximoVencimiento).getTime() - new Date(b.proximoVencimiento).getTime());
    const porVencerProximo = balanzas.filter(b => {
        const venc = new Date(b.proximoVencimiento);
        return venc >= today && venc <= thirtyDaysFromNow;
    }).sort((a, b) => new Date(a.proximoVencimiento).getTime() - new Date(b.proximoVencimiento).getTime());
    const vigentes = balanzas.filter(b => {
        const venc = new Date(b.proximoVencimiento);
        return venc > thirtyDaysFromNow;
    }).sort((a, b) => new Date(a.proximoVencimiento).getTime() - new Date(b.proximoVencimiento).getTime());
    const BalanzaCard = ({ balanza }) => {
        const cliente = clientes.find(c => c.id === balanza.clienteId);
        const vencimiento = new Date(balanza.proximoVencimiento);
        const dias = Math.ceil((vencimiento.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        const borderColor = balanza.estado === 'Vencida' ? 'red' :
            balanza.estado === 'Por Vencer' ? 'orange' :
                'green';
        return (_jsxs(Card, { borderColor: borderColor, className: "p-4", children: [_jsxs("div", { className: "flex justify-between items-start mb-2", children: [_jsxs("div", { children: [_jsxs("p", { className: "font-semibold text-vmb-text", children: [balanza.marca, " ", balanza.modelo] }), _jsx("p", { className: "text-xs text-vmb-gray-500", children: cliente?.nombre })] }), _jsx("span", { className: `text-xs font-bold px-2 py-1 rounded ${balanza.estado === 'Vencida' ? 'bg-red-100 text-red-800' :
                                balanza.estado === 'Por Vencer' ? 'bg-orange-100 text-orange-800' :
                                    'bg-green-100 text-green-800'}`, children: balanza.estado })] }), _jsxs("div", { className: "grid grid-cols-2 gap-2 text-xs", children: [_jsxs("div", { children: [_jsx("p", { className: "text-vmb-gray-500", children: "Serie" }), _jsx("p", { className: "font-mono text-vmb-text", children: balanza.serie })] }), _jsxs("div", { children: [_jsx("p", { className: "text-vmb-gray-500", children: balanza.estado === 'Vencida' ? 'Vencido hace' : 'Vence en' }), _jsxs("p", { className: `font-bold ${dias < 0 ? 'text-red-600' : dias <= 30 ? 'text-orange-600' : 'text-green-600'}`, children: [Math.abs(dias), " d\u00EDas"] })] })] }), _jsxs("div", { className: "mt-2 pt-2 border-t border-vmb-border text-xs", children: [_jsx("p", { className: "text-vmb-gray-600", children: "Pr\u00F3ximo vencimiento:" }), _jsx("p", { className: "font-semibold text-vmb-text", children: vencimiento.toLocaleDateString('es-CL') })] })] }));
    };
    return (_jsxs("div", { children: [_jsx(PageHeader, { title: "Cronograma de Vencimientos", subtitle: "Planificaci\u00F3n de recalibraciones y visitas t\u00E9cnicas", icon: _jsx(Calendar, { className: "text-vmb-accent" }) }), vencidas.length > 0 && (_jsxs("div", { className: "mb-6", children: [_jsxs("div", { className: "flex items-center gap-2 mb-4", children: [_jsx(AlertTriangle, { className: "text-vmb-danger", size: 24 }), _jsxs("h2", { className: "text-lg font-bold text-vmb-text", children: ["Certificados Vencidos (", vencidas.length, ")"] })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: vencidas.map(balanza => (_jsx(BalanzaCard, { balanza: balanza }, balanza.id))) })] })), porVencerProximo.length > 0 && (_jsxs("div", { className: "mb-6", children: [_jsxs("div", { className: "flex items-center gap-2 mb-4", children: [_jsx(AlertTriangle, { className: "text-vmb-warning", size: 24 }), _jsxs("h2", { className: "text-lg font-bold text-vmb-text", children: ["Por Vencer en Pr\u00F3ximos 30 D\u00EDas (", porVencerProximo.length, ")"] })] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: porVencerProximo.map(balanza => (_jsx(BalanzaCard, { balanza: balanza }, balanza.id))) })] })), vigentes.length > 0 && (_jsxs("div", { children: [_jsxs("h2", { className: "text-lg font-bold text-vmb-text mb-4", children: ["Vigentes (", vigentes.length, ")"] }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: [vigentes.slice(0, 6).map(balanza => (_jsx(BalanzaCard, { balanza: balanza }, balanza.id))), vigentes.length > 6 && (_jsx(Card, { className: "p-4 flex items-center justify-center", children: _jsxs("p", { className: "text-vmb-gray-500 font-semibold", children: ["y ", vigentes.length - 6, " m\u00E1s..."] }) }))] })] })), _jsx("div", { className: "grid grid-cols-4 gap-4 mt-8", children: _jsx(Panel, { title: "Resumen", children: _jsxs("div", { className: "space-y-3 text-center", children: [_jsxs("div", { children: [_jsx("p", { className: "text-xs text-vmb-gray-500 uppercase", children: "Total Balanzas" }), _jsx("p", { className: "text-2xl font-bold text-vmb-accent", children: balanzas.length })] }), _jsxs("div", { className: "pt-2 border-t border-vmb-border", children: [_jsxs("p", { className: "text-xs text-red-600 font-semibold", children: ["Vencidas: ", vencidas.length] }), _jsxs("p", { className: "text-xs text-orange-600 font-semibold", children: ["Por vencer: ", porVencerProximo.length] }), _jsxs("p", { className: "text-xs text-green-600 font-semibold", children: ["Vigentes: ", vigentes.length] })] })] }) }) })] }));
};
