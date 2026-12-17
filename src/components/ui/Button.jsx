import Link from 'next/link'
import { cn } from '@/lib/utils'

const baseStyles =
  'inline-flex items-center justify-center gap-2.5 rounded-full border px-6 py-3 font-mono text-[11px] uppercase tracking-[0.18em] transition-all duration-300 active:scale-[0.98]'

const variantStyles = {
  primary:
    'border-accent bg-accent text-foreground shadow-lg shadow-accent/20 hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-accent/35',
  outline:
    'border-border-strong bg-surface/60 text-foreground backdrop-blur-md hover:-translate-y-0.5 hover:border-accent/70 hover:bg-hover hover:text-foreground',
  ghost:
    'border-transparent bg-transparent text-muted hover:bg-hover hover:text-foreground',
}

export default function Button({ href, variant = 'primary', className, children, ...props }) {
  const classes = cn(baseStyles, variantStyles[variant], className)

  if (href) {
    const isExternal = /^https?:\/\//.test(href)
    const isInternalRoute = href.startsWith('/') && !props.download && !href.endsWith('.pdf')

    if (isInternalRoute) {
      return (
        <Link href={href} className={classes} {...props}>
          {children}
        </Link>
      )
    }

    const externalProps = isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <a href={href} className={classes} {...externalProps} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
