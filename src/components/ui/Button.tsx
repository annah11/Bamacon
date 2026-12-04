import clsx from 'clsx'
import { ArrowUpRight } from 'lucide-react'
import type { ButtonHTMLAttributes } from 'react'
import { RollText } from './RollText'
import { TransitionLink } from './TransitionLink'

type Variant = 'gold' | 'light' | 'dark' | 'outline-light' | 'outline-dark'

const variants: Record<Variant, string> = {
  gold: 'bg-gold text-ink hover:bg-gold-soft',
  light: 'bg-ivory text-ink hover:bg-white',
  dark: 'bg-ink text-ivory hover:bg-navy',
  'outline-light': 'border border-ivory/30 text-ivory hover:border-ivory',
  'outline-dark': 'border border-ink/25 text-ink hover:border-ink',
}

const buttonClasses = (variant: Variant, className?: string) =>
  clsx(
    'group inline-flex items-center gap-3 rounded-full py-2 pr-2 pl-6 text-sm font-semibold tracking-wide transition-colors duration-500',
    variants[variant],
    className,
  )

function ButtonContent({ children }: { children: string }) {
  return (
    <>
      <RollText>{children}</RollText>
      <span className="grid size-9 place-items-center rounded-full bg-current/10 transition-transform duration-700 ease-out-expo group-hover:rotate-45">
        <ArrowUpRight className="size-4" strokeWidth={1.75} />
      </span>
    </>
  )
}

interface ButtonLinkProps {
  to: string
  children: string
  variant?: Variant
  className?: string
}

export function ButtonLink({ to, children, variant = 'gold', className }: ButtonLinkProps) {
  return (
    <TransitionLink to={to} className={buttonClasses(variant, className)}>
      <ButtonContent>{children}</ButtonContent>
    </TransitionLink>
  )
}

interface ExternalButtonLinkProps extends Omit<ButtonLinkProps, 'to'> {
  href: string
}

export function ExternalButtonLink({ href, children, variant = 'gold', className }: ExternalButtonLinkProps) {
  const isWebLink = href.startsWith('http')
  return (
    <a
      href={href}
      className={buttonClasses(variant, className)}
      target={isWebLink ? '_blank' : undefined}
      rel={isWebLink ? 'noreferrer' : undefined}
    >
      <ButtonContent>{children}</ButtonContent>
    </a>
  )
}

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  children: string
  variant?: Variant
}

export function Button({ children, variant = 'gold', className, type = 'button', ...props }: ButtonProps) {
  return (
    <button type={type} className={buttonClasses(variant, className)} {...props}>
      <ButtonContent>{children}</ButtonContent>
    </button>
  )
}
