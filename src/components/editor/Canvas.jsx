import { useRef, useEffect } from 'react';
import { useEditor } from '../../hooks/useEditor';

// Error boundary ligero para el canvas
import React from 'react';
class CanvasErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { error: false }; }
  static getDerivedStateFromError() { return { error: true }; }
  render() {
    if (this.state.error) {
      return (
        <div className="w-full aspect-square bg-gray-50 rounded-2xl flex items-center justify-center flex-col gap-3 text-gray-400">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-center px-4">El editor no pudo cargar. Recarga la página.</p>
        </div>
      );
    }
    return this.props.children;
  }
}

function FabricCanvas({ onReady }) {
  const canvasElRef = useRef(null);
  const { fabricRef, addText } = useEditor(canvasElRef);

  // Exponer addText al padre
  useEffect(() => {
    if (onReady) onReady({ addText });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="w-full aspect-square bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100 relative">
      <canvas
        ref={canvasElRef}
        aria-label="Editor del libro"
        className="w-full h-full"
      />
    </div>
  );
}

export default function Canvas({ onReady }) {
  return (
    <CanvasErrorBoundary>
      <FabricCanvas onReady={onReady} />
    </CanvasErrorBoundary>
  );
}
