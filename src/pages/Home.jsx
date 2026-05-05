import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { COPY } from '../constants/copy';

// Libro ilustrado con CSS puro — sin imágenes externas
function BookIllustration() {
  return (
    <div className="relative w-64 h-48 mx-auto">
      {/* Sombra */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-56 h-4 bg-black/10 rounded-full blur-md" />

      {/* Página izquierda */}
      <div className="absolute left-4 top-2 w-[108px] h-40 bg-crema-suave rounded-l-sm shadow-lg border border-gray-200 flex flex-col items-center justify-center gap-2 overflow-hidden">
        <div className="w-16 h-12 bg-beige-calido/60 rounded" />
        <div className="w-14 h-1.5 bg-gray-300 rounded" />
        <div className="w-10 h-1.5 bg-gray-200 rounded" />
      </div>

      {/* Lomo */}
      <div className="absolute left-[116px] top-2 w-3 h-40 bg-verde-profundo rounded-sm shadow-md z-10" />

      {/* Página derecha */}
      <div className="absolute right-4 top-2 w-[108px] h-40 bg-white rounded-r-sm shadow-lg border border-gray-200 flex flex-col items-center justify-center gap-2 overflow-hidden">
        <div className="w-16 h-20 bg-verde-profundo/10 rounded" />
        <div className="w-14 h-1.5 bg-gray-200 rounded" />
      </div>

      {/* Detalles decorativos */}
      <div className="absolute left-[108px] top-6 w-1 h-28 bg-verde-profundo/30 z-20" />
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero */}
      <main className="flex-1">
        <section className="bg-crema-suave">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 flex flex-col-reverse sm:flex-row items-center gap-12">

            {/* Texto */}
            <motion.div
              className="flex-1 text-center sm:text-left"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-3xl sm:text-5xl font-bold text-negro-profundo leading-tight mb-4">
                {COPY.home.headline}
              </h1>
              <p className="text-lg text-gray-600 mb-8 max-w-lg">
                {COPY.home.subtitle}
              </p>
              <button
                onClick={() => navigate('/crear')}
                className="bg-verde-profundo text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
              >
                {COPY.home.cta}
              </button>
            </motion.div>

            {/* Ilustración libro */}
            <motion.div
              className="flex-1 flex justify-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <BookIllustration />
            </motion.div>
          </div>
        </section>

        {/* 3 pasos */}
        <section className="py-16 sm:py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-negro-profundo text-center mb-12">
              {COPY.home.stepsTitle}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {COPY.home.steps.map((step, idx) => (
                <motion.div
                  key={step.num}
                  className="flex flex-col items-center text-center gap-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1 * idx }}
                >
                  {/* Número */}
                  <div className="w-14 h-14 rounded-2xl bg-verde-profundo flex items-center justify-center">
                    <span className="text-white text-xl font-bold">{step.num}</span>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-negro-profundo mb-1">{step.title}</h3>
                    <p className="text-gray-500 text-sm">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA secundario */}
            <div className="text-center mt-12">
              <button
                onClick={() => navigate('/crear')}
                className="bg-verde-profundo text-white px-8 py-4 rounded-2xl text-base font-semibold hover:bg-opacity-90 transition-all"
              >
                {COPY.home.cta}
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
