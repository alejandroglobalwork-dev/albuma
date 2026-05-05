import { motion, AnimatePresence } from 'framer-motion';

export default function PhotoGrid({ photos, onRemove }) {
  if (photos.length === 0) return null;

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3" role="list" aria-label="Fotos seleccionadas">
      <AnimatePresence>
        {photos.map((photo) => (
          <motion.div
            key={photo.id}
            role="listitem"
            className="relative group aspect-square rounded-xl overflow-hidden bg-gray-100 shadow-sm"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
          >
            <img
              src={photo.previewUrl}
              alt={photo.name}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = ''; }}
            />

            {/* Overlay con botón eliminar */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button
                onClick={() => onRemove(photo.id)}
                className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-red-500 hover:bg-red-50 transition-colors"
                aria-label={`Eliminar ${photo.name}`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Nombre truncado */}
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/60 to-transparent px-1.5 pb-1 pt-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <p className="text-white text-[10px] truncate">{photo.name}</p>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
