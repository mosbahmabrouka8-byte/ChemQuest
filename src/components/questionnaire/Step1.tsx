import React from 'react';
import { User, Check } from 'lucide-react';
import { SPECIALTIES } from '../../constants';

interface Step1Props {
  formData: any;
  setFormData: (data: any) => void;
  errors: any;
}

export default function Step1({ formData, setFormData, errors }: Step1Props) {
  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
        <User className="text-blue-600" /> Profil de l'Étudiant
      </h2>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Nom & Prénom *</label>
          <input
            type="text"
            value={formData.full_name}
            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
            className={`w-full px-4 py-3 rounded-xl border-2 transition-all focus:outline-none focus:ring-4 focus:ring-blue-500/10 ${
              errors.full_name ? 'border-red-200 bg-red-50' : 'border-slate-100 focus:border-blue-500'
            }`}
            placeholder="Entrez votre nom complet"
          />
          {errors.full_name && <p className="mt-1 text-xs font-bold text-red-500">{errors.full_name}</p>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Sexe *</label>
            <div className="grid grid-cols-2 gap-3">
              {['male', 'female'].map((g) => (
                <button
                  key={g}
                  onClick={() => setFormData({ ...formData, gender: g as any })}
                  className={`px-4 py-3 rounded-xl border-2 font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                    formData.gender === g 
                      ? 'border-blue-600 bg-blue-50 text-blue-600' 
                      : 'border-slate-100 hover:border-slate-200 text-slate-600'
                  }`}
                >
                  {g === 'male' ? '👨 Homme' : '👩 Femme'}
                </button>
              ))}
            </div>
            {errors.gender && <p className="mt-1 text-xs font-bold text-red-500">{errors.gender}</p>}
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Âge *</label>
            <input
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border-2 transition-all focus:outline-none focus:ring-4 focus:ring-blue-500/10 ${
                errors.age ? 'border-red-200 bg-red-50' : 'border-slate-100 focus:border-blue-500'
              }`}
              placeholder="Âge"
            />
            {errors.age && <p className="mt-1 text-xs font-bold text-red-500">{errors.age}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Statut Éducatif *</label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              { id: 'new', label: '🆕 Nouveau(elle)' },
              { id: 'repeating', label: '🔄 Redoublant(e)' }
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => setFormData({ ...formData, educational_status: s.id as any })}
                className={`px-4 py-3 rounded-xl border-2 font-bold text-sm transition-all ${
                  formData.educational_status === s.id 
                    ? 'border-blue-600 bg-blue-50 text-blue-600' 
                    : 'border-slate-100 hover:border-slate-200 text-slate-600'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          {errors.educational_status && <p className="mt-1 text-xs font-bold text-red-500">{errors.educational_status}</p>}
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-4">Spécialité *</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.values(SPECIALTIES).map((spec) => {
              const isSelected = formData.specialty === spec.id;
              return (
                <button
                  key={spec.id}
                  onClick={() => setFormData({ ...formData, specialty: spec.id })}
                  className={`p-4 rounded-2xl border-2 text-left transition-all relative group ${
                    isSelected 
                      ? 'border-blue-600 bg-blue-50' 
                      : 'border-slate-100 hover:border-slate-200 bg-slate-50/50'
                  }`}
                >
                  <div className={`text-sm font-bold leading-tight mb-1 ${isSelected ? 'text-blue-700' : 'text-slate-700'}`}>
                    {spec.name}
                  </div>
                  <div className="text-[10px] font-medium text-slate-400 uppercase tracking-wider">
                    {spec.nameEn}
                  </div>
                  {isSelected && (
                    <div className="absolute top-3 right-3 w-5 h-5 bg-blue-600 text-white rounded-full flex items-center justify-center">
                      <Check size={12} strokeWidth={4} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
          {errors.specialty && <p className="mt-1 text-xs font-bold text-red-500">{errors.specialty}</p>}
        </div>

        <div className="pt-4">
          <label className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-100 cursor-pointer group">
            <input
              type="checkbox"
              checked={formData.consent}
              onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
              className="mt-1 w-5 h-5 rounded border-amber-300 text-amber-600 focus:ring-amber-500"
            />
            <span className="text-sm text-amber-800 font-medium leading-relaxed">
              J'accepte que mes réponses soient partagées dans le cadre de cette recherche académique.
            </span>
          </label>
          {errors.consent && <p className="mt-1 text-xs font-bold text-red-500">{errors.consent}</p>}
        </div>
      </div>
    </div>
  );
}
