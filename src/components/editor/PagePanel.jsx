import { useRef } from 'react';
import { motion } from 'framer-motion';
import useBookStore from '../../store/useBookStore';

// Miniatura visual de una página (placeholder con foto count)
function PageThumb({ page, index, isActive, template, photos, onClick }) {
  const pagePhotos = (page.photos || [])
    .map(id => photos.find(p => p.id === id))
    .filter(Boolean);

  const labelMap = { cover: 'Portada', back: 'Contraportada' };
  const label = labelMap[page.type] || `Pág. ${index}`;

  return (
    <button
      onClick={onClick}
      aria-label={label}
      aria-pressed={isActive}
      className={`w-full aspect-square rounded-xl overflow-hidden border-2 transition-all relative ${
        isActive ? 'border-verde-profundo shadow-lg' : 'border-gray-200 hover:border-gray-300'
      }`}
      style={{ background: template?.bg || '#fff' }}
    >
      {/* Mini representación de fotos */}
      {pagePhotos.length === 0 && (
        <div className="absolute inset-2 rounded bg-gray-200" />
      )}
      {pagePhotos.length === 1 && pagePhotos[0]?.previewUrl && (
        <img src={pagePhotos[0].previewUrl} alt="" className="w-full h-full object-cover" />
      )}
      {pagePhotos.length >= 2 && (
        <div className="absolute inset-1 grid grid-cols-2 gap-0.5">
          {pagePhotos.slice(0, 4).map((p, i) => (
            <div key={i} className="rounded-sm overflow-hidden bg-gray-200">
              {p?.previewUrl && <img src={p.previewUrl} alt="" className="w-full h-full object-cover" />}
            </div>
          ))}
        </div>
      )}

      {/* Número de página */}
      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/50 to-transparent py-1">
        <span className="text-[9px] text-white font-medium block text-center">{label}</span>
      </div>

      {/* Indicador activo */}
      {isActive && (
        <div className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-verde-profundo" />
      )}
    </button>
  );
}

export default function PagePanel({ isDrawer = false }) {
  const { pages, photos, template, currentPage, setCurrentPage, reorderPages } = useBookStore();
  const dragIdx = useRef(null);

  // Drag-to-reorder entre miniaturas
  const handleDragStart = (idx) => { dragIdx.current = idx; };
  const handleDrop = (idx) => {
    if (dragIdx.current === null || dragIdx.current === idx) return;
    reorderPages(dragIdx.current, idx);
    setCurrentPage(idx);
    dragIdx.current = null;
  };

  const panelClass = isDrawer
    ? 'flex flex-row gap-3 overflow-x-auto pb-2 px-1'
    : 'flex flex-col gap-3 overflow-y-auto pr-1';

  return (
    <div className={`${panelClass} h-full`} role="list" aria-label="Páginas del libro">
      {pages.map((page, idx) => (
        <div
          key={page.id}
          role="listitem"
          draggable
          onDragStart={() => handleDragStart(idx)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => handleDrop(idx)}
          className={isDrawer ? 'shrink-0 w-16' : 'w-full'}
        >
          <motion.div
            layout
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
          >
            <PageThumb
              page={page}
              index={idx + 1}
              isActive={currentPage === idx}
              template={template}
              photos={photos}
              onClick={() => setCurrentPage(idx)}
            />
          </motion.div>
        </div>
      ))}
    </div>
  );
}
