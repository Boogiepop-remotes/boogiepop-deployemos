import { HashRouter, Route, Routes } from 'react-router-dom'
import { SiteHeader } from './components/SiteHeader'
import { SiteFooter } from './components/SiteFooter'
import { HomePage } from './pages/HomePage'
import { ArticlePage } from './pages/ArticlePage'
import { CategoryPage } from './pages/CategoryPage'
import { AutoresPage } from './pages/AutoresPage'
import { EntrevistasPage } from './pages/EntrevistasPage'
import { RevistaPage } from './pages/RevistaPage'
import { SEO } from './components/SEO'

export default function App() {
  const brand = "La Forma del Mundo"
  return (
    <HashRouter>
      <SEO />
      <div className="flex min-h-screen flex-col bg-background text-foreground">
        <SiteHeader brand={brand} />
        <main className="flex-1 w-full lg:max-w-[80%] lg:mx-auto">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/articulo/:id" element={<ArticlePage />} />
            <Route path="/categoria/:slug" element={<CategoryPage />} />
            <Route path="/autores" element={<AutoresPage />} />
            <Route path="/entrevistas" element={<EntrevistasPage />} />
            <Route path="/la-revista" element={<RevistaPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <SiteFooter brand={brand} />
      </div>
    </HashRouter>
  )
}
