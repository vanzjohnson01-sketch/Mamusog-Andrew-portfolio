import { cn } from '@/lib/utils'

const baseStyles =
  'inline-flex items-center justify-center gap-3 border px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] transition-colors duration-300'

const variantStyles = {
  primary: 'border-accent bg-accent text-foreground hover:bg-transparent hover:text-accent',
  outline: 'border-border text-foreground hover:border-accent hover:bg-hover hover:text-accent',
}

export default function Button({ href, variant = 'primary', className, children, ...props }) {
  const classes = cn(baseStyles, variantStyles[variant], className)

  if (href) {
    const isExternal = /^https?:\/\//.test(href)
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
