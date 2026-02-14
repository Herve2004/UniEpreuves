
export type Filiere = 'Informatique' | 'Réseau' | 'Gestion' | 'Mathématiques' | 'Physique';
export type Niveau = 'L1' | 'L2' | 'L3';
export type Semestre = 'S1' | 'S2' | 'S3' | 'S4' | 'S5' | 'S6';
export type Session = 'Session 1' | 'Session 2';

export interface Epreuve {
  id: number;
  module: string;
  filiere: Filiere;
  niveau: Niveau;
  semestre: Semestre;
  session: Session;
  annee: string;
  description: string;
  fichier: string;
  difficulte: 1 | 2 | 3 | 4 | 5;
  nbPages: number;
  dateAjout: string;
}

export interface Filters {
  filiere: Filiere | 'All';
  niveau: Niveau | 'All';
  semestre: Semestre | 'All';
  session: Session | 'All';
  annee: string | 'All';
  search: string;
}
