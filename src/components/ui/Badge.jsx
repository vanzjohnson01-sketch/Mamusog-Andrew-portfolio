export default function Badge({ children }) {
  return (
    <span className="inline-flex items-center border border-border px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors duration-300 hover:border-accent hover:text-foreground">
      {children}
    </span>
  )
}
