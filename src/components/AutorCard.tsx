import type { Author } from '../data/authors'

const fallbackAvatar = 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=150&h=150&fit=crop&auto=format'

export function AutorCard({ author }: { author: Author }) {
  return (
    <article className="flex flex-col border border-border bg-background p-6">
      <div className="flex items-center gap-4">
        <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-full border border-border">
          <img
            src={author.avatar}
            alt={author.name}
            className="h-full w-full object-cover"
            loading="lazy"
            onError={(e) => {
              const target = e.target as HTMLImageElement
              target.src = fallbackAvatar
            }}
          />
        </div>
        <div>
          <h2 className="font-display text-xl text-foreground">{author.name}</h2>
        </div>
      </div>
      <p className="mt-4 text-sm text-muted leading-relaxed">{author.description}</p>

      {author.bestNotes.length > 0 && (
        <div className="mt-5">
          <p className="ds-label text-[0.6rem] mb-2">MEJORES NOTAS</p>
          <ul className="space-y-1.5">
            {author.bestNotes.slice(0, 3).map((note, i) => (
              <li key={i}>
                <a
                  href={note.url}
                  className="text-sm text-accent no-underline hover:underline"
                >
                  {note.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {author.social.length > 0 && (
        <div className="mt-5 pt-4 border-t border-border">
          <div className="flex gap-3">
            {author.social.map((s, i) => (
              <a
                key={i}
                href={s.url}
                className="text-xs text-muted hover:text-accent no-underline uppercase tracking-[0.1em]"
              >
                {s.platform}
              </a>
            ))}
          </div>
        </div>
      )}
    </article>
  )
}
