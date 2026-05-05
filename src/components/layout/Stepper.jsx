// Barra de progreso de pasos del flujo de creación

const STEPS = [
  { num: 1, label: 'Tus fotos',   path: '/crear' },
  { num: 2, label: 'Tu estilo',   path: '/crear/estilo' },
  { num: 3, label: 'Tu libro',    path: '/crear/editor' },
  { num: 4, label: 'Tu pedido',   path: '/crear/checkout' },
];

export default function Stepper({ currentStep }) {
  return (
    <div className="bg-crema-suave border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between sm:justify-start sm:gap-0">
          {STEPS.map((step, idx) => {
            const isActive    = step.num === currentStep;
            const isCompleted = step.num < currentStep;
            const isLast      = idx === STEPS.length - 1;

            return (
              <div key={step.num} className="flex items-center">
                {/* Step circle + label */}
                <div className="flex items-center gap-2">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                      isCompleted
                        ? 'bg-verde-profundo text-white'
                        : isActive
                        ? 'bg-verde-profundo text-white ring-4 ring-verde-profundo/20'
                        : 'bg-white text-gray-400 border border-gray-200'
                    }`}
                    aria-current={isActive ? 'step' : undefined}
                  >
                    {isCompleted ? (
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : step.num}
                  </div>
                  <span
                    className={`hidden sm:block text-sm font-medium transition-all ${
                      isActive ? 'text-verde-profundo' : isCompleted ? 'text-gray-600' : 'text-gray-400'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>

                {/* Connector line */}
                {!isLast && (
                  <div
                    className={`hidden sm:block mx-4 h-px flex-1 w-12 transition-all ${
                      isCompleted ? 'bg-verde-profundo' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile: solo muestra el paso actual */}
        <p className="sm:hidden text-xs text-gray-500 mt-1">
          Paso {currentStep} de {STEPS.length} — <span className="font-medium text-negro-profundo">{STEPS[currentStep - 1]?.label}</span>
        </p>
      </div>
    </div>
  );
}
