
import { useState, useEffect, useMemo, Dispatch, SetStateAction } from 'react';
import { Epreuve, Filters } from '../types/index';
import { epreuvesData } from '../data/epreuves';

export const useEpreuves = () => {
  const [epreuves, setEpreuves] = useState<Epreuve[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<Filters>({
    filiere: 'All',
    niveau: 'All',
    semestre: 'All',
    session: 'All',
    annee: 'All',
    search: '',
  });

  useEffect(() => {
    // Simulate API fetch
    const fetchEpreuves = async () => {
      setLoading(true);
      try {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 800));
        setEpreuves(epreuvesData as Epreuve[]);
      } catch (err) {
        console.error(err);
        setError("Erreur lors du chargement des épreuves.");
      } finally {
        setLoading(false);
      }
    };

    fetchEpreuves();
  }, []);

  const filteredEpreuves = useMemo(() => {
    return epreuves.filter(epreuve => {
      const matchFiliere = filters.filiere === 'All' || epreuve.filiere === filters.filiere;
      const matchNiveau = filters.niveau === 'All' || epreuve.niveau === filters.niveau;
      const matchSemestre = filters.semestre === 'All' || epreuve.semestre === filters.semestre;
      const matchSession = filters.session === 'All' || epreuve.session === filters.session;
      const matchAnnee = filters.annee === 'All' || epreuve.annee === filters.annee;
      const matchSearch = epreuve.module.toLowerCase().includes(filters.search.toLowerCase()) || 
                          epreuve.description.toLowerCase().includes(filters.search.toLowerCase());

      return matchFiliere && matchNiveau && matchSemestre && matchSession && matchAnnee && matchSearch;
    });
  }, [epreuves, filters]);

  const resetFilters = () => {
    setFilters({
      filiere: 'All',
      niveau: 'All',
      semestre: 'All',
      session: 'All',
      annee: 'All',
      search: '',
    });
  };

  return {
    epreuves,
    filteredEpreuves,
    loading,
    error,
    filters,
    setFilters: setFilters as Dispatch<SetStateAction<Filters>>,
    resetFilters,
  };
};
