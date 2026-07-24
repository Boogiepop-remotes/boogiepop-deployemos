import type { Interview } from '../data/interviews'

export function EntrevistaCard({ interview }: { interview: Interview }) {
  return (
    <article className="flex items-start gap-5 border border-border bg-background p-5">
      <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-surface text-foreground font-display text-lg font-bold">
        {interview.interviewee.charAt(0)}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-display text-xl text-foreground leading-tight">
          {interview.interviewee}
        </h3>
        <p className="mt-1 text-sm text-muted leading-relaxed line-clamp-2">
          {interview.description}
        </p>
        <div className="mt-3 flex items-center gap-3 text-xs text-muted">
          <span className="font-medium text-accent">Por {interview.interviewer}</span>
          <span className="text-border">|</span>
          <span>{interview.date}</span>
        </div>
      </div>
    </article>
  )
}
