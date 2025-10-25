// src/components/ui/avatar.jsx
import React from "react";
import clsx from "clsx";

/**
 * Simple shadcn-like Avatar
 * - size: sm | md | lg
 * - fallback: string / children
 */
export const Avatar = ({ children, className = "", size = "md", fallback = null, ...props }) => {
    const sizes = {
        sm: "w-8 h-8 text-sm",
        md: "w-12 h-12 text-sm",
        lg: "w-16 h-16 text-2xl",
    };

    return (
        <div
            className={clsx("inline-flex items-center justify-center rounded-full bg-slate-200 text-slate-700 overflow-hidden", sizes[size], className)}
            {...props}
        >
            {children || fallback}
        </div>
    );
};