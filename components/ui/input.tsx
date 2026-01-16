import React, { forwardRef } from 'react';

interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", prefix, suffix, ...props }, ref) => {
    return (
      <div className={`
        group flex items-center w-full bg-white border border-border rounded-sm
        focus-within:border-primary focus-within:ring-1 focus-within:ring-primary
        transition-all duration-200 ease-in-out
        ${props.disabled ? 'opacity-50 cursor-not-allowed bg-slate-50' : ''}
        ${className}
      `}>
        {/* Prefix Slot */}
        {prefix && (
          <div className="pl-3 pr-2 text-muted select-none flex items-center justify-center">
            {prefix}
          </div>
        )}

        <input
          ref={ref}
          className="
            flex-1 w-full bg-transparent border-0 py-2 px-3
            text-sm text-foreground placeholder:text-muted/50
            focus:ring-0 focus:outline-none
          "
          {...props}
        />

        {/* Suffix Slot */}
        {suffix && (
          <div className="pr-3 pl-2 text-muted select-none flex items-center justify-center">
            {suffix}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";