
import React from 'react';

interface EmptyStateProps {
  onReset: () => void;
}

const EmptyState: React.FC<EmptyStateProps> = ({ onReset }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-6">
        <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-2">Aucune épreuve trouvée</h3>
      <p className="text-slate-500 mb-8 max-w-sm">
        Désolé, nous n'avons trouvé aucune épreuve correspondant à vos critères de recherche.
      </p>
      <button 
        onClick={onReset}
        className="px-6 py-2.5 bg-blue-900 text-white rounded-xl font-bold hover:bg-blue-800 transition-all shadow-md"
      >
        Réinitialiser les filtres
      </button>
    </div>
  );
};

export default EmptyState;
