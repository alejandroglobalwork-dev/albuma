import { useEffect, useRef } from 'react';
import { Canvas, FabricImage, IText, Rect } from 'fabric';
import useBookStore from '../store/useBookStore';

// Calcula posición y escala para encajar una imagen en un área dada
function fitImageInArea(img, areaX, areaY, areaW, areaH, padding = 8) {
  const imgW = img.width || 100;
  const imgH = img.height || 100;
  const scaleX = (areaW - padding * 2) / imgW;
  const scaleY = (areaH - padding * 2) / imgH;
  const scale  = Math.min(scaleX, scaleY);
  img.set({
    left:        areaX + padding + (areaW - padding * 2 - imgW * scale) / 2,
    top:         areaY + padding + (areaH - padding * 2 - imgH * scale) / 2,
    scaleX:      scale,
    scaleY:      scale,
    selectable:  true,
    hasControls: true,
    hasBorders:  true,
  });
}

// Crea un rectángulo placeholder cuando la foto no está disponible
function makePlaceholder(areaX, areaY, areaW, areaH, color = '#d1d5db') {
  return new Rect({
    left:      areaX + 8,
    top:       areaY + 8,
    width:     areaW - 16,
    height:    areaH - 16,
    fill:      color,
    selectable: false,
    rx: 4, ry: 4,
  });
}

// Carga las fotos de una página en el canvas según el layout de la plantilla
async function renderPage(canvas, page, allPhotos, template) {
  canvas.clear();
  canvas.backgroundColor = template?.bg || '#ffffff';

  const SIZE = canvas.width;          // canvas cuadrado
  const ppp  = template?.photosPerPage || 1;

  // Fotos de esta página (con fallback a placeholder si la URL no existe)
  const pagePhotos = (page.photos || [])
    .map(id => allPhotos.find(p => p.id === id))
    .filter(Boolean);

  const areas = getAreas(ppp, SIZE, template?.id);

  for (let i = 0; i < areas.length; i++) {
    const { x, y, w, h } = areas[i];
    const photo = pagePhotos[i];

    if (photo?.previewUrl) {
      try {
        const img = await FabricImage.fromURL(photo.previewUrl, { crossOrigin: 'anonymous' });
        fitImageInArea(img, x, y, w, h, template?.id === 'clasico' ? 24 : 6);
        canvas.add(img);
      } catch {
        canvas.add(makePlaceholder(x, y, w, h));
      }
    } else {
      canvas.add(makePlaceholder(x, y, w, h));
    }
  }

  // Textos guardados en el store
  for (const t of page.texts || []) {
    const text = new IText(t.content, {
      left:       t.x,
      top:        t.y,
      fontSize:   18,
      fill:       template?.textColor || '#1A1A1A',
      fontFamily: 'Inter, sans-serif',
      data:       { id: t.id },
    });
    canvas.add(text);
  }

  canvas.renderAll();
}

// Devuelve las áreas (x, y, w, h) donde colocar las fotos según layout
function getAreas(ppp, size, templateId) {
  if (ppp === 1) {
    return [{ x: 0, y: 0, w: size, h: size }];
  }
  if (ppp === 2) {
    const half = size / 2;
    return [
      { x: 0,    y: 0, w: half, h: size },
      { x: half, y: 0, w: half, h: size },
    ];
  }
  // 4 fotos: grid 2x2
  const half = size / 2;
  return [
    { x: 0,    y: 0,    w: half, h: half },
    { x: half, y: 0,    w: half, h: half },
    { x: 0,    y: half, w: half, h: half },
    { x: half, y: half, w: half, h: half },
  ];
}

// Hook principal del editor
export function useEditor(canvasElRef) {
  const fabricRef = useRef(null);
  const { photos, template, pages, currentPage, addTextToPage } = useBookStore();

  // Inicializar el canvas Fabric una sola vez
  useEffect(() => {
    if (!canvasElRef.current) return;
    const fc = new Canvas(canvasElRef.current, {
      width:           500,
      height:          500,
      backgroundColor: template?.bg || '#ffffff',
      selection:       true,
    });
    fabricRef.current = fc;
    return () => { fc.dispose(); fabricRef.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Re-renderizar cuando cambia la página o las fotos
  useEffect(() => {
    const fc = fabricRef.current;
    if (!fc || !pages[currentPage]) return;
    renderPage(fc, pages[currentPage], photos, template);
  }, [currentPage, pages, photos, template]);

  // Añadir texto en la posición central del canvas
  const addText = () => {
    const fc = fabricRef.current;
    if (!fc) return;
    const page = pages[currentPage];
    if (!page) return;

    const content = 'Escribe aquí';
    const textObj = new IText(content, {
      left:       fc.width / 2 - 60,
      top:        fc.height / 2 - 12,
      fontSize:   18,
      fill:       template?.textColor || '#1A1A1A',
      fontFamily: 'Inter, sans-serif',
    });
    fc.add(textObj);
    fc.setActiveObject(textObj);
    fc.renderAll();

    // Persiste en el store
    addTextToPage(page.id, content);
  };

  return { fabricRef, addText };
}
