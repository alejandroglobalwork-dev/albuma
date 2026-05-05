import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import useBookStore from '../../store/useBookStore';
import { COPY } from '../../constants/copy';

export default function PreviewModal({ onClose }) {
  const navigate = useNavigate();
  const { pages, photos, template } = useBookStore();
  const [idx, setIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  const goTo = (next) => {
    setDirection(next > idx ? 1 : -1);
    setIdx(Math.max(0, Math.min(next, pages.length - 1)));
  };

  const page   = pages[idx];
  const pagePhotos = (page?.photos || [])
    .map(id => photos.find(p => p.id === id))
    .filter(Boolean);

  const labelMap = { cover: 'Portada', back: 'Contraportada' };
  const pageLabel = labelMap[page?.type] || `Página ${idx + 1}`;

  return (
    // Overlay con focus trap básico
    <div
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Vista previa del libro"
    >
      <div className="relative w-full max-w-lg">

        {/* Cabecera */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-white text-sm font-medium">{pageLabel} — {idx + 1} / {pages.length}</span>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
            aria-label="Cerrar vista previa"
          >
            {COPY.editor.previewModal.close}
          </button>
        </div>

        {/* Canvas de página con animación slide */}
        <div className="relative overflow-hidden rounded-2xl aspect-square bg-white shadow-2xl">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={idx}
              custom={direction}
              className="absolute inset-0"
              variants={{
                enter:  (d) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0 }),
                center: { x: 0, opacity: 1 },
                exit:   (d) => ({ x: d > 0 ? '-100%' : '100%', opacity: 0 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              style={{ background: template?.bg || '#fff' }}
            >
              {/* Renderizado de fotos en modo preview */}
              {pagePhotos.length === 0 && (
                <div className="absolute inset-8 rounded-xl bg-gray-200 flex items-center justify-center">
                  <span className="text-gray-400 text-sm">Sin fotos</span>
                </div>
              )}
              {pagePhotos.length === 1 && (
                <div className="absolute inset-0 p-6">
                  {pagePhotos[0]?.previewUrl
                    ? <img src={pagePhotos[0].previewUrl} alt="" className="w-full h-full object-cover rounded-lg" />
                    : <div className="w-full h-full bg-gray-200 rounded-lg" />
                  }
                </div>
              )}
              {pagePhotos.length >= 2 && (
                <div className={`absolute inset-4 grid gap-2 ${pagePhotos.length >= 4 ? 'grid-cols-2 grid-rows-2' : 'grid-cols-2'}`}>
                  {pagePhotos.slice(0, pagePhotos.length >= 4 ? 4 : 2).map((p, i) => (
                    <div key={i} className="rounded-lg overflow-hidden bg-gray-200">
                      {p?.previewUrl && <img src={p.previewUrl} alt="" className="w-full h-full object-cover" />}
                    </div>
                  ))}
                </div>
              )}

              {/* Textos de la página */}
              {(page?.texts || []).map((t) => (
                <div
                  key={t.id}
                  className="absolute text-sm font-medium pointer-events-none"
                  style={{ left: t.x, top: t.y, color: template?.textColor || '#1A1A1A' }}
                >
                  {t.content}
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controles */}
        <div className="flex items-center justify-between mt-4">
          <button
            onClick={() => goTo(idx - 1)}
            disabled={idx === 0}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center disabled:opacity-30 transition-all"
            aria-label="Página anterior"
          >
            {COPY.editor.previewModal.prev}
          </button>

          {/* Indicadores de página */}
          <div className="flex gap-1.5">
            {pages.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`rounded-full transition-all ${i === idx ? 'w-4 h-2 bg-white' : 'w-2 h-2 bg-white/40 hover:bg-white/60'}`}
                aria-label={`Ir a página ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => goTo(idx + 1)}
            disabled={idx === pages.length - 1}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center disabled:opacity-30 transition-all"
            aria-label="Página siguiente"
          >
            {COPY.editor.previewModal.next}
          </button>
        </div>

        {/* CTA */}
        <div className="mt-4 flex justify-center">
          <button
            onClick={() => navigate('/crear/checkout')}
            className="bg-verde-profundo text-white px-6 py-3 rounded-xl font-semibold hover:bg-opacity-90 transition-all"
          >
            {COPY.editor.previewModal.orderBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
