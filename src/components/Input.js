import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const Input = ({ type = 'text', placeholder = '', value, onChange, label, disabled = false, className = '' }) => {
    return (_jsxs("div", { className: "w-full", children: [label && (_jsx("label", { className: "block text-sm font-medium text-vmb-text mb-1", children: label })), _jsx("input", { type: type, placeholder: placeholder, value: value, onChange: onChange, disabled: disabled, className: `
          w-full px-3 py-2 border border-vmb-border rounded-md
          text-vmb-text placeholder-vmb-gray-500
          focus:outline-none focus:ring-2 focus:ring-vmb-accent
          disabled:bg-vmb-gray-100 disabled:cursor-not-allowed
          ${className}
        ` })] }));
};
