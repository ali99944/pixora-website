import React from 'react';
import { Loader2 } from 'lucide-react';
import { cva, type VariantProps } from 'class-variance-authority';
import { twMerge } from 'tailwind-merge';

// --- Styles Configuration (CVA) --------------------------------- //

const buttonVariants = cva(
  "inline-flex items-center justify-center font-medium transition-all rounded-sm focus:outline-none disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
  {
    variants: {
      variant: {
        solid: "border border-transparent text-white", // Color classes applied separately or via compound variants
        outline: "bg-transparent border",
        ghost: "bg-transparent hover:bg-opacity-10 dark:hover:bg-opacity-20",
        link: "bg-transparent underline-offset-4 hover:underline",
      },
      color: {
        primary: "", // Specific styles dealt with in compound variants to avoid massive CSS duplication if possible, or defined here.
        secondary: "",
        accent: "",
        destructive: "",
        white: "",
        dark: "",
      },
      size: {
        sm: "h-9 px-4 text-[13px]",
        md: "h-10 px-6 text-sm",
        lg: "h-12 px-8 text-base",
        icon: "h-9 w-9 p-0",
      },
      loading: {
        true: "cursor-wait",
      }
    },
    compoundVariants: [
      // --- Solid Variants ---
      { variant: 'solid', color: 'primary', class: "bg-primary hover:bg-primary-hover" },
      { variant: 'solid', color: 'secondary', class: "bg-secondary hover:bg-secondary-hover text-white" },
      { variant: 'solid', color: 'accent', class: "bg-accent text-black hover:bg-accent-hover" },
      { variant: 'solid', color: 'destructive', class: "bg-destructive hover:bg-destructive-hover text-white" },
      { variant: 'solid', color: 'white', class: "bg-white text-slate-900 hover:bg-white/90 border-slate-200" }, // Added border for visibility on white bg if needed, or purely white
      { variant: 'solid', color: 'dark', class: "bg-slate-900 text-white hover:bg-slate-800" },

      // --- Outline Variants ---
      { variant: 'outline', color: 'primary', class: "border-primary text-primary hover:bg-primary/5" },
      { variant: 'outline', color: 'secondary', class: "border-secondary text-secondary hover:bg-secondary/5" },
      { variant: 'outline', color: 'accent', class: "border-accent text-accent-hover hover:bg-accent/5" },
      { variant: 'outline', color: 'destructive', class: "border-destructive text-destructive hover:bg-destructive/5" },
      { variant: 'outline', color: 'white', class: "border-white text-white hover:bg-white hover:text-slate-900" },
      { variant: 'outline', color: 'dark', class: "border-slate-900 text-slate-900 hover:bg-slate-900/5" },

      // --- Ghost Variants ---
      { variant: 'ghost', color: 'primary', class: "text-primary hover:bg-primary/10" },
      { variant: 'ghost', color: 'secondary', class: "text-secondary hover:bg-secondary/10" },
      { variant: 'ghost', color: 'accent', class: "text-accent-hover hover:bg-accent/10" },
      { variant: 'ghost', color: 'destructive', class: "text-destructive hover:bg-destructive/10" },
      { variant: 'ghost', color: 'white', class: "text-white hover:bg-white/10" },
      { variant: 'ghost', color: 'dark', class: "text-slate-900 hover:bg-slate-900/10" },

      // --- Link Variants ---
      { variant: 'link', color: 'primary', class: "text-primary" },
      { variant: 'link', color: 'secondary', class: "text-secondary" },
      { variant: 'link', color: 'accent', class: "text-accent-hover" },
      { variant: 'link', color: 'destructive', class: "text-destructive" },
      { variant: 'link', color: 'white', class: "text-white" },
      { variant: 'link', color: 'dark', class: "text-slate-900" },
    ],
    defaultVariants: {
      variant: "solid",
      color: "primary",
      size: "sm",
    },
  }
);

// --- Component -------------------------------------------------- //

// Extended variant type to include backward compatibility aliases
type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'link';
type ButtonColor = 'primary' | 'secondary' | 'accent' | 'destructive' | 'white' | 'dark';

export interface ButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'color'>,
  Omit<VariantProps<typeof buttonVariants>, 'variant' | 'color'> {
  variant?: ButtonVariant;
  color?: ButtonColor;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  loading?: boolean;
}

export const Button = ({
  children,
  variant = 'solid',
  color,
  size,
  className,
  startIcon,
  endIcon,
  loading = false,
  disabled,
  ...props
}: ButtonProps) => {

  // Backward compatibility & simplified visual mapping
  let mappedVariant: 'solid' | 'outline' | 'ghost' | 'link' = 'solid';
  let mappedColor: ButtonColor = color || 'primary';

  switch (variant) {
    case 'solid':
      mappedVariant = 'solid';
      if (!color) mappedColor = 'primary';
      break;
    case 'outline':
      mappedVariant = 'outline';
      // Default outline is often dark/black in this design system, but let's default to primary or dark if not specified
      if (!color) mappedColor = 'dark';
      break;
    case 'link':
      mappedVariant = 'link';
      if (!color) mappedColor = 'dark'; // Text buttons usually neutral unless specified
      break;
    case 'ghost':
      mappedVariant = 'ghost';
      if (!color) mappedColor = 'dark';
      break;
    default:
      mappedVariant = 'solid';
      mappedColor = 'primary';
  }

  // If user explicitly passed 'outline-white' in previous version, we catch it? 
  // The user asked for it previously but now we have generalized logic.
  // Using variant='outline' color='white' achieves 'outline-white'.

  if (variant === ('outline-white' as any)) {
    mappedVariant = 'outline';
    mappedColor = 'white';
  }

  return (
    <button
      className={twMerge(
        buttonVariants({ variant: mappedVariant, color: mappedColor, size, loading }), 
        "active:",
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {!loading && startIcon && <span className="mr-2 inline-flex">{startIcon}</span>}
      <div className="uppercase">
        {children}
      </div>
      {!loading && endIcon && <span className="ml-2 inline-flex">{endIcon}</span>}
    </button>
  );
};