
export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

export const getFiliereColor = (filiere: string): string => {
  switch (filiere) {
    case 'Informatique': return 'bg-blue-100 text-blue-700 border-blue-200';
    case 'Réseau': return 'bg-purple-100 text-purple-700 border-purple-200';
    case 'Gestion': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
    case 'Mathématiques': return 'bg-orange-100 text-orange-700 border-orange-200';
    case 'Physique': return 'bg-cyan-100 text-cyan-700 border-cyan-200';
    default: return 'bg-gray-100 text-gray-700 border-gray-200';
  }
};

export const getNiveauColor = (niveau: string): string => {
  switch (niveau) {
    case 'L1': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    case 'L2': return 'bg-green-100 text-green-700 border-green-200';
    case 'L3': return 'bg-red-100 text-red-700 border-red-200';
    default: return 'bg-gray-100 text-gray-700 border-gray-200';
  }
};

export const getSemestreColor = (semestre: string): string => {
  switch (semestre) {
    case 'S1': return 'bg-sky-100 text-sky-700 border-sky-200';
    case 'S2': return 'bg-amber-100 text-amber-700 border-amber-200';
    case 'S3': return 'bg-indigo-100 text-indigo-700 border-indigo-200';
    case 'S4': return 'bg-rose-100 text-rose-700 border-rose-200';
    case 'S5': return 'bg-violet-100 text-violet-700 border-violet-200';
    case 'S6': return 'bg-teal-100 text-teal-700 border-teal-200';
    default: return 'bg-gray-100 text-gray-700 border-gray-200';
  }
};

export const getSessionColor = (session: string): string => {
  return session === 'Session 1' 
    ? 'bg-blue-50 text-blue-600 border-blue-100' 
    : 'bg-orange-50 text-orange-600 border-orange-100';
};
