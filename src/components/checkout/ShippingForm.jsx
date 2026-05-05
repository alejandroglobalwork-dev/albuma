import { motion } from 'framer-motion';
import { CONFIG } from '../../constants/config';
import { COPY } from '../../constants/copy';

function Field({ label, id, type = 'text', value, error, touched, onChange, onBlur, required = true, placeholder = '', autoComplete }) {
  const hasError = touched && error;
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1.5">
        {label}{required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={e => onChange(id, e.target.value)}
        onBlur={() => onBlur(id)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-describedby={hasError ? `${id}-error` : undefined}
        aria-invalid={hasError ? 'true' : undefined}
        className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none transition-all ${
          hasError
            ? 'border-red-400 bg-red-50 focus:border-red-500 focus:ring-1 focus:ring-red-400'
            : 'border-gray-200 focus:border-verde-profundo focus:ring-1 focus:ring-verde-profundo'
        }`}
      />
      {hasError && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ShippingForm({ order, errors, touched, onChange, onBlur, onBack, onConfirm }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-5"
    >
      <h2 className="text-lg font-semibold text-negro-profundo">Datos de envío</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Nombre" id="firstName" value={order.firstName} error={errors.firstName} touched={touched.firstName}
          onChange={onChange} onBlur={onBlur} placeholder="María" autoComplete="given-name" />
        <Field label="Apellido" id="lastName" value={order.lastName} error={errors.lastName} touched={touched.lastName}
          onChange={onChange} onBlur={onBlur} placeholder="García" autoComplete="family-name" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Email" id="email" type="email" value={order.email} error={errors.email} touched={touched.email}
          onChange={onChange} onBlur={onBlur} placeholder="tu@email.com" autoComplete="email" />
        <Field label="Teléfono" id="phone" type="tel" value={order.phone} error={errors.phone} touched={touched.phone}
          onChange={onChange} onBlur={onBlur} placeholder="+34 600 000 000" autoComplete="tel" />
      </div>

      <Field label="Dirección" id="address" value={order.address} error={errors.address} touched={touched.address}
        onChange={onChange} onBlur={onBlur} placeholder="Calle Mayor 1" autoComplete="street-address" />

      <Field label="Apartamento / Suite" id="address2" value={order.address2} error={errors.address2} touched={touched.address2}
        onChange={onChange} onBlur={onBlur} required={false} placeholder="Piso 2, puerta B (opcional)" autoComplete="address-line2" />

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-1">
          <Field label="Ciudad" id="city" value={order.city} error={errors.city} touched={touched.city}
            onChange={onChange} onBlur={onBlur} placeholder="Madrid" autoComplete="address-level2" />
        </div>
        <div>
          <Field label="Provincia / Estado" id="state" value={order.state} error={errors.state} touched={touched.state}
            onChange={onChange} onBlur={onBlur} placeholder="Madrid" autoComplete="address-level1" />
        </div>
        <div>
          <Field label="Código postal" id="zip" value={order.zip} error={errors.zip} touched={touched.zip}
            onChange={onChange} onBlur={onBlur} placeholder="28001" autoComplete="postal-code" />
        </div>
      </div>

      {/* País — select */}
      <div>
        <label htmlFor="country" className="block text-sm font-medium text-gray-700 mb-1.5">
          País<span className="text-red-400 ml-0.5">*</span>
        </label>
        <select
          id="country"
          value={order.country}
          onChange={e => onChange('country', e.target.value)}
          onBlur={() => onBlur('country')}
          aria-describedby={touched.country && errors.country ? 'country-error' : undefined}
          className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none transition-all bg-white ${
            touched.country && errors.country
              ? 'border-red-400 focus:border-red-500'
              : 'border-gray-200 focus:border-verde-profundo focus:ring-1 focus:ring-verde-profundo'
          }`}
        >
          {CONFIG.countries.map(c => <option key={c}>{c}</option>)}
        </select>
        {touched.country && errors.country && (
          <p id="country-error" role="alert" className="mt-1 text-xs text-red-500">{errors.country}</p>
        )}
      </div>

      {/* Botones */}
      <div className="flex items-center justify-between pt-2">
        <button onClick={onBack} className="text-sm font-medium text-gray-500 hover:text-negro-profundo transition-colors px-4 py-2 rounded-xl hover:bg-gray-100">
          ← Volver al resumen
        </button>
        <button
          onClick={onConfirm}
          className="bg-verde-profundo text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
        >
          {COPY.checkout.submitBtn}
        </button>
      </div>
    </motion.div>
  );
}
