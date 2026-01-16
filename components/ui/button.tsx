import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'accent' | 'destructive' | 'text';
  icon?: boolean;
}

export const Button = ({ children, variant = 'primary', className = "", icon = false, ...props }: ButtonProps) => {
  const base = "cursor-pointer uppercase inline-flex items-center justify-center h-9 px-4 text-[13px] font-medium transition-all rounded-sm focus:outline-none cursor-pointer";
  
  const variants = {
    primary: "bg-primary text-white hover:bg-primary-hover",
    secondary: "bg-secondary text-white hover:bg-secondary-hover",
    accent: "bg-accent text-black hover:bg-accent-hover",
    destructive: "",
    outline: "bg-transparent border border-black text-black hover:text-primary hover:border-primary hover:bg-primary/5",
    text: "text-muted hover:text-primary px-0 h-auto font-semibold",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
      {icon && <ArrowRight className="ml-2 w-3.5 h-3.5" />}
    </button>
  );
};