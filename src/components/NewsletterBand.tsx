import { EnvelopeIcon } from './icons/EnvelopeIcon'

export function NewsletterBand() {
  return (
    <section id="newsletter" className="bg-surface border-y border-border">
      <div className="mx-auto max-w-2xl px-6 py-16 text-center">
        <div className="flex justify-center">
          <EnvelopeIcon />
        </div>
        <h2 className="mt-4 font-display text-2xl text-foreground">Recibí nuestros artículos</h2>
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
