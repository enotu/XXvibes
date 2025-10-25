// src/components/ui/separator.jsx
import React from "react";
import clsx from "clsx";

/**
 * Horizontal separator/divider
 */
export const Separator = ({ vertical = false, className = "", ...props }) => {
    if (vertical) {
        return <div className={clsx("w-px bg-slate-100 h-full", className)} {...props} />;
    }
    return <div className={clsx("w-full h-px bg-slate-100", className)} {...props} />;
};