
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'pink' | 'amber' | 'outline' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  children, 
  className, 
  ...props 
}) => {
  const baseStyles = "font-bold rounded-2xl transition-all active:scale-95 flex items-center justify-center gap-2 shadow-md hover:shadow-lg";
  
  const variants = {
    primary: "bg-emerald-500 hover:bg-emerald-600 text-white",
    secondary: "bg-violet-500 hover:bg-violet-600 text-white",
    pink: "bg-pink-500 hover:bg-pink-600 text-white",
    amber: "bg-amber-500 hover:bg-amber-600 text-white",
    outline: "border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50",
    glass: "bg-white/30 backdrop-blur-md text-emerald-900 border border-white/40 hover:bg-white/40"
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-xl"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};
