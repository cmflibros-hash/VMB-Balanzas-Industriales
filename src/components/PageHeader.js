import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const PageHeader = ({ title, subtitle, icon, action }) => {
    return (_jsxs("div", { className: "flex justify-between items-start mb-6", children: [_jsxs("div", { className: "flex items-center gap-4", children: [icon && _jsx("div", { className: "text-vmb-accent text-3xl", children: icon }), _jsxs("div", { children: [_jsx("h1", { className: "text-3xl font-bold text-vmb-text", children: title }), subtitle && _jsx("p", { className: "text-vmb-gray-500 mt-1", children: subtitle })] })] }), action && _jsx("div", { children: action })] }));
};
