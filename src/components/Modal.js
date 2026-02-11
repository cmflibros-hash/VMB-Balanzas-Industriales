import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { X } from 'lucide-react';
export const Modal = ({ isOpen, title, children, onClose, footer }) => {
    if (!isOpen)
        return null;
    return (_jsx("div", { className: "fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50", children: _jsxs("div", { className: "bg-white rounded-lg shadow-lg max-w-2xl w-full mx-6", children: [_jsxs("div", { className: "flex justify-between items-center px-6 py-4 border-b border-vmb-border", children: [_jsx("h2", { className: "text-xl font-bold text-vmb-text", children: title }), _jsx("button", { onClick: onClose, className: "text-vmb-gray-500 hover:text-vmb-text", children: _jsx(X, { size: 24 }) })] }), _jsx("div", { className: "px-6 py-4", children: children }), footer && (_jsx("div", { className: "px-6 py-4 border-t border-vmb-border flex justify-end gap-3", children: footer }))] }) }));
};
