import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const Table = ({ columns, data, striped = true, onRowClick, rowClassName }) => {
    return (_jsxs("div", { className: "overflow-x-auto border border-vmb-border rounded-lg", children: [_jsxs("table", { className: "w-full", children: [_jsx("thead", { className: "bg-vmb-gray-100 border-b border-vmb-border", children: _jsx("tr", { children: columns.map(col => (_jsx("th", { style: { width: col.width }, className: "px-4 py-3 text-left text-sm font-semibold text-vmb-text", children: col.label }, col.key))) }) }), _jsx("tbody", { children: data.map((row, idx) => (_jsx("tr", { onClick: onRowClick ? () => onRowClick(row, idx) : undefined, className: `
                border-b border-vmb-border transition-colors
                ${striped && idx % 2 === 1 ? 'bg-vmb-gray-50' : 'bg-white'}
                ${onRowClick ? 'cursor-pointer hover:bg-vmb-accent-light' : ''}
                ${rowClassName ? rowClassName(row, idx) : ''}
              `, children: columns.map(col => (_jsx("td", { className: "px-4 py-3 text-sm text-vmb-text", children: row[col.key] }, col.key))) }, idx))) })] }), data.length === 0 && (_jsx("div", { className: "py-8 text-center text-vmb-gray-500", children: "No hay datos para mostrar" }))] }));
};
