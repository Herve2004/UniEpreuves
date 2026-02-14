
import React from 'react';
import { Link } from 'react-router-dom';
import { Epreuve } from '../types';
import { getFiliereColor, getNiveauColor, getSemestreColor, getSessionColor } from '../utils/formatters';

interface EpreuveCardProps {
  epreuve: Epreuve;
}

const EpreuveCard: React.FC<EpreuveCardProps> = ({ epreuve }) => {
  return (
    <div className="group bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:scale-[1.02] transition-all duration-300 overflow-hidden flex flex-col">
      <div className="p-5 flex-1">
        <div className="flex flex-wrap gap-2 mb-4">
          <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${getFiliereColor(epreuve.filiere)}`}>
            {epreuve.filiere}
          </span>
          <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${getNiveauColor(epreuve.niveau)}`}>
            {epreuve.niveau}
          </span>
          <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${getSemestreColor(epreuve.semestre)}`}>
            {epreuve.semestre}
          </span>
          <span className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${getSessionColor(epreuve.session)}`}>
            {epreuve.session}
          </span>
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-2 leading-tight group-hover:text-blue-700 transition-colors">
          {epreuve.module}
        </h3>
        
        <p className="text-slate-500 text-sm line-clamp-3 mb-4 leading-relaxed">
          {epreuve.description}
        </p>

        <div className="flex items-center gap-3 text-xs font-medium text-slate-400">
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            {epreuve.annee}
          </div>
          <div className="flex items-center">
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            {epreuve.nbPages} pages
          </div>
        </div>
      </div>

      <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
        <Link 
          to={`/epreuve/${epreuve.id}`}
          className="text-blue-700 text-sm font-bold hover:underline flex items-center"
        >
          Voir détails
          <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </Link>
        <button className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 border border-emerald-200">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          PDF
        </button>
      </div>
    </div>
  );
};

export default EpreuveCard;
