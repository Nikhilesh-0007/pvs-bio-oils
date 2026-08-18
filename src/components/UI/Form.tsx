import React from 'react';

// Form Label
export const Label = React.forwardRef<HTMLLabelElement, React.LabelHTMLAttributes<HTMLLabelElement>>(
  ({ className = '', ...props }, ref) => (
    <label
      ref={ref}
      className={`text-xs font-semibold uppercase tracking-wider text-navy-primary font-heading ${className}`}
      {...props}
    />
  )
);
Label.displayName = 'Label';

// Form Input
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', error, ...props }, ref) => (
    <input
      ref={ref}
      className={`flex h-10 w-full rounded-md border ${
        error ? 'border-red-500 focus:ring-red-500' : 'border-border-soft focus:ring-gold-primary'
      } bg-white px-3 py-2 text-sm text-text-charcoal placeholder:text-text-slate/60 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 ${className}`}
      {...props}
    />
  )
);
Input.displayName = 'Input';

// Form Textarea
interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className = '', error, ...props }, ref) => (
    <textarea
      ref={ref}
      className={`flex min-h-[80px] w-full rounded-md border ${
        error ? 'border-red-500 focus:ring-red-500' : 'border-border-soft focus:ring-gold-primary'
      } bg-white px-3 py-2 text-sm text-text-charcoal placeholder:text-text-slate/60 focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 ${className}`}
      {...props}
    />
  )
);
Textarea.displayName = 'Textarea';

// Form Select
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
}
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className = '', error, children, ...props }, ref) => (
    <select
      ref={ref}
      className={`flex h-10 w-full rounded-md border ${
        error ? 'border-red-500 focus:ring-red-500' : 'border-border-soft focus:ring-gold-primary'
      } bg-white px-3 py-2 text-sm text-text-charcoal focus:outline-none focus:ring-2 focus:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 ${className}`}
      {...props}
    >
      {children}
    </select>
  )
);
Select.displayName = 'Select';

// Form Error Message
export const FormError: React.FC<{ message?: string }> = ({ message }) => {
  if (!message) return null;
  return (
    <span className="text-xs text-red-500 font-medium mt-1 block">
      {message}
    </span>
  );
};
FormError.displayName = 'FormError';
