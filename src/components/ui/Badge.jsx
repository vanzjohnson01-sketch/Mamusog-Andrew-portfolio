import { cn } from '@/lib/utils'

export default function Badge({ children, variant = 'default', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors duration-300',
        variant === 'accent'
          ? 'border-accent/40 bg-accent/12 text-foreground'
          : 'border-border bg-white/[0.03] text-muted hover:border-border-strong hover:text-foreground',
        className,
      )}
    >
      {children}
    </span>
  )
}
