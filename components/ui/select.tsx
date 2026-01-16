'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps {
  options: SelectOption[];
  placeholder?: string;
  label?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export const Select = ({ options, placeholder = "Select option", onChange, className = "" }: SelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<SelectOption | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (option: SelectOption) => {
    setSelected(option);
    setIsOpen(false);
    if (onChange) onChange(option.value);
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`
          w-full flex items-center justify-between
          bg-white border px-4 py-2.5 rounded-sm text-sm
          transition-all duration-200
          ${isOpen ? 'border-primary ring-1 ring-primary' : 'border-border hover:border-primary'}
        `}
      >
        <span className={selected ? "text-foreground font-medium" : "text-muted"}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown 
          className={`w-4 h-4 text-muted transition-transform duration-200 ${isOpen ? 'rotate-180 text-primary' : ''}`} 
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute z-50 w-full mt-1 bg-white border border-border shadow-lg rounded-sm py-1 animate-in fade-in zoom-in-95 duration-100">
          <div className="max-h-60 overflow-y-auto">
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => handleSelect(option)}
                className={`
                  w-full text-left px-4 py-2.5 text-sm flex items-center justify-between
                  hover:bg-slate-50 transition-colors
                  ${selected?.value === option.value ? 'bg-indigo-50 text-primary font-medium' : 'text-foreground'}
                `}
              >
                {option.label}
                {selected?.value === option.value && (
                  <Check className="w-3.5 h-3.5 text-primary" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};