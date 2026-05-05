import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// Store global del fotolibro — persiste en localStorage
const useBookStore = create(
  persist(
    (set, get) => ({
      // --- Fotos subidas ---
      photos: [], // [{ id, name, previewUrl, size }]

      addPhotos: (newPhotos) =>
        set((state) => ({
          photos: [...state.photos, ...newPhotos].slice(0, 50),
        })),

      removePhoto: (id) =>
        set((state) => ({
          photos: state.photos.filter((p) => p.id !== id),
          // Limpiar referencias en páginas si ya existe el editor
          pages: state.pages.map((page) => ({
            ...page,
            photos: page.photos.filter((pid) => pid !== id),
          })),
        })),

      clearPhotos: () => set({ photos: [] }),

      // --- Plantilla seleccionada ---
      template: null, // { id, name, layout, photosPerPage, ... }

      setTemplate: (template) => set({ template }),

      // --- Editor: páginas del libro ---
      pages: [],      // [{ id, photos: [photoId], texts: [{ id, content, x, y }], layout }]
      title: 'Mi fotolibro',
      currentPage: 0,

      setTitle: (title) => set({ title }),

      setCurrentPage: (idx) => set({ currentPage: idx }),

      // Genera páginas automáticamente según fotos y plantilla
      buildPages: () => {
        const { photos, template } = get();
        if (!template || photos.length === 0) return;

        const ppp = template.photosPerPage || 1;
        const pages = [];

        // Portada: 1 foto grande
        pages.push({
          id: 'cover',
          type: 'cover',
          photos: photos.slice(0, 1).map((p) => p.id),
          texts: [],
        });

        // Páginas interiores
        const interior = photos.slice(1);
        for (let i = 0; i < interior.length; i += ppp) {
          pages.push({
            id: `page-${i}`,
            type: 'interior',
            photos: interior.slice(i, i + ppp).map((p) => p.id),
            texts: [],
          });
        }

        // Contraportada
        if (photos.length > 1) {
          pages.push({
            id: 'back',
            type: 'back',
            photos: photos.slice(-1).map((p) => p.id),
            texts: [],
          });
        }

        set({ pages, currentPage: 0 });
      },

      setPages: (pages) => set({ pages }),

      addTextToPage: (pageId, text) =>
        set((state) => ({
          pages: state.pages.map((p) =>
            p.id === pageId
              ? { ...p, texts: [...p.texts, { id: Date.now().toString(), content: text, x: 50, y: 50 }] }
              : p
          ),
        })),

      removeTextFromPage: (pageId, textId) =>
        set((state) => ({
          pages: state.pages.map((p) =>
            p.id === pageId
              ? { ...p, texts: p.texts.filter((t) => t.id !== textId) }
              : p
          ),
        })),

      reorderPages: (fromIdx, toIdx) => {
        const pages = [...get().pages];
        const [moved] = pages.splice(fromIdx, 1);
        pages.splice(toIdx, 0, moved);
        set({ pages });
      },

      // --- Checkout ---
      order: {
        format: 'tapa-dura',
        size: 'medium',
        firstName: '', lastName: '', email: '', phone: '',
        address: '', address2: '', city: '', state: '', zip: '', country: 'España',
      },

      setOrderField: (field, value) =>
        set((state) => ({ order: { ...state.order, [field]: value } })),

      // --- Reset completo (nuevo libro) ---
      resetAll: () =>
        set({
          photos: [],
          template: null,
          pages: [],
          title: 'Mi fotolibro',
          currentPage: 0,
          order: {
            format: 'tapa-dura',
            size: 'medium',
            firstName: '', lastName: '', email: '', phone: '',
            address: '', address2: '', city: '', state: '', zip: '', country: 'España',
          },
        }),
    }),
    {
      name: 'albuma-book',
      // Persistimos fotos SIN el objeto File (no serializable).
      // Las previewUrl de blob: se filtran — al recargar habrá que re-subir fotos.
      partialize: (state) => ({
        photos:   state.photos.map(({ file, ...rest }) => rest), // excluye File object
        template: state.template,
        title:    state.title,
        order:    state.order,
      }),
    }
  )
);

export default useBookStore;
