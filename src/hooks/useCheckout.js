import { useState } from 'react';
import { CONFIG } from '../constants/config';
import useBookStore from '../store/useBookStore';

// Calcula el precio total según las opciones seleccionadas
export function calcTotal(formatId, sizeId) {
  const format  = CONFIG.pricing.formats.find(f => f.id === formatId);
  const size    = CONFIG.pricing.sizes.find(s => s.id === sizeId);
  const subtotal = format?.price  ?? 0;
  const shipping = size?.shipping ?? 0;
  return { subtotal, shipping, total: subtotal + shipping };
}

// Validaciones de campos del formulario
const validators = {
  firstName:  v => v.trim().length >= 2  ? '' : 'Introduce tu nombre completo.',
  lastName:   v => v.trim().length >= 2  ? '' : 'Introduce tu apellido.',
  email:      v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'El email no tiene un formato válido.',
  phone:      v => v.trim().length >= 7  ? '' : 'Introduce un número de teléfono válido.',
  address:    v => v.trim().length >= 5  ? '' : 'Introduce tu dirección completa.',
  city:       v => v.trim().length >= 2  ? '' : 'Introduce tu ciudad.',
  state:      v => v.trim().length >= 2  ? '' : 'Introduce tu provincia o estado.',
  zip:        v => v.trim().length >= 3  ? '' : 'Introduce tu código postal.',
  country:    v => v.trim().length >= 2  ? '' : 'Selecciona un país.',
  address2:   () => '',  // opcional
};

// Genera número de pedido aleatorio: ALB-XXXXX
function generateOrderNumber() {
  return 'ALB-' + Math.floor(10000 + Math.random() * 90000);
}

export function useCheckout() {
  const { order, setOrderField, resetAll, pages, title } = useBookStore();
  const [step, setStep]           = useState('summary'); // 'summary' | 'shipping' | 'confirmed'
  const [errors, setErrors]       = useState({});
  const [orderNumber, setOrderNum] = useState('');
  const [touched, setTouched]     = useState({});

  // Precio dinámico
  const pricing = calcTotal(order.format, order.size);

  // Página de portada para el resumen
  const coverPage  = pages[0];
  const coverPhoto = null; // se pasa desde el componente

  const handleFormatChange = (id) => setOrderField('format', id);
  const handleSizeChange   = (id) => setOrderField('size', id);

  const handleFieldChange = (field, value) => {
    setOrderField(field, value);
    if (touched[field]) {
      setErrors(prev => ({ ...prev, [field]: validators[field]?.(value) ?? '' }));
    }
  };

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    setErrors(prev => ({ ...prev, [field]: validators[field]?.(order[field]) ?? '' }));
  };

  const validateAll = () => {
    const required = ['firstName','lastName','email','phone','address','city','state','zip','country'];
    const newErrors = {};
    const newTouched = {};
    required.forEach(f => {
      newTouched[f] = true;
      newErrors[f]  = validators[f]?.(order[f]) ?? '';
    });
    setTouched(newTouched);
    setErrors(newErrors);
    return Object.values(newErrors).every(e => e === '');
  };

  const handleConfirm = () => {
    if (!validateAll()) return;
    setOrderNum(generateOrderNumber());
    setStep('confirmed');
  };

  const handleNewBook = () => {
    resetAll();
  };

  return {
    step, setStep,
    order, pricing,
    errors, touched,
    orderNumber,
    title, coverPage, pages,
    handleFormatChange,
    handleSizeChange,
    handleFieldChange,
    handleBlur,
    handleConfirm,
    handleNewBook,
  };
}
