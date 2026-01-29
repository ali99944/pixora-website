import React, { forwardRef } from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> { }

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = "", rows = 4, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        rows={rows}
        className={`
          w-full bg-white border border-border-dark px-4 py-3
          text-sm text-slate-900 placeholder:text-slate-400
          rounded-sm
          focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary 
          disabled:opacity-50 disabled:cursor-not-allowed
          transition-all duration-200
          resize-y min-h-[120px]
          ${className}
        `}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";