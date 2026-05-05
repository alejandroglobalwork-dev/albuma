import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import Upload from './pages/Upload';
import StylePicker from './pages/StylePicker';
import Editor from './pages/Editor';
import Checkout from './pages/Checkout';
import useBookStore from './store/useBookStore';
import { COPY } from './constants/copy';

// Guard: redirige si no hay fotos suficientes
function RequirePhotos({ children }) {
  const photos = useBookStore((s) => s.photos);
  if (photos.length < 4) {
    return <Navigate to="/crear" replace state={{ msg: COPY.guards.noPhotos }} />;
  }
  return children;
}

// Guard: redirige si no hay plantilla seleccionada
function RequireTemplate({ children }) {
  const template = useBookStore((s) => s.template);
  const photos   = useBookStore((s) => s.photos);
  if (photos.length < 4) return <Navigate to="/crear" replace />;
  if (!template)         return <Navigate to="/crear/estilo" replace state={{ msg: COPY.guards.noTemplate }} />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"               element={<Home />} />
        <Route path="/crear"          element={<Upload />} />
        <Route path="/crear/estilo"   element={<RequirePhotos><StylePicker /></RequirePhotos>} />
        <Route path="/crear/editor"   element={<RequireTemplate><Editor /></RequireTemplate>} />
        <Route path="/crear/checkout" element={<RequireTemplate><Checkout /></RequireTemplate>} />
        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
