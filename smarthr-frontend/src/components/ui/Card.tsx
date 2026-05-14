import { HTMLAttributes } from 'react';

const Card = ({ className = '', children, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={`glass-panel rounded-[28px] border border-white/10 p-6 shadow-soft ${className}`} {...props}>
    {children}
  </div>
);

export default Card;
