import React, { forwardRef } from 'react';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = "", rows = 4, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        rows={rows}
        className={`
          w-full bg-white border border-border px-4 py-2.5 
          text-sm text-foreground placeholder:text-muted/60
          rounded-sm
          focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary 
          disabled:opacity-50 disabled:cursor-not-allowed
          transition-all duration-200
          resize-y min-h-[80px]
          ${className}
        `}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";