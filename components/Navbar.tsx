
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png'; // Assurez-vous d'avoir un logo dans ce chemin

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;
  const GOOGLE_FORM_URL = "https://forms.gle/votre-lien-google-form";

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-white-900 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                <img src={logo} alt="Logo" />
              </div>
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-900 to-blue-600 tracking-tight">
                UniEpreuves
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className={`${isActive('/') ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-blue-600'} transition-colors duration-200`}
            >
              Accueil
            </Link>
            <Link 
              to="/epreuves" 
              className={`${isActive('/epreuves') ? 'text-blue-600 font-semibold' : 'text-slate-600 hover:text-blue-600'} transition-colors duration-200`}
            >
              Épreuves
            </Link>
            <a 
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl font-bold hover:bg-emerald-100 transition-all border border-emerald-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
              </svg>
              Contribuer
            </a>
            {/* <button className="bg-blue-900 text-white px-5 py-2.5 rounded-xl font-medium hover:bg-blue-800 transition-all shadow-md hover:shadow-lg active:scale-95">
              Connexion
            </button> */}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 animate-slide-down">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link 
              to="/" 
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50"
              onClick={() => setIsOpen(false)}
            >
              Accueil
            </Link>
            <Link 
              to="/epreuves" 
              className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50"
              onClick={() => setIsOpen(false)}
            >
              Épreuves
            </Link>
            <a 
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block px-3 py-2 rounded-md text-base font-bold text-emerald-700 bg-emerald-50"
              onClick={() => setIsOpen(false)}
            >
              Contribuer (Don d'épreuve)
            </a>
            {/* <div className="px-3 py-2">
              <button className="w-full bg-blue-900 text-white px-5 py-2.5 rounded-xl font-medium shadow-md">
                Connexion
              </button>
            </div> */}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
