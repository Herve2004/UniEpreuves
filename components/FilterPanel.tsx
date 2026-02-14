
import React from 'react';
import { Filters, Filiere, Niveau, Semestre, Session } from '../types';

interface FilterPanelProps {
  filters: Filters;
  setFilters: (filters: Filters | ((prev: Filters) => Filters)) => void;
  onReset: () => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ filters, setFilters, onReset }) => {
  const filieres: Filiere[] = ['Informatique', 'Réseau', 'Gestion', 'Mathématiques', 'Physique'];
  const niveaux: Niveau[] = ['L1', 'L2', 'L3'];
  const sessions: Session[] = ['Session 1', 'Session 2'];
  const annees = ['2024-2025', '2023-2024', '2022-2023', '2021-2022'];

  // Définition des semestres par niveau
  const getAvailableSemestres = (niveau: Niveau | 'All'): Semestre[] => {
    if (niveau === 'L1') return ['S1', 'S2'];
    if (niveau === 'L2') return ['S3', 'S4'];
    if (niveau === 'L3') return ['S5', 'S6'];
    return ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'];
  };

  const availableSemestres = getAvailableSemestres(filters.niveau);

  const handleChange = (key: keyof Filters, value: string) => {
    if (key === 'niveau') {
      // Si on change de niveau, on vérifie si le semestre actuel est toujours valide
      setFilters(prev => {
        const nextSemestres = getAvailableSemestres(value as Niveau | 'All');
        const isSemestreValid = prev.semestre === 'All' || nextSemestres.includes(prev.semestre as Semestre);
        
        return {
          ...prev,
          niveau: value as Niveau | 'All',
          semestre: isSemestreValid ? prev.semestre : 'All'
        };
      });
    } else {
      setFilters(prev => ({ ...prev, [key]: value }));
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sticky top-24 h-fit">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-slate-900">Filtres</h2>
        <button 
          onClick={onReset}
          className="text-sm text-blue-600 font-semibold hover:text-blue-800 transition-colors"
        >
          Réinitialiser
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Rechercher</label>
          <div className="relative">
            <input 
              type="text"
              value={filters.search}
              onChange={(e) => handleChange('search', e.target.value)}
              placeholder="Algorithmique, SQL..."
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
            />
            <svg className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Filière</label>
          <select 
            value={filters.filiere}
            onChange={(e) => handleChange('filiere', e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="All">Toutes les filières</option>
            {filieres.map(f => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Niveau</label>
          <div className="flex flex-wrap gap-2">
            <button 
              onClick={() => handleChange('niveau', 'All')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${filters.niveau === 'All' ? 'bg-blue-900 text-white border-blue-900' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'}`}
            >
              Tous
            </button>
            {niveaux.map(n => (
              <button 
                key={n}
                onClick={() => handleChange('niveau', n)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${filters.niveau === n ? 'bg-blue-900 text-white border-blue-900' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'}`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Semestre</label>
          <div className="grid grid-cols-4 gap-2">
            <button 
              onClick={() => handleChange('semestre', 'All')}
              className={`px-2 py-1.5 rounded-lg text-xs font-bold border transition-all ${filters.semestre === 'All' ? 'bg-blue-900 text-white border-blue-900' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'}`}
            >
              Tous
            </button>
            {availableSemestres.map(s => (
              <button 
                key={s}
                onClick={() => handleChange('semestre', s)}
                className={`px-2 py-1.5 rounded-lg text-xs font-bold border transition-all ${filters.semestre === s ? 'bg-blue-900 text-white border-blue-900' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'}`}
              >
                {s}
              </button>
            ))}
          </div>
          {filters.niveau !== 'All' && (
            <p className="mt-2 text-[10px] text-slate-400 italic">
              Affichage des semestres pour {filters.niveau}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Session</label>
          <div className="flex gap-2">
            <button 
              onClick={() => handleChange('session', 'All')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all ${filters.session === 'All' ? 'bg-blue-900 text-white border-blue-900' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'}`}
            >
              Toutes
            </button>
            {sessions.map(sess => (
              <button 
                key={sess}
                onClick={() => handleChange('session', sess)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition-all ${filters.session === sess ? 'bg-blue-900 text-white border-blue-900' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'}`}
              >
                {sess}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Année académique</label>
          <select 
            value={filters.annee}
            onChange={(e) => handleChange('annee', e.target.value)}
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="All">Toutes les années</option>
            {annees.map(a => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
