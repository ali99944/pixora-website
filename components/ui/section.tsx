import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  background?: 'white' | 'gray';
}

export const Section = ({ children, id, className = "", background = 'white' }: SectionProps) => {
  const bgClass = background === 'white' ? 'bg-background' : 'bg-surface';
  return (
    <section id={id} className={`py-20 md:py-28 border-b border-border ${bgClass} ${className}`}>
      {children}
    </section>
  );
};