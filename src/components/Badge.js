import { jsx as _jsx } from "react/jsx-runtime";
export const Badge = ({ text, status = 'info' }) => {
    const statusClasses = {
        pending: 'bg-vmb-gray-100 text-vmb-text',
        warning: 'bg-orange-100 text-orange-800',
        success: 'bg-green-100 text-green-800',
        danger: 'bg-red-100 text-red-800',
        info: 'bg-vmb-accent-light text-vmb-accent'
    };
    return (_jsx("span", { className: `
        inline-block px-3 py-1 rounded-full text-xs font-semibold
        ${statusClasses[status]}
      `, children: text }));
};
