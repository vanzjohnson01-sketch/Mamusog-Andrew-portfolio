import { personalInfo } from '@/data/portfolioData'

export default function LoadingScreen() {
  return (
    <div className="loading-screen fixed inset-0 z-100 flex flex-col items-center justify-center gap-10 bg-background">
      <p className="loading-mark font-display text-5xl text-foreground">{personalInfo.logoMark}</p>
      <div className="h-px w-48 overflow-hidden bg-border">
        <div className="loading-bar h-full bg-accent" />
      </div>
      <span className="sr-only">Loading</span>
    </div>
  )
}
