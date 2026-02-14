
import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { epreuvesData } from '../data/epreuves';
import { Epreuve } from '../types/index';
import { getFiliereColor, getNiveauColor, getSemestreColor, getSessionColor, formatDate } from '../utils/formatters';

const Detail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const epreuve = (epreuvesData as Epreuve[]).find(e => e.id === Number(id));

  if (!epreuve) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Épreuve introuvable</h2>
        <Link to="/epreuves" className="text-blue-700 font-bold hover:underline">Retour au catalogue</Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in pb-20 md:pb-0">
      <div className="bg-blue-900 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center text-blue-200 hover:text-white mb-8 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Retour aux épreuves
          </button>
          
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
            {epreuve.module}
          </h1>

          <div className="flex flex-wrap gap-3">
            <span className={`px-4 py-1.5 rounded-xl text-sm font-bold border ${getFiliereColor(epreuve.filiere)}`}>
              {epreuve.filiere}
            </span>
            <span className={`px-4 py-1.5 rounded-xl text-sm font-bold border ${getNiveauColor(epreuve.niveau)}`}>
              {epreuve.niveau}
            </span>
            <span className={`px-4 py-1.5 rounded-xl text-sm font-bold border ${getSemestreColor(epreuve.semestre)}`}>
              {epreuve.semestre}
            </span>
            <span className={`px-4 py-1.5 rounded-xl text-sm font-bold border ${getSessionColor(epreuve.session)}`}>
              {epreuve.session}
            </span>
            <span className="px-4 py-1.5 rounded-xl text-sm font-bold bg-white/10 text-white border border-white/20">
              {epreuve.annee}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Description</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                {epreuve.description}
              </p>
            </section>

            <section className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Informations complémentaires</h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-sm text-slate-400 mb-1">Session d'examen</div>
                  <div className="font-bold text-slate-900">{epreuve.session}</div>
                </div>
                <div>
                  <div className="text-sm text-slate-400 mb-1">Nombre de pages</div>
                  <div className="font-bold text-slate-900">{epreuve.nbPages} pages</div>
                </div>
                <div>
                  <div className="text-sm text-slate-400 mb-1">Difficulté</div>
                  <div className="flex text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className={`w-5 h-5 ${i < epreuve.difficulte ? 'fill-current' : 'text-slate-200'}`} viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-sm text-slate-400 mb-1">Ajouté le</div>
                  <div className="font-bold text-slate-900">{formatDate(epreuve.dateAjout)}</div>
                </div>
              </div>
            </section>

            <section>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Compétences évaluées</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {['Maîtrise des concepts de base', 'Application pratique et exercices', 'Analyse et résolution de problèmes', 'Qualité de la rédaction'].map((item, idx) => (
                  <li key={idx} className="flex items-center space-x-3 text-slate-600">
                    <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="lg:sticky lg:top-24 h-fit">
            <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-card space-y-4">
              <button className="w-full py-4 bg-blue-900 text-white rounded-2xl font-bold hover:bg-blue-800 transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-900/10">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Aperçu PDF
              </button>
              <button className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all flex items-center justify-center gap-3 shadow-lg shadow-emerald-500/10">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Télécharger
              </button>
              <button className="w-full py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition-all flex items-center justify-center gap-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                Ajouter aux favoris
              </button>
            </div>
          </aside>
        </div>
      </div>
      
      {/* Sticky mobile actions */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-4 grid grid-cols-2 gap-4 shadow-2xl z-40">
        <button className="bg-blue-900 text-white py-3 rounded-xl font-bold">Aperçu</button>
        <button className="bg-emerald-500 text-white py-3 rounded-xl font-bold">Télécharger</button>
      </div>
    </div>
  );
};

export default Detail;
