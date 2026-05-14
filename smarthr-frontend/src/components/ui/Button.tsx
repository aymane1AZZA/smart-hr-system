import { ButtonHTMLAttributes, DetailedHTMLProps } from 'react';

type ButtonProps = DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
};

const Button = ({ className = '', variant = 'primary', ...props }: ButtonProps) => {
  const variantClasses =
    variant === 'primary'
      ? 'bg-gradient-to-r from-blue-500 to-violet-500 text-white shadow-glow hover:brightness-110'
      : variant === 'secondary'
      ? 'border border-slate-700 bg-slate-900 text-slate-100 hover:bg-slate-800'
      : 'bg-transparent text-slate-200 hover:bg-slate-800';

  return (
    <button
      className={`inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-slate-300/30 ${variantClasses} ${className}`}
      {...props}
    />
  );
};

export default Button;
