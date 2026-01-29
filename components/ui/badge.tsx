import { twMerge } from 'tailwind-merge';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'neutral' | 'outline' | 'success' | 'warning' | 'destructive' | 'dark';
  className?: string;
  icon?: React.ReactNode;
}

export const Badge = ({ children, variant = 'default', className, icon }: BadgeProps) => {
  const variants = {
    default: "bg-primary-light text-primary",
    neutral: "bg-slate-100 text-slate-800",
    dark: "bg-surface-dark text-white",
    outline: "bg-transparent border border-black text-black",
    success: "bg-green-100 text-green-700",
    warning: "bg-yellow-100 text-yellow-800",
    destructive: "bg-destructive-light text-destructive",
  };

  return (
    <span className={twMerge(
      "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-bold uppercase tracking-wider mb-5",
      variants[variant],
      className
    )}>
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </span>
  );
};