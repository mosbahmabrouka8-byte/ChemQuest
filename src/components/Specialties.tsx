import React from 'react';
import { motion } from 'motion/react';
import { Microscope, Layers, Pill, Droplets, Users } from 'lucide-react';
import { SPECIALTIES } from '../constants';
import { Response } from '../types';

interface SpecialtiesProps {
  responses: Response[];
}

export default function Specialties({ responses }: SpecialtiesProps) {
  const icons = [Microscope, Layers, Pill, Droplets];

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-black text-slate-900 mb-4">Nos Spécialités</h1>
        <p className="text-slate-500 max-w-2xl mx-auto">
          Découvrez les quatre domaines d'expertise couverts par notre étude académique.
        </p>
      </div>

      <div className="space-y-8">
        {Object.values(SPECIALTIES).map((spec, i) => {
          const Icon = icons[i];
          const count = responses.filter(r => r.specialty === spec.id).length;
          
          return (
            <motion.div
              key={spec.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col md:flex-row"
            >
              <div 
                className="md:w-64 flex flex-col items-center justify-center p-12 text-center"
                style={{ backgroundColor: spec.bg }}
              >
                <div 
                  className="w-20 h-20 rounded-2xl flex items-center justify-center mb-4 shadow-lg"
                  style={{ backgroundColor: 'white', color: spec.color }}
                >
                  <Icon size={40} />
                </div>
                <div className="text-xs font-black uppercase tracking-widest opacity-50" style={{ color: spec.color }}>
                  {spec.nameEn}
                </div>
              </div>
              
              <div className="flex-grow p-8 md:p-12">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <h2 className="text-2xl font-black text-slate-900">{spec.name}</h2>
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl text-sm font-bold text-slate-600">
                    <Users size={18} className="text-blue-600" />
                    {count} étudiant{count !== 1 ? 's' : ''}
                  </div>
                </div>
                
                <p className="text-slate-500 leading-relaxed mb-6">
                  {spec.id === 1 && "La chimie de recherche se concentre sur l'exploration fondamentale des phénomènes chimiques, le développement de nouvelles théories et la découverte de nouvelles réactions et composés."}
                  {spec.id === 2 && "La chimie des matériaux étudie la synthèse, la caractérisation et les propriétés des matériaux, incluant les polymères, les céramiques, les métaux et les nanomatériaux."}
                  {spec.id === 3 && "Cette spécialité combine la chimie pharmaceutique et l'étude des produits naturels pour développer de nouveaux médicaments et comprendre les composés bioactifs."}
                  {spec.id === 4 && "La chimie de l'eau et de l'environnement se consacre à l'analyse et au traitement des eaux, à la surveillance de la pollution et à la protection de l'environnement."}
                </p>

                <div className="flex flex-wrap gap-2">
                  {['Fondamental', 'Avancé', 'Recherche', 'Innovation'].map(tag => (
                    <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-500 rounded-lg text-[10px] font-bold uppercase tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
