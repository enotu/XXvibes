// src/components/ui/shell.jsx
import React from "react";
import clsx from "clsx";

/**
 * Shell / Layout primitives (shadcn-style)
 * - Shell: wrapper, can accept `container={false}` to remove centered container
 * - ShellHeader / ShellBody have sensible defaults but are flexible via className
 */

export const Shell = ({ children, className = "", container = true, ...props }) => {
    if (container) {
        return (
            <div className={clsx(className)} {...props}>
                <div className="max-w-7xl mx-auto px-6">{children}</div>
            </div>
        );
    }
    return (
        <div className={clsx(className)} {...props}>
            {children}
        </div>
    );
};

export const ShellHeader = ({ children, className = "", ...props }) => (
    <header className={clsx("w-full flex items-center justify-between", className)} {...props}>
        {children}
    </header>
);

export const ShellBody = ({ children, className = "", ...props }) => (
    <main className={clsx("w-full", className)} {...props}>
        {children}
    </main>
);