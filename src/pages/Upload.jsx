import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Stepper from '../components/layout/Stepper';
import DropZone from '../components/upload/DropZone';
import PhotoGrid from '../components/upload/PhotoGrid';
import { usePhotoUpload } from '../hooks/usePhotoUpload';
import { COPY } from '../constants/copy';
import { CONFIG } from '../constants/config';

export default function Upload() {
  const navigate = useNavigate();
  const { photos, removePhoto, errors, clearErrors, dropzone, canProceed } = usePhotoUpload();

  const handleNext = () => {
    if (canProceed) navigate('/crear/estilo');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <Stepper currentStep={1} />

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-2xl sm:text-3xl font-bold text-negro-profundo mb-2">
            {COPY.upload.title}
          </h1>
          <p className="text-gray-500 text-sm mb-8">
            {COPY.upload.counter(photos.length)} · Máximo {CONFIG.upload.maxPhotos}
          </p>

          {/* Zona de drop */}
          <DropZone dropzone={dropzone} photoCount={photos.length} maxPhotos={CONFIG.upload.maxPhotos} />

          {/* Errores */}
          <AnimatePresence>
            {errors.length > 0 && (
              <motion.div
                className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                role="alert"
              >
                <div className="flex justify-between items-start gap-2">
                  <ul className="text-sm text-red-700 space-y-1">
                    {errors.map((err, i) => <li key={i}>• {err}</li>)}
                  </ul>
                  <button onClick={clearErrors} className="text-red-400 hover:text-red-600 text-xs shrink-0" aria-label="Cerrar errores">✕</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Grid de thumbnails */}
          {photos.length > 0 && (
            <div className="mt-8">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-medium text-negro-profundo">
                  {COPY.upload.counter(photos.length)}
                </p>
              </div>
              <PhotoGrid photos={photos} onRemove={removePhoto} />
            </div>
          )}

          {/* Botón siguiente */}
          <div className="mt-10 flex justify-end">
            <div className="relative group">
              <button
                onClick={handleNext}
                disabled={!canProceed}
                className={`px-8 py-3.5 rounded-xl text-base font-semibold transition-all ${
                  canProceed
                    ? 'bg-verde-profundo text-white hover:bg-opacity-90 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
                aria-describedby={!canProceed ? 'next-tooltip' : undefined}
              >
                {COPY.upload.nextBtn}
              </button>

              {/* Tooltip cuando está deshabilitado */}
              {!canProceed && (
                <div
                  id="next-tooltip"
                  role="tooltip"
                  className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-negro-profundo text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                >
                  {COPY.upload.nextTooltip}
                  <div className="absolute top-full right-4 -translate-y-px border-4 border-transparent border-t-negro-profundo" />
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
