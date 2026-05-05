import { COPY } from '../../constants/copy';

export default function DropZone({ dropzone, photoCount, maxPhotos }) {
  const { getRootProps, getInputProps, isDragActive, isDragReject } = dropzone;
  const isFull = photoCount >= maxPhotos;

  return (
    <div
      {...getRootProps()}
      className={`
        relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all
        ${isFull         ? 'opacity-50 cursor-not-allowed border-gray-200 bg-gray-50'   : ''}
        ${isDragReject   ? 'border-red-400 bg-red-50'                                    : ''}
        ${isDragActive && !isDragReject ? 'border-verde-profundo bg-verde-profundo/5 scale-[1.01]' : ''}
        ${!isDragActive && !isFull && !isDragReject ? 'border-gray-300 bg-crema-suave hover:border-verde-profundo hover:bg-verde-profundo/5' : ''}
      `}
      aria-label="Zona para subir fotos"
    >
      <input {...getInputProps()} aria-label="Seleccionar fotos" />

      {/* Ícono cámara */}
      <div className="flex justify-center mb-4">
        <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center">
          <svg className="w-8 h-8 text-verde-profundo" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
      </div>

      <p className="text-base font-medium text-negro-profundo mb-1">
        {isFull ? 'Has alcanzado el máximo de fotos' : isDragActive ? 'Suelta aquí tus fotos' : COPY.upload.dropzone.idle}
      </p>
      <p className="text-sm text-gray-400">{COPY.upload.dropzone.idleSub}</p>
    </div>
  );
}
