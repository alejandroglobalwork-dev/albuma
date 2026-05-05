// Plantillas disponibles para el fotolibro

export const TEMPLATES = [
  {
    id: 'clasico',
    name: 'Clásico',
    desc: 'Una foto grande por página, con bordes blancos amplios.',
    occasion: 'Bodas · Retratos',
    photosPerPage: 1,
    // Colores del preview CSS
    bg: '#FFFFFF',
    accent: '#1A1A1A',
    textColor: '#1A1A1A',
  },
  {
    id: 'moderno',
    name: 'Moderno',
    desc: 'Fotos a sangrado completo, sin bordes. Impacto máximo.',
    occasion: 'Viajes · Arte',
    photosPerPage: 1,
    bg: '#1A1A1A',
    accent: '#FFFFFF',
    textColor: '#FFFFFF',
  },
  {
    id: 'familiar',
    name: 'Familiar',
    desc: '2–3 fotos por página con espacio para notas y texto.',
    occasion: 'Familia · Cumpleaños',
    photosPerPage: 2,
    bg: '#F5F3F0',
    accent: '#D4A574',
    textColor: '#1A1A1A',
  },
  {
    id: 'mini-moments',
    name: 'Mini Moments',
    desc: 'Collage de 4–6 fotos por página para más recuerdos.',
    occasion: 'Vacaciones · Bebés',
    photosPerPage: 4,
    bg: '#FFFFFF',
    accent: '#2D5016',
    textColor: '#2D5016',
  },
];
