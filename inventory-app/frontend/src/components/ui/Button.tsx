import React from "react";
import { cn } from "../../lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "link";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "secondary", size = "md", isLoading, children, disabled, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aws-blue disabled:pointer-events-none disabled:opacity-50 text-sm";
    
    const variants = {
      primary: "bg-aws-orange text-white hover:bg-aws-orange-hover border border-transparent dark:text-white",
      secondary: "bg-white dark:bg-slate-800 text-aws-text dark:text-slate-200 border border-slate-400 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700",
      outline: "border border-aws-border dark:border-slate-600 bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800 text-aws-text dark:text-slate-200",
      ghost: "hover:bg-slate-100 dark:hover:bg-slate-800 text-aws-text dark:text-slate-200",
      danger: "bg-red-600 text-white hover:bg-red-700 border border-transparent",
      link: "text-aws-blue dark:text-blue-400 hover:underline bg-transparent border-transparent p-0 font-normal",
    };

    const sizes = {
      sm: "h-7 px-3",
      md: "h-8 px-4",
      lg: "h-10 px-6",
      icon: "h-8 w-8",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], variant !== "link" && sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : null}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
