
import React from 'react';
import HeroSection from '../components/HeroSection';
import EpreuveCard from '../components/EpreuveCard';
import { epreuvesData } from '../data/epreuves';
import { Epreuve } from '../types/index';

const Home: React.FC = () => {
  const recentEpreuves = (epreuvesData as Epreuve[]).slice(0, 3);
  const GOOGLE_FORM_URL = "https://forms.gle/votre-lien-google-form";

  const features = [
    {
      title: "Bibliothèque complète",
      desc: "Retrouvez des centaines d'épreuves couvrant l'ensemble du cursus universitaire.",
      icon: "📚"
    },
    {
      title: "Mise à jour régulière",
      desc: "De nouvelles annales sont ajoutées chaque semaine par nos contributeurs.",
      icon: "⚡"
    },
    {
      title: "Accès gratuit",
      desc: "Toutes nos ressources sont accessibles gratuitement pour tous les étudiants.",
      icon: "💎"
    },
    {
      title: "Multi-filières",
      desc: "Informatique, Gestion, Mathématiques et bien d'autres domaines.",
      icon: "🎓"
    }
  ];

  return (
    <div className="animate-fade-in">
      <HeroSection />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Derniers ajouts</h2>
            <p className="text-slate-500">Préparez vos examens avec les épreuves les plus récentes.</p>
          </div>
          <a href="/#/epreuves" className="hidden sm:flex items-center text-blue-700 font-bold hover:underline">
            Voir tout
            <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentEpreuves.map(epreuve => (
            <EpreuveCard key={epreuve.id} epreuve={epreuve} />
          ))}
        </div>
      </section>

      {/* New Contribution CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-[2.5rem] p-8 md:p-16 relative overflow-hidden shadow-2xl shadow-emerald-500/20">
          <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
            <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5 11h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
            </svg>
          </div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-6">
              Aidez d'autres étudiants à réussir ! 🎓
            </h2>
            <p className="text-emerald-50 text-lg mb-10 leading-relaxed">
              Vous avez des épreuves de vos années précédentes ? Partagez-les avec la communauté UniEpreuves. Votre contribution fait grandir notre bibliothèque.
            </p>
            <a 
              href={GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-emerald-600 rounded-2xl font-bold text-lg hover:bg-emerald-50 transition-all shadow-xl hover:scale-105 active:scale-95"
            >
              Soumettre une épreuve
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <section className="bg-slate-900 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Pourquoi choisir UniEpreuves ?</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Nous simplifions vos révisions en centralisant les meilleures ressources pédagogiques.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all duration-300 group">
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform inline-block">{f.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
                <p className="text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-blue-900 rounded-lg flex items-center justify-center text-white font-bold text-lg">U</div>
            <span className="text-xl font-bold text-slate-900">UniEpreuves</span>
          </div>
          <p className="text-slate-500 text-sm">© 2024 UniEpreuves. Conçu pour la réussite des étudiants.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
