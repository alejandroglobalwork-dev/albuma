import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Stepper from '../components/layout/Stepper';
import Toolbar from '../components/editor/Toolbar';
import PagePanel from '../components/editor/PagePanel';
import CanvasComponent from '../components/editor/Canvas';
import PreviewModal from '../components/editor/PreviewModal';
import useBookStore from '../store/useBookStore';

export default function Editor() {
  const { pages, buildPages, photos, template } = useBookStore();
  const [showPreview, setShowPreview] = useState(false);
  const [showDrawer, setShowDrawer]   = useState(false);
  const editorRef = useRef(null); // referencia a { addText }

  // Construir páginas la primera vez (o si no hay páginas)
  useEffect(() => {
    if (pages.length === 0 && photos.length > 0 && template) {
      buildPages();
    }
  }, []);

  // Advertencia al salir con cambios (beforeunload)
  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handler);
    return () => window.removeEventListener('beforeunload', handler);
  }, []);

  const handleAddText = () => {
    editorRef.current?.addText();
  };

  return (
    <div className="min-h-screen flex flex-col bg-crema-suave">
      <Navbar />
      <Stepper currentStep={3} />
      <Toolbar onAddText={handleAddText} onPreview={() => setShowPreview(true)} />

      {/* Layout principal */}
      <main className="flex-1 flex overflow-hidden">

        {/* Panel lateral — solo desktop */}
        <aside className="hidden md:flex flex-col w-44 shrink-0 bg-white border-r border-gray-100 p-3 overflow-hidden">
          <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-3 px-1">
            Páginas
          </p>
          <div className="flex-1 overflow-y-auto">
            <PagePanel />
          </div>
        </aside>

        {/* Canvas central */}
        <div className="flex-1 flex flex-col items-center justify-start p-4 sm:p-6 overflow-auto">
          <div className="w-full max-w-xl">
            {pages.length === 0 ? (
              <div className="aspect-square w-full bg-white rounded-2xl shadow-xl border border-gray-100 flex items-center justify-center flex-col gap-3 text-gray-400">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-sm">Cargando tu libro...</p>
              </div>
            ) : (
              <CanvasComponent onReady={(api) => { editorRef.current = api; }} />
            )}
          </div>

          {/* Botón móvil — ver páginas */}
          <button
            onClick={() => setShowDrawer(true)}
            className="md:hidden mt-4 flex items-center gap-2 text-sm font-medium text-verde-profundo border border-verde-profundo px-4 py-2 rounded-xl hover:bg-verde-profundo hover:text-white transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            Ver todas las páginas
          </button>
        </div>
      </main>

      {/* Drawer mobile — páginas */}
      <AnimatePresence>
        {showDrawer && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/50 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDrawer(false)}
            />
            <motion.div
              className="fixed bottom-0 inset-x-0 z-50 bg-white rounded-t-2xl p-4 md:hidden max-h-64"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', stiffness: 400, damping: 35 }}
            >
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold text-negro-profundo">Páginas del libro</p>
                <button onClick={() => setShowDrawer(false)} className="text-gray-400 hover:text-negro-profundo" aria-label="Cerrar">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="overflow-x-auto">
                <PagePanel isDrawer />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Modal de vista previa */}
      <AnimatePresence>
        {showPreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <PreviewModal onClose={() => setShowPreview(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
