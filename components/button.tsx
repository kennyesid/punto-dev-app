import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'nav' | 'icon';
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

interface BaseButtonProps {
  children?: ReactNode;
  className?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
}

type NativeButtonProps = BaseButtonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
type LinkButtonProps = BaseButtonProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export type ButtonProps = NativeButtonProps | LinkButtonProps;

/** Renders a native button or, when href is present, an accessible CTA link. */
export default function Button(props: ButtonProps) {
  const { children, className, variant = 'primary', size = 'md' } = props;
  const buttonClassName = cn('punto-button', `punto-button--${variant}`, `punto-button--${size}`, className);

  if ('href' in props && typeof props.href === 'string') {
    const { children: _children, className: _className, variant: _variant, size: _size, ...linkProps } = props;
    return <a className={buttonClassName} {...linkProps}>{children}</a>;
  }

  const { children: _children, className: _className, variant: _variant, size: _size, ...buttonProps } = props;
  return <button className={buttonClassName} {...buttonProps}>{children}</button>;
}
