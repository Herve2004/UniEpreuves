
import React from 'react';
import { Link } from 'react-router-dom';

const HeroSection: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-white pt-16 pb-15">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl">
        <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-sky-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
          Votre bibliothèque d'<span className="text-blue-700">épreuves universitaires</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto mb-10 leading-relaxed">
          Accédez gratuitement à des centaines d'annales d'examens corrigées ou non pour préparer au mieux vos partiels et vos contrôles continus.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16">
          <Link 
            to="/epreuves" 
            className="w-full sm:w-auto px-8 py-4 bg-blue-900 text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-900/20 hover:bg-blue-800 transition-all hover:scale-105 active:scale-95"
          >
            Découvrir les épreuves
          </Link>
          <button className="w-full sm:w-auto px-8 py-4 bg-white text-blue-900 border-2 border-blue-900/10 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all">
            Comment ça marche ?
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="p-6 bg-white rounded-2xl shadow-card border border-slate-100">
            <div className="text-3xl font-bold text-blue-700 mb-1">150+</div>
            <div className="text-slate-500 font-medium">Épreuves disponibles</div>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-card border border-slate-100">
            <div className="text-3xl font-bold text-blue-700 mb-1">5</div>
            <div className="text-slate-500 font-medium">Filières principales</div>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-card border border-slate-100">
            <div className="text-3xl font-bold text-blue-700 mb-1">3</div>
            <div className="text-slate-500 font-medium">Niveaux de licence</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
