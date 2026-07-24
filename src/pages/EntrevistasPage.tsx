import { useState } from 'react'
import { interviews } from '../data/interviews'
import { EntrevistaCard } from '../components/EntrevistaCard'

const ITEMS_PER_PAGE = 5

export function EntrevistasPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const totalPages = Math.ceil(interviews.length / ITEMS_PER_PAGE)
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const currentInterviews = interviews.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  return (
    <section className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="font-display text-3xl text-foreground">Entrevistas</h1>
      <p className="mt-2 text-sm text-muted">
        Diálogos exclusivos con las voces más influyentes de la política y la geopolítica global.
      </p>

      <div className="mt-8 space-y-5">
        {currentInterviews.map((interview) => (
          <EntrevistaCard key={interview.id} interview={interview} />
        ))}
      </div>

      {/* Paginador */}
      {totalPages > 1 && (
        <div className="mt-10 flex items-center justify-center gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-3 py-1.5 text-sm font-sans text-muted border border-border bg-background hover:bg-surface disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            ← Anterior
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-1.5 text-sm font-sans border transition-colors ${
                page === currentPage
                  ? 'bg-accent text-white border-accent'
                  : 'text-muted border-border bg-background hover:bg-surface'
              }`}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-3 py-1.5 text-sm font-sans text-muted border border-border bg-background hover:bg-surface disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Siguiente →
          </button>
        </div>
      )}
    </section>
  )
}
