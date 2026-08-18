import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'navy' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', size = 'md', children, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center font-heading font-semibold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
    
    const variants = {
      primary: 'bg-gold-primary text-navy-primary hover:bg-gold-bright hover:shadow-lg hover:shadow-gold-primary/20 focus:ring-gold-bright',
      secondary: 'bg-gold-light text-navy-primary hover:bg-gold-primary hover:shadow-lg focus:ring-gold-primary',
      outline: 'border-2 border-gold-primary text-gold-primary hover:bg-gold-primary hover:text-navy-primary focus:ring-gold-primary',
      navy: 'bg-navy-primary text-white hover:bg-navy-surface hover:shadow-lg focus:ring-navy-surface',
      ghost: 'text-navy-primary hover:bg-navy-primary/10 focus:ring-navy-primary dark:text-white dark:hover:bg-white/10',
    };
    
    const sizes = {
      sm: 'px-3 py-1.5 text-xs',
      md: 'px-5 py-2.5 text-sm',
      lg: 'px-8 py-3.5 text-base',
    };

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
export default Button;
