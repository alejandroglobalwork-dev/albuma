import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { COPY } from '../../constants/copy';
import useBookStore from '../../store/useBookStore';

export default function Toolbar({ onAddText, onPreview }) {
  const navigate = useNavigate();
  const { title, setTitle } = useBookStore();
  const [editing, setEditing] = useState(false);

  return (
    <div className="bg-white border-b border-gray-100 px-4 py-3 flex items-center gap-3 flex-wrap">

      {/* Volver */}
      <button
        onClick={() => navigate('/crear/estilo')}
        className="text-sm text-gray-500 hover:text-negro-profundo transition-colors px-3 py-1.5 rounded-lg hover:bg-gray-100 shrink-0"
      >
        {COPY.editor.backBtn}
      </button>

      <div className="w-px h-5 bg-gray-200 hidden sm:block" />

      {/* Título editable */}
      <div className="flex-1 min-w-0">
        {editing ? (
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={() => setEditing(false)}
            onKeyDown={(e) => e.key === 'Enter' && setEditing(false)}
            className="w-full text-sm font-semibold text-negro-profundo bg-crema-suave border border-verde-profundo rounded-lg px-3 py-1.5 focus:outline-none"
            aria-label="Título del libro"
          />
        ) : (
          <button
            onClick={() => setEditing(true)}
            className="flex items-center gap-1.5 group max-w-full"
            title="Haz clic para editar el título"
          >
            <span className="text-sm font-semibold text-negro-profundo truncate">{title}</span>
            <svg className="w-3.5 h-3.5 text-gray-400 group-hover:text-verde-profundo shrink-0 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>
        )}
      </div>

      {/* Añadir texto */}
      <button
        onClick={onAddText}
        className="text-sm font-medium text-verde-profundo border border-verde-profundo px-3 py-1.5 rounded-lg hover:bg-verde-profundo hover:text-white transition-all shrink-0"
        aria-label="Añadir texto"
      >
        {COPY.editor.addTextBtn}
      </button>

      {/* Vista previa */}
      <button
        onClick={onPreview}
        className="text-sm font-medium text-gray-600 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-all shrink-0 hidden sm:block"
      >
        {COPY.editor.previewBtn}
      </button>

      {/* CTA principal */}
      <button
        onClick={() => navigate('/crear/checkout')}
        className="bg-verde-profundo text-white text-sm font-semibold px-4 py-1.5 rounded-lg hover:bg-opacity-90 transition-all shrink-0 shadow-sm"
      >
        {COPY.editor.orderBtn}
      </button>
    </div>
  );
}
