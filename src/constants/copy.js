// Textos centralizados de la aplicación ALBUMA

export const COPY = {
  // Navbar
  nav: {
    logo: 'ALBUMA',
    cta: 'Crear mi fotolibro',
  },

  // Home
  home: {
    headline: 'Tus recuerdos merecen algo más que una carpeta en tu teléfono',
    subtitle: 'Crea un fotolibro hermoso en minutos. Sin diseño, sin complicaciones.',
    cta: 'Empezar ahora →',
    stepsTitle: 'Así de fácil',
    steps: [
      { num: '01', title: 'Sube tus fotos', desc: 'Desde tu móvil o computadora, en segundos.' },
      { num: '02', title: 'Elige tu estilo', desc: 'Cuatro plantillas diseñadas por expertos.' },
      { num: '03', title: 'Lo enviamos a tu puerta', desc: 'Impresión profesional en 7–10 días.' },
    ],
  },

  // Upload
  upload: {
    stepLabel: 'Tus fotos',
    title: '¿Qué momentos quieres guardar para siempre?',
    dropzone: {
      idle: 'Arrastra tus fotos aquí o haz clic para seleccionar',
      idleSub: 'JPG, PNG o HEIC · Máximo 50 fotos · 10 MB por foto',
      uploading: 'Cargando...',
    },
    counter: (n) => `${n} foto${n !== 1 ? 's' : ''} seleccionada${n !== 1 ? 's' : ''}`,
    nextBtn: 'Siguiente →',
    nextBtnDisabled: 'Siguiente →',
    nextTooltip: 'Necesitas al menos 4 fotos para crear tu libro',
    errors: {
      tooLarge: 'Esa foto pesa demasiado. Intenta con una versión más pequeña.',
      badFormat: 'Solo aceptamos fotos JPG o PNG.',
      tooMany: 'Ya tienes 50 fotos. Elimina alguna para añadir más.',
    },
  },

  // Style picker
  style: {
    stepLabel: 'Tu estilo',
    title: '¿Cómo quieres que se vea tu libro?',
    subtitle: 'Elige una plantilla. Siempre puedes cambiarla después.',
    backBtn: '← Volver',
    nextBtn: 'Siguiente →',
  },

  // Editor
  editor: {
    stepLabel: 'Tu libro',
    backBtn: '← Cambiar estilo',
    titlePlaceholder: 'Mi fotolibro',
    previewBtn: 'Vista previa completa',
    orderBtn: 'Pedir este libro →',
    addTextBtn: '+ Texto',
    previewModal: {
      prev: '←',
      next: '→',
      orderBtn: 'Me gusta, pedir →',
      close: '✕',
    },
  },

  // Checkout
  checkout: {
    stepLabel: 'Tu pedido',
    title: 'Casi listo 🎉',
    backBtn: '← Volver al editor',
    submitBtn: 'Confirmar pedido',
    confirmation: {
      title: '¡Tu fotolibro está en camino! 🎉',
      subtitle: (email) => `Recibirás una confirmación en ${email}. Tiempo estimado: 7–10 días hábiles.`,
      newBook: 'Crear otro libro',
    },
  },

  // Footer
  footer: {
    copy: '© ALBUMA 2025',
  },

  // Guards
  guards: {
    noPhotos: 'Primero sube al menos 4 fotos para continuar.',
    noTemplate: 'Elige una plantilla antes de continuar.',
  },
};
