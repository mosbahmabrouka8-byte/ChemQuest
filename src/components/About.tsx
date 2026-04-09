import React from 'react';
import { motion } from 'motion/react';
import { Info, Shield, Target, Mail } from 'lucide-react';

export default function About() {
  const cards = [
    {
      title: 'Objectif',
      icon: Target,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      text: "Ce questionnaire a été élaboré dans le cadre d'un projet de recherche. Il porte sur les notions fondamentales de la chimie et vise à évaluer les connaissances des étudiants dans ce domaine."
    },
    {
      title: 'Confidentialité',
      icon: Shield,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      text: "Toutes les réponses sont traitées de façon confidentielle et utilisées uniquement à des fins académiques. Les résultats sont partagés de manière agrégée pour la recherche."
    },
    {
      title: 'Résultats',
      icon: Info,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
      text: "Les résultats de ce questionnaire sont publics et accessibles à tous les participants et chercheurs. Ils incluent les statistiques globales ainsi que les réponses individuelles."
    },
    {
      title: 'Contact',
      icon: Mail,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      text: "Pour toute question concernant ce questionnaire, veuillez contacter le responsable du projet de recherche via les canaux académiques officiels."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-black text-slate-900 mb-4">À propos de ChemQuest</h1>
        <p className="text-slate-500">Comprendre notre mission et notre engagement envers la recherche académique.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${card.bg} ${card.color}`}>
              <card.icon size={24} />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-4">{card.title}</h2>
            <p className="text-slate-500 leading-relaxed text-sm">
              {card.text}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="mt-12 p-8 rounded-3xl bg-slate-900 text-white text-center">
        <h3 className="text-xl font-bold mb-4">Prêt à contribuer ?</h3>
        <p className="text-slate-400 mb-8 max-w-lg mx-auto">
          Votre expertise est précieuse. Prenez quelques minutes pour remplir le questionnaire.
        </p>
        <button className="px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-bold transition-all">
          Commencer maintenant
        </button>
      </div>
    </div>
  );
}
