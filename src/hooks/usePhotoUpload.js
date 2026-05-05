import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { CONFIG } from '../constants/config';
import { COPY } from '../constants/copy';
import useBookStore from '../store/useBookStore';

// Hook que encapsula toda la lógica de subida de fotos
export function usePhotoUpload() {
  const { photos, addPhotos, removePhoto } = useBookStore();
  const [errors, setErrors] = useState([]);

  const clearErrors = () => setErrors([]);

  const onDrop = useCallback(
    (accepted, rejected) => {
      const newErrors = [];

      // Validar archivos rechazados por Dropzone
      rejected.forEach(({ file, errors: fileErrors }) => {
        fileErrors.forEach((err) => {
          if (err.code === 'file-too-large') {
            newErrors.push(`"${file.name}": ${COPY.upload.errors.tooLarge}`);
          } else if (err.code === 'file-invalid-type') {
            newErrors.push(`"${file.name}": ${COPY.upload.errors.badFormat}`);
          }
        });
      });

      // Verificar límite total
      const slots = CONFIG.upload.maxPhotos - photos.length;
      if (accepted.length > slots) {
        newErrors.push(COPY.upload.errors.tooMany);
      }

      const toAdd = accepted.slice(0, Math.max(0, slots)).map((file) => ({
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name: file.name,
        previewUrl: URL.createObjectURL(file),
        size: file.size,
        file,
      }));

      if (toAdd.length > 0) addPhotos(toAdd);
      if (newErrors.length > 0) setErrors(newErrors);
    },
    [photos.length, addPhotos]
  );

  const dropzone = useDropzone({
    onDrop,
    accept: CONFIG.upload.acceptedFormats,
    maxSize: CONFIG.upload.maxSizeBytes,
    multiple: true,
    disabled: photos.length >= CONFIG.upload.maxPhotos,
  });

  return {
    photos,
    removePhoto,
    errors,
    clearErrors,
    dropzone,
    canProceed: photos.length >= CONFIG.upload.minPhotos,
  };
}
