import { useState } from 'react'
import { EnvelopeIcon } from '../components/icons/EnvelopeIcon'

export function RevistaPage() {
  const [showModal, setShowModal] = useState(false)

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <div className="text-center">
        <EnvelopeIcon className="mx-auto h-16 w-16 text-accent" />
        <h1 className="mt-6 font-display text-4xl text-foreground">La Revista</h1>
        <p className="mt-4 text-lg text-muted max-w-xl mx-auto leading-relaxed">
          Accedé al contenido más destacado de geopolítica, economía y sociedad.
          Análisis exclusivos, entrevistas en profundidad y dossiers especiales.
        </p>
        <div className="mt-8 inline-block bg-surface border border-border p-8 text-left">
          <p className="text-3xl font-display text-foreground">$1,99 USD</p>
          <p className="mt-1 text-sm text-muted">por mes</p>
          <ul className="mt-6 space-y-3 text-sm text-foreground">
            <li className="flex items-center gap-2">
              <span className="text-accent">✓</span> Artículos destacados semanales
            </li>
            <li className="flex items-center gap-2">
              <span className="text-accent">✓</span> Dossiers especiales mensuales
            </li>
            <li className="flex items-center gap-2">
              <span className="text-accent">✓</span> Entrevistas exclusivas
            </li>
            <li className="flex items-center gap-2">
              <span className="text-accent">✓</span> Análisis de coyuntura
            </li>
          </ul>
          <button
            onClick={() => setShowModal(true)}
            className="ds-btn-primary mt-8 w-full text-center text-sm"
          >
            Suscribirme
          </button>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="relative w-full max-w-md bg-background border border-border p-8">
            <button
              onClick={() => setShowModal(false)}
              className="absolute right-4 top-4 text-muted hover:text-foreground text-xl leading-none"
            >
              ×
            </button>
            <h2 className="font-display text-2xl text-foreground">Pago</h2>
            <p className="mt-2 text-sm text-muted">
              Completá el pago de <strong className="text-foreground">$1,99 USD</strong> para acceder a La Revista.
            </p>
            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-xs text-muted uppercase tracking-[0.1em] mb-1">Número de tarjeta</label>
                <input
                  type="text"
                  placeholder="1234 5678 9012 3456"
                  className="w-full border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-accent"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-muted uppercase tracking-[0.1em] mb-1">Vencimiento</label>
                  <input
                    type="text"
                    placeholder="MM/AA"
                    className="w-full border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-xs text-muted uppercase tracking-[0.1em] mb-1">CVC</label>
                  <input
                    type="text"
                    placeholder="123"
                    className="w-full border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-accent"
                  />
                </div>
              </div>
              <button
                onClick={() => {
                  alert('Pago procesado (simulación). ¡Bienvenido a La Revista!')
                  setShowModal(false)
                }}
                className="ds-btn-primary w-full text-sm"
              >
                Pagar $1,99 USD
              </button>
              <p className="text-xs text-muted text-center">
                Pago seguro procesado por Mercado Pago (simulación)
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
