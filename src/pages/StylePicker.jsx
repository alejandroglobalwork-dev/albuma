import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Stepper from '../components/layout/Stepper';
import TemplateCard from '../components/style/TemplateCard';
import { TEMPLATES } from '../constants/templates';
import { COPY } from '../constants/copy';
import useBookStore from '../store/useBookStore';

export default function StylePicker() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const { template: saved, setTemplate } = useBookStore();

  // Aviso si venía redirigido desde un guard
  const guardMsg = location.state?.msg;

  const [selected, setSelected] = useState(saved || null);

  const handleSelect = (tpl) => setSelected(tpl);

  const handleNext = () => {
    if (!selected) return;
    setTemplate(selected);
    navigate('/crear/editor');
  };

  const handleBack = () => navigate('/crear');

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <Stepper currentStep={2} />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          {/* Aviso de guard */}
          <AnimatePresence>
            {guardMsg && (
              <motion.div
                className="mb-6 px-4 py-3 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {guardMsg}
              </motion.div>
            )}
          </AnimatePresence>

          <h1 className="text-2xl sm:text-3xl font-bold text-negro-profundo mb-1">
            {COPY.style.title}
          </h1>
          <p className="text-gray-500 text-sm mb-8">{COPY.style.subtitle}</p>

          {/* Grid de plantillas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {TEMPLATES.map((tpl, idx) => (
              <motion.div
                key={tpl.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.07 }}
              >
                <TemplateCard
                  template={tpl}
                  selected={selected?.id === tpl.id}
                  onSelect={handleSelect}
                />
              </motion.div>
            ))}
          </div>

          {/* Botones de navegación */}
          <div className="mt-10 flex items-center justify-between">
            <button
              onClick={handleBack}
              className="text-sm font-medium text-gray-500 hover:text-negro-profundo transition-colors px-4 py-2 rounded-xl hover:bg-gray-100"
            >
              {COPY.style.backBtn}
            </button>

            <div className="relative group">
              <button
                onClick={handleNext}
                disabled={!selected}
                className={`px-8 py-3.5 rounded-xl text-base font-semibold transition-all ${
                  selected
                    ? 'bg-verde-profundo text-white hover:bg-opacity-90 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
              >
                {COPY.style.nextBtn}
              </button>

              {!selected && (
                <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-negro-profundo text-white text-xs rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  Elige una plantilla para continuar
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
