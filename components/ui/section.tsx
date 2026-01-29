import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  background?: 'white' | 'dark';
}

export const Section = ({ children, id, className = "", background = 'white' }: SectionProps) => {
  const bgClass = background === 'white' ? 'bg-background' : 'bg-surface-dark';
  return (
    <section id={id} className={`py-20 md:py-28  ${bgClass} ${className}`}>
      {children}
    </section>
  );
};