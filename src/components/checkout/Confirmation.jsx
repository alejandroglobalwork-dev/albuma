import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { COPY } from '../../constants/copy';

export default function Confirmation({ orderNumber, email, onNewBook }) {
  const navigate = useNavigate();

  const handleNewBook = () => {
    onNewBook();
    navigate('/crear');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="text-center py-8 px-4"
    >
      {/* Icono de éxito */}
      <motion.div
        className="w-20 h-20 bg-verde-profundo rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-verde-profundo/30"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.1, type: 'spring', stiffness: 300, damping: 20 }}
      >
        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
        </svg>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold text-negro-profundo mb-3">
          {COPY.checkout.confirmation.title}
        </h1>

        {/* Número de pedido */}
        <div className="inline-block bg-crema-suave border border-gray-200 rounded-2xl px-6 py-3 mb-4">
          <p className="text-xs text-gray-500 mb-0.5">Número de pedido</p>
          <p className="text-xl font-bold text-verde-profundo tracking-wider">{orderNumber}</p>
        </div>

        <p className="text-gray-500 text-sm max-w-sm mx-auto mb-8 leading-relaxed">
          {COPY.checkout.confirmation.subtitle(email)}
        </p>

        {/* Pasos de entrega */}
        <div className="bg-crema-suave rounded-2xl p-5 mb-8 text-left max-w-sm mx-auto">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">¿Qué pasa ahora?</p>
          <div className="space-y-3">
            {[
              { icon: '📧', text: 'Recibirás un email de confirmación en minutos.' },
              { icon: '🖨️', text: 'Imprimimos tu libro con la máxima calidad.' },
              { icon: '📦', text: 'Lo enviamos directamente a tu puerta en 7–10 días.' },
            ].map((step, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-lg">{step.icon}</span>
                <p className="text-sm text-gray-600 leading-snug">{step.text}</p>
              </div>
            ))}
          </div>
        </div>

        <button
          onClick={handleNewBook}
          className="bg-verde-profundo text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
        >
          {COPY.checkout.confirmation.newBook}
        </button>
      </motion.div>
    </motion.div>
  );
}
