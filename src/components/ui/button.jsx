// src/components/ui/button.jsx
import React from "react";
import clsx from "clsx";

/**
 * Shadcn-like Button
 * Props:
 * - variant: default | ghost | outline | link
 * - size: sm | default | lg
 */
export const Button = ({
                           children,
                           className,
                           variant = "default",
                           size = "default",
                           ...props
                       }) => {
    const base = "inline-flex items-center justify-center rounded-md font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
    const variants = {
        default: "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500",
        ghost: "bg-transparent hover:bg-slate-100 text-slate-700 focus:ring-indigo-300",
        outline: "bg-white border border-slate-200 hover:bg-slate-50 text-slate-800 focus:ring-indigo-300",
        link: "bg-transparent underline-offset-4 hover:underline text-indigo-600 px-1 py-0",
    };
    const sizes = {
        sm: "text-sm px-2 py-1 rounded",
        default: "text-sm px-4 py-2 h-10",
        lg: "text-base px-5 py-3 h-12",
    };

    return (
        <button
            className={clsx(base, variants[variant] || variants.default, sizes[size] || sizes.default, className)}
            {...props}
        >
            {children}
        </button>
    );
};