import React from 'react';
import { motion } from 'motion/react';
import { ClipboardList, BarChart3, ArrowRight, FlaskConical, Microscope, Pill, Droplets, Layers } from 'lucide-react';
import { SPECIALTIES } from '../constants';

interface HomeProps {
  onNavigate: (page: string) => void;
  totalResponses: number;
  avgScore: number;
}

export default function Home({ onNavigate, totalResponses, avgScore }: HomeProps) {
  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-48 bg-slate-900">
        {/* Background Patterns */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[128px]" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-[128px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Recherche Académique
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-extrabold text-white mb-6 tracking-tight leading-tight"
            >
              Questionnaire pour les <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400">
                Étudiants de Chimie
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-400 mb-10 leading-relaxed"
            >
              Ce questionnaire porte sur les notions fondamentales de la chimie et vise à évaluer 
              vos connaissances dans ce domaine. Votre participation est essentielle à la réussite de ce projet.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button
                onClick={() => onNavigate('questionnaire')}
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-900/20 transition-all hover:scale-105 flex items-center justify-center gap-2"
              >
                <ClipboardList size={24} />
                Commencer le Questionnaire
              </button>
              <button
                onClick={() => onNavigate('results')}
                className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 backdrop-blur-sm border border-white/10"
              >
                <BarChart3 size={24} />
                Voir les Résultats
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative -mt-16 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Réponses', value: totalResponses, icon: ClipboardList, color: 'text-blue-600' },
              { label: 'Spécialités', value: 4, icon: Microscope, color: 'text-emerald-600' },
              { label: 'Questions', value: 18, icon: FlaskConical, color: 'text-purple-600' },
              { label: 'Score Moyen', value: `${avgScore}%`, icon: BarChart3, color: 'text-amber-600' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="bg-white p-6 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 text-center"
              >
                <div className={`w-12 h-12 mx-auto mb-4 rounded-2xl bg-slate-50 flex items-center justify-center ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
                <div className="text-3xl font-black text-slate-900 mb-1">{stat.value}</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialties Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tight">Nos Spécialités</h2>
              <p className="text-slate-500 max-w-xl">
                Le questionnaire couvre quatre domaines majeurs de la chimie moderne, 
                permettant une analyse précise des connaissances par filière.
              </p>
            </div>
            <button 
              onClick={() => onNavigate('specialties')}
              className="group flex items-center gap-2 text-blue-600 font-bold hover:text-blue-700 transition-colors"
            >
              Voir les détails
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.values(SPECIALTIES).map((spec, i) => {
              const icons = [Microscope, Layers, Pill, Droplets];
              const Icon = icons[i];
              return (
                <motion.div
                  key={spec.id}
                  whileHover={{ y: -8 }}
                  className="group p-8 rounded-3xl border-2 border-slate-100 hover:border-blue-100 transition-all duration-300 bg-slate-50/50 hover:bg-white hover:shadow-2xl hover:shadow-blue-500/10"
                >
                  <div 
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110"
                    style={{ backgroundColor: spec.bg, color: spec.color }}
                  >
                    <Icon size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight">{spec.name}</h3>
                  <p className="text-sm text-slate-500 font-medium">{spec.nameEn}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
