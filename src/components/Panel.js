import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const Panel = ({ children, title, className = '' }) => {
    return (_jsxs("div", { className: `bg-white border border-vmb-border rounded-lg p-6 ${className}`, children: [title && (_jsx("h2", { className: "text-lg font-bold text-vmb-text mb-4 pb-3 border-b border-vmb-border", children: title })), children] }));
};
