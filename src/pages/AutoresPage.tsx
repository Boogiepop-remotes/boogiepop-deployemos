import { authors } from '../data/authors'
import { AutorCard } from '../components/AutorCard'

export function AutoresPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="font-display text-3xl text-foreground">Autores</h1>
      <p className="mt-2 text-sm text-muted">
        Conocé a las firmas que hacen posible La Forma del Mundo.
      </p>
      {authors.length > 0 ? (
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {authors.map((author) => (
            <AutorCard key={author.id} author={author} />
          ))}
        </div>
      ) : (
        <div className="mt-12 text-center py-16 border border-border bg-surface">
          <p className="text-muted text-lg font-display">No hay autores registrados todavía.</p>
          <p className="mt-2 text-sm text-muted">Pronto se sumarán nuevas firmas a nuestra revista.</p>
        </div>
      )}
    </section>
  )
}
