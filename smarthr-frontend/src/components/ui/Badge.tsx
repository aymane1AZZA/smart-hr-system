import { HTMLAttributes } from 'react';

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: 'success' | 'warning' | 'danger' | 'info';
};

const palette = {
  success: 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20',
  warning: 'bg-amber-500/10 text-amber-300 border border-amber-500/20',
  danger: 'bg-rose-500/10 text-rose-300 border border-rose-500/20',
  info: 'bg-sky-500/10 text-sky-300 border border-sky-500/20'
};

const Badge = ({ className = '', variant = 'info', children, ...props }: BadgeProps) => (
  <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${palette[variant]} ${className}`} {...props}>
    {children}
  </span>
);

export default Badge;
