export function NewsletterBand() {
  return (
    <section className="bg-surface border-y border-border">
      <div className="mx-auto max-w-2xl px-6 py-16 text-center">
        <svg className="mx-auto h-12 w-12 text-accent mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
        </svg>
        <h2 className="font-display text-2xl text-foreground">Recibí nuestros artículos</h2>
        <p className="mt-2 text-sm text-muted">Análisis profundo de geopolítica y política internacional cada semana.</p>
        <div className="mt-6 flex max-w-md mx-auto gap-3">
          <input
            type="email"
            placeholder="tu@email.com"
            className="flex-1 border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-accent"
          />
          <button className="ds-btn-primary text-sm whitespace-nowrap">Suscribirme</button>
        </div>
      </div>
    </section>
  )
}
