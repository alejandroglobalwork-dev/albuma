import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { COPY } from '../../constants/copy';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-tight text-negro-profundo">
          {COPY.nav.logo}
        </Link>

        {/* Desktop CTA */}
        <div className="hidden sm:flex items-center gap-4">
          <button
            onClick={() => navigate('/crear')}
            className="bg-verde-profundo text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-opacity-90 transition-all"
          >
            {COPY.nav.cta}
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="sm:hidden p-2 rounded-lg text-negro-profundo"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menú"
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="sm:hidden border-t border-gray-100 px-4 py-4 bg-white">
          <button
            onClick={() => { navigate('/crear'); setMenuOpen(false); }}
            className="w-full bg-verde-profundo text-white px-5 py-3 rounded-xl text-sm font-semibold"
          >
            {COPY.nav.cta}
          </button>
        </div>
      )}
    </nav>
  );
}
