import { motion } from 'framer-motion';

// Preview visual de cada plantilla renderizado con CSS puro
function TemplatePreview({ template }) {
  const { id, bg, accent, textColor } = template;

  if (id === 'clasico') {
    // 1 foto grande centrada con bordes blancos amplios
    return (
      <div className="w-full h-full flex items-center justify-center p-4" style={{ background: bg }}>
        <div className="w-full h-full border-4 border-gray-100 flex items-center justify-center relative">
          <div className="w-3/4 h-3/4 rounded-sm" style={{ background: '#d1d5db' }} />
          <div className="absolute bottom-3 left-0 right-0 flex justify-center">
            <div className="h-1 w-12 rounded" style={{ background: accent }} />
          </div>
        </div>
      </div>
    );
  }

  if (id === 'moderno') {
    // Foto a sangrado completo, sin bordes
    return (
      <div className="w-full h-full relative overflow-hidden" style={{ background: bg }}>
        <div className="absolute inset-0" style={{ background: '#374151' }} />
        {/* Overlay degradado */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <div className="h-1 w-8 rounded mb-1.5" style={{ background: accent }} />
          <div className="h-0.5 w-16 rounded opacity-50" style={{ background: accent }} />
        </div>
      </div>
    );
  }

  if (id === 'familiar') {
    // 2 fotos en grid + espacio para texto
    return (
      <div className="w-full h-full p-3 flex flex-col gap-2" style={{ background: bg }}>
        <div className="flex gap-2 flex-1">
          <div className="flex-1 rounded-sm" style={{ background: '#d1d5db' }} />
          <div className="flex-1 rounded-sm" style={{ background: '#9ca3af' }} />
        </div>
        <div className="flex flex-col gap-1 py-1">
          <div className="h-1 w-2/3 rounded" style={{ background: accent }} />
          <div className="h-0.5 w-1/2 rounded opacity-50" style={{ background: accent }} />
        </div>
      </div>
    );
  }

  if (id === 'mini-moments') {
    // Collage 4 fotos
    return (
      <div className="w-full h-full p-2 flex flex-col gap-1.5" style={{ background: bg }}>
        <div className="flex gap-1.5 flex-1">
          <div className="flex-1 rounded-sm" style={{ background: '#d1d5db' }} />
          <div className="flex-1 rounded-sm" style={{ background: '#9ca3af' }} />
        </div>
        <div className="flex gap-1.5 flex-1">
          <div className="flex-1 rounded-sm" style={{ background: '#6b7280' }} />
          <div className="flex-1 rounded-sm" style={{ background: '#d1d5db' }} />
        </div>
        <div className="flex justify-center pt-0.5">
          <div className="h-0.5 w-10 rounded" style={{ background: accent }} />
        </div>
      </div>
    );
  }

  return null;
}

export default function TemplateCard({ template, selected, onSelect }) {
  return (
    <motion.button
      onClick={() => onSelect(template)}
      className={`relative w-full text-left rounded-2xl overflow-hidden border-2 transition-all focus:outline-none focus-visible:ring-4 focus-visible:ring-verde-profundo/30 ${
        selected
          ? 'border-verde-profundo shadow-xl shadow-verde-profundo/10'
          : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
      }`}
      whileTap={{ scale: 0.98 }}
      aria-pressed={selected}
      aria-label={`Plantilla ${template.name}`}
    >
      {/* Preview visual */}
      <div className="aspect-[4/3] w-full overflow-hidden">
        <TemplatePreview template={template} />
      </div>

      {/* Checkmark si está seleccionada */}
      {selected && (
        <motion.div
          className="absolute top-3 right-3 w-7 h-7 bg-verde-profundo rounded-full flex items-center justify-center shadow-md"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </motion.div>
      )}

      {/* Info */}
      <div className={`p-4 transition-colors ${selected ? 'bg-verde-profundo/5' : 'bg-white'}`}>
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-semibold text-negro-profundo text-base">{template.name}</h3>
          <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full whitespace-nowrap shrink-0 ${
            selected ? 'bg-verde-profundo text-white' : 'bg-crema-suave text-gray-500'
          }`}>
            {template.occasion}
          </span>
        </div>
        <p className="text-sm text-gray-500 leading-snug">{template.desc}</p>
      </div>
    </motion.button>
  );
}
