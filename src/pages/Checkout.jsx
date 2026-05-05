import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Stepper from '../components/layout/Stepper';
import OrderSummary from '../components/checkout/OrderSummary';
import ShippingForm from '../components/checkout/ShippingForm';
import Confirmation from '../components/checkout/Confirmation';
import { useCheckout } from '../hooks/useCheckout';
import useBookStore from '../store/useBookStore';
import { COPY } from '../constants/copy';

export default function Checkout() {
  const navigate = useNavigate();
  const { photos } = useBookStore();

  const {
    step, setStep,
    order, pricing,
    errors, touched,
    orderNumber,
    title, pages,
    handleFormatChange,
    handleSizeChange,
    handleFieldChange,
    handleBlur,
    handleConfirm,
    handleNewBook,
  } = useCheckout();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      {step !== 'confirmed' && <Stepper currentStep={4} />}

      <main className="flex-1 max-w-xl mx-auto w-full px-4 sm:px-6 py-10">

        {/* Cabecera (oculta en confirmación) */}
        {step !== 'confirmed' && (
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-negro-profundo">
                {COPY.checkout.title}
              </h1>
              {/* Sub-stepper */}
              <div className="flex items-center gap-2 mt-2">
                {['Resumen', 'Envío'].map((label, i) => {
                  const stepNum = i === 0 ? 'summary' : 'shipping';
                  const isDone  = step === 'shipping' && i === 0;
                  const isActive= step === stepNum;
                  return (
                    <div key={label} className="flex items-center gap-2">
                      <span className={`text-xs font-medium ${isActive ? 'text-verde-profundo' : isDone ? 'text-gray-400 line-through' : 'text-gray-400'}`}>
                        {label}
                      </span>
                      {i === 0 && <span className="text-gray-200 text-xs">→</span>}
                    </div>
                  );
                })}
              </div>
            </div>
            <button
              onClick={() => navigate('/crear/editor')}
              className="text-sm text-gray-400 hover:text-negro-profundo transition-colors"
            >
              {COPY.checkout.backBtn}
            </button>
          </div>
        )}

        {/* Contenido según paso */}
        <AnimatePresence mode="wait">
          {step === 'summary' && (
            <motion.div key="summary" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <OrderSummary
                order={order}
                pricing={pricing}
                title={title}
                pages={pages}
                photos={photos}
                onFormatChange={handleFormatChange}
                onSizeChange={handleSizeChange}
                onNext={() => setStep('shipping')}
              />
            </motion.div>
          )}

          {step === 'shipping' && (
            <motion.div key="shipping" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <ShippingForm
                order={order}
                errors={errors}
                touched={touched}
                onChange={handleFieldChange}
                onBlur={handleBlur}
                onBack={() => setStep('summary')}
                onConfirm={handleConfirm}
              />
            </motion.div>
          )}

          {step === 'confirmed' && (
            <motion.div key="confirmed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <Confirmation
                orderNumber={orderNumber}
                email={order.email}
                onNewBook={handleNewBook}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {step !== 'confirmed' && <Footer />}
    </div>
  );
}
