import { motion } from 'framer-motion';
import { CONFIG } from '../../constants/config';

export default function OrderSummary({ order, pricing, title, pages, photos, onFormatChange, onSizeChange, onNext }) {
  const coverPage   = pages[0];
  const coverPhotoId = coverPage?.photos?.[0];
  const coverPhoto  = photos.find(p => p.id === coverPhotoId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-8"
    >
      {/* Resumen del libro */}
      <div className="flex gap-4 items-center bg-crema-suave rounded-2xl p-4">
        {/* Miniatura portada */}
        <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-200 shrink-0 shadow-sm">
          {coverPhoto?.previewUrl
            ? <img src={coverPhoto.previewUrl} alt="Portada" className="w-full h-full object-cover" />
            : <div className="w-full h-full flex items-center justify-center text-gray-400">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
          }
        </div>
        <div>
          <p className="font-semibold text-negro-profundo">{title || 'Mi fotolibro'}</p>
          <p className="text-sm text-gray-500">{pages.length} páginas</p>
        </div>
      </div>

      {/* Selector de formato */}
      <div>
        <h3 className="text-sm font-semibold text-negro-profundo mb-3">Formato</h3>
        <div className="space-y-2">
          {CONFIG.pricing.formats.map(fmt => (
            <label
              key={fmt.id}
              className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                order.format === fmt.id
                  ? 'border-verde-profundo bg-verde-profundo/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  order.format === fmt.id ? 'border-verde-profundo' : 'border-gray-300'
                }`}>
                  {order.format === fmt.id && (
                    <div className="w-2 h-2 rounded-full bg-verde-profundo" />
                  )}
                </div>
                <span className="text-sm font-medium text-negro-profundo">{fmt.label}</span>
              </div>
              <span className="text-sm font-semibold text-negro-profundo">${fmt.price.toFixed(2)} USD</span>
              <input type="radio" name="format" value={fmt.id} checked={order.format === fmt.id}
                onChange={() => onFormatChange(fmt.id)} className="sr-only" />
            </label>
          ))}
        </div>
      </div>

      {/* Selector de tamaño */}
      <div>
        <h3 className="text-sm font-semibold text-negro-profundo mb-3">Tamaño</h3>
        <div className="space-y-2">
          {CONFIG.pricing.sizes.map(sz => (
            <label
              key={sz.id}
              className={`flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${
                order.size === sz.id
                  ? 'border-verde-profundo bg-verde-profundo/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  order.size === sz.id ? 'border-verde-profundo' : 'border-gray-300'
                }`}>
                  {order.size === sz.id && <div className="w-2 h-2 rounded-full bg-verde-profundo" />}
                </div>
                <span className="text-sm font-medium text-negro-profundo">{sz.label}</span>
              </div>
              <span className="text-sm text-gray-500">Envío ${sz.shipping.toFixed(2)}</span>
              <input type="radio" name="size" value={sz.id} checked={order.size === sz.id}
                onChange={() => onSizeChange(sz.id)} className="sr-only" />
            </label>
          ))}
        </div>
      </div>

      {/* Precio dinámico */}
      <div className="bg-crema-suave rounded-2xl p-5 space-y-2">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Subtotal</span>
          <span>${pricing.subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Envío</span>
          <span>${pricing.shipping.toFixed(2)}</span>
        </div>
        <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-negro-profundo">
          <span>Total</span>
          <span>${pricing.total.toFixed(2)} USD</span>
        </div>
      </div>

      <button
        onClick={onNext}
        className="w-full bg-verde-profundo text-white py-4 rounded-xl font-semibold hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
      >
        Continuar con el envío →
      </button>
    </motion.div>
  );
}
