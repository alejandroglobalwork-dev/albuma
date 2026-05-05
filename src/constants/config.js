// Configuración global de ALBUMA

export const CONFIG = {
  upload: {
    maxPhotos: 50,
    maxSizeMB: 10,
    maxSizeBytes: 10 * 1024 * 1024,
    minPhotos: 4,
    acceptedFormats: { 'image/jpeg': [], 'image/png': [], 'image/heic': [] },
  },

  pricing: {
    formats: [
      { id: 'tapa-blanda',   label: 'Tapa blanda',       price: 29.99 },
      { id: 'tapa-dura',     label: 'Tapa dura',         price: 44.99, default: true },
      { id: 'tapa-premium',  label: 'Tapa dura Premium', price: 59.99 },
    ],
    sizes: [
      { id: 'small',    label: '15×15 cm (pequeño)',  shipping: 4.99 },
      { id: 'medium',   label: '20×20 cm (estándar)', shipping: 5.99, default: true },
      { id: 'large',    label: '30×30 cm (grande)',   shipping: 7.99 },
    ],
  },

  countries: [
    'Canadá', 'México', 'Argentina', 'Colombia', 'España', 'Otro',
  ],

  // Número de fotos por página según plantilla
  photosPerPage: {
    clasico:      1,
    moderno:      1,
    familiar:     2,
    'mini-moments': 4,
  },
};
