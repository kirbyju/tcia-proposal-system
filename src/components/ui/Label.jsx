import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function Label({ className, required, children, ...props }) {
    return (
        <label
            className={twMerge(
                "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-slate-700 mb-2 block",
                className
            )}
            {...props}
        >
            {children}
            {required && <span className="text-red-500 ml-1">*</span>}
        </label>
    );
}
