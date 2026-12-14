import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'secondary' | 'whatsapp' | 'light';
type Size = 'md' | 'sm';

const base =
  'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60';
const sizes: Record<Size, string> = { md: 'px-5 py-3 text-base', sm: 'px-4 py-2 text-sm' };
const variants: Record<Variant, string> = {
  primary: 'bg-navy-900 text-white hover:bg-navy-700',
  secondary: 'border border-slate-300 bg-white text-navy-900 hover:border-navy-500 hover:bg-navy-50',
  whatsapp: 'bg-[#128C4A] text-white hover:bg-[#0f7a40]',
  light: 'bg-white text-navy-900 hover:bg-navy-100',
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}
type LinkProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
type NativeProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

export default function Button(props: LinkProps | NativeProps) {
  if (props.href !== undefined) {
    const { variant = 'primary', size = 'md', className, children, ...rest } = props;
    return (
      <a className={cn(base, sizes[size], variants[variant], className)} {...rest}>
        {children}
      </a>
    );
  }
  const { variant = 'primary', size = 'md', className, children, ...rest } = props;
  return (
    <button type="button" className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
    </button>
  );
}
