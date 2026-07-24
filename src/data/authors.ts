export type Author = {
  id: string
  name: string
  avatar: string
  description: string
  bestNotes: { title: string; url: string }[]
  social: { platform: string; url: string }[]
}

export const authors: Author[] = [
  {
    id: 'lucia-salinas',
    name: 'Lucía Salinas',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&auto=format',
    description: 'Periodista especializada en relaciones internacionales y geopolítica. Cubre Eurasia y Medio Oriente desde hace más de una década.',
    bestNotes: [
      { title: 'El nuevo tablero global: reconfiguración de alianzas en Eurasia', url: '/articulo/1' },
      { title: 'Entrevista con el embajador ruso en Argentina', url: '/articulo/5' },
      { title: 'La ruta de la seda digital: China y su influencia en el sur global', url: '/articulo/1' },
    ],
    social: [
      { platform: 'X', url: '#' },
      { platform: 'LinkedIn', url: '#' },
    ],
  },
  {
    id: 'martin-torres',
    name: 'Martín Torres',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&auto=format',
    description: 'Politólogo y analista político. Investiga los efectos de la desinformación en los sistemas democráticos contemporáneos.',
    bestNotes: [
      { title: 'Democracia y posverdad: el desafío de la gobernanza en la era digital', url: '/articulo/2' },
      { title: 'Populismo y redes sociales: una nueva ecuación política', url: '/articulo/2' },
    ],
    social: [
      { platform: 'X', url: '#' },
      { platform: 'Instagram', url: '#' },
    ],
  },
  {
    id: 'ana-guerrero',
    name: 'Ana Guerrero',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&auto=format',
    description: 'Filósofa política y escritora. Sus ensayos exploran las alternativas al orden liberal desde la perspectiva del sur global.',
    bestNotes: [
      { title: 'El orden liberal en crisis: una lectura desde el sur global', url: '/articulo/3' },
      { title: 'Decolonialidad y geopolítica: repensando los mapas del poder', url: '/articulo/3' },
      { title: 'Ética y política en el siglo XXI', url: '/articulo/3' },
    ],
    social: [
      { platform: 'X', url: '#' },
      { platform: 'LinkedIn', url: '#' },
      { platform: 'YouTube', url: '#' },
    ],
  },
  {
    id: 'redaccion',
    name: 'Redacción',
    avatar: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=150&h=150&fit=crop&auto=format',
    description: 'Equipo editorial de La Forma del Mundo. Investigación colaborativa sobre conflictos contemporáneos y guerra híbrida.',
    bestNotes: [
      { title: 'Guerra híbrida: el frente invisible del conflicto contemporáneo', url: '/articulo/4' },
      { title: 'Dossier: el nuevo orden global', url: '/articulo/6' },
    ],
    social: [
      { platform: 'X', url: '#' },
      { platform: 'Instagram', url: '#' },
    ],
  },
]
