import React from 'react';

export const Container = ({
  children,
  variant = 'default',
  className = ""
}: {
  children: React.ReactNode,
  variant?: 'default' | 'surface' | 'background',
  className?: string
}) => {
  const variants = {
    default: '',
    surface: 'bg-surface',
    background: 'bg-background'
  };

  return (
    <div className={`${variants[variant]} max-w-6xl mx-auto px-6 ${className}`}>
      {children}
    </div>
  );
};
