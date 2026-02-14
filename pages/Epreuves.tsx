
import React, { useState } from 'react';
import FilterPanel from '../components/FilterPanel';
import EpreuveCard from '../components/EpreuveCard';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';
import { useEpreuves } from '../hooks/useEpreuves';

const Epreuves: React.FC = () => {
  const { filteredEpreuves, loading, filters, setFilters, resetFilters } = useEpreuves();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const GOOGLE_FORM_URL = "https://forms.gle/votre-lien-google-form";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Catalogue des épreuves</h1>
          <p className="text-slate-500">
            {filteredEpreuves.length} {filteredEpreuves.length > 1 ? 'épreuves trouvées' : 'épreuve trouvée'}
          </p>
        </div>
        
        {/* Mobile Filter Toggle */}
        <button 
          onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
          className="md:hidden flex items-center justify-center gap-2 px-5 py-3 bg-blue-900 text-white rounded-xl font-bold w-full"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          {isMobileFilterOpen ? 'Fermer les filtres' : 'Filtrer les résultats'}
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters - Hidden on mobile unless toggled */}
        <aside className={`${isMobileFilterOpen ? 'block' : 'hidden'} md:block w-full md:w-80 flex-shrink-0`}>
          <FilterPanel 
            filters={filters} 
            setFilters={setFilters} 
            onReset={resetFilters} 
          />
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          {loading ? (
            <LoadingSpinner />
          ) : filteredEpreuves.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredEpreuves.map(epreuve => (
                  <EpreuveCard key={epreuve.id} epreuve={epreuve} />
                ))}
              </div>
              
              {/* Contribution Banner at the end of results */}
              <div className="mt-16 bg-slate-100 rounded-3xl p-8 border border-slate-200 text-center">
                <h3 className="text-xl font-bold text-slate-900 mb-2">Vous ne trouvez pas votre bonheur ?</h3>
                <p className="text-slate-500 mb-6">Aidez-nous à enrichir la plateforme en partageant vos propres épreuves.</p>
                <a 
                  href={GOOGLE_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-900 border border-slate-200 rounded-xl font-bold hover:bg-slate-50 transition-all shadow-sm"
                >
                  <svg className="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                  </svg>
                  Proposer une épreuve
                </a>
              </div>
            </>
          ) : (
            <EmptyState onReset={resetFilters} />
          )}
        </main>
      </div>
    </div>
  );
};

export default Epreuves;
