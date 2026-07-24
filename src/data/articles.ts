export type Article = {
  id: string
  title: string
  excerpt: string
  category: string
  date: string
  author: string
}

export const categories = ['Geopolítica', 'Política', 'Ideas', 'Investigación', 'Entrevistas', 'Dossiers', 'Autores', 'La revista'] as const

export const articles: Article[] = [
  {
    id: '1',
    title: 'El nuevo tablero global: reconfiguración de alianzas en Eurasia',
    excerpt: 'Análisis de los movimientos estratégicos que están redefiniendo el equilibrio de poder entre China, Rusia y las potencias occidentales.',
    category: 'Geopolítica',
    date: '15 mar 2026',
    author: 'Lucía Salinas',
  },
  {
    id: '2',
    title: 'Democracia y posverdad: el desafío de la gobernanza en la era digital',
    excerpt: 'Cómo la desinformación estructurada está erosionando los cimientos de los sistemas democráticos contemporáneos.',
    category: 'Política',
    date: '12 mar 2026',
    author: 'Martín Torres',
  },
  {
    id: '3',
    title: 'El orden liberal en crisis: una lectura desde el sur global',
    excerpt: 'Reflexión sobre las alternativas al modelo westfaliano que emergen desde África, Asia y América Latina.',
    category: 'Ideas',
    date: '8 mar 2026',
    author: 'Ana Guerrero',
  },
  {
    id: '4',
    title: 'Guerra híbrida: el frente invisible del conflicto contemporáneo',
    excerpt: 'Investigación sobre las tácticas de guerra no convencional que emplean estados y actores no estatales.',
    category: 'Investigación',
    date: '5 mar 2026',
    author: 'Redacción',
  },
  {
    id: '5',
    title: 'Entrevista con el embajador ruso en Argentina',
    excerpt: 'Diálogo exclusivo sobre las relaciones bilaterales y la visión de Moscú sobre América Latina.',
    category: 'Entrevistas',
    date: '1 mar 2026',
    author: 'Lucía Salinas',
  },
  {
    id: '6',
    title: 'Dossier: el nuevo orden global',
    excerpt: 'Análisis profundo de las transformaciones geopolíticas que están redefiniendo el siglo XXI.',
    category: 'Dossiers',
    date: '28 feb 2026',
    author: 'Equipo editorial',
  },
]
