import React from 'react';

interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  children: React.ReactNode;
}

export const Label = ({ children, className = "", ...props }: LabelProps) => {
  return (
    <label 
      className={`block text-xs font-bold uppercase tracking-wider text-muted mb-2 ${className}`}
      {...props}
    >
      {children}
    </label>
  );
};