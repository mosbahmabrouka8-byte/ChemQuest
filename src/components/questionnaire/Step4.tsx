import React from 'react';
import { Check } from 'lucide-react';
import { Q16_OPTIONS, Q17_OPTIONS } from '../../constants';

interface Step4Props {
  formData: any;
  setFormData: (data: any) => void;
  errors: any;
}

export default function Step4({ formData, setFormData, errors }: Step4Props) {
  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-black text-slate-900">📚 Difficultés et Suggestions</h2>
      
      <div className="space-y-8">
        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
          <label className="block text-base font-bold text-slate-800 mb-4">
            Vous trouvez des difficultés au cours de l'enseignement-apprentissage des matières suivantes : *
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            {Q16_OPTIONS.map((opt) => (
              <button
                key={opt}
                onClick={() => {
                  const current = formData.answers.q16;
                  const next = current.includes(opt) 
                    ? current.filter((i: string) => i !== opt)
                    : [...current, opt];
                  setFormData({ ...formData, answers: { ...formData.answers, q16: next } });
                }}
                className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all ${
                  formData.answers.q16.includes(opt)
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-white bg-white hover:border-slate-200 text-slate-600'
                }`}
              >
                <div className={`w-6 h-6 rounded-md flex items-center justify-center border-2 transition-colors ${
                  formData.answers.q16.includes(opt) ? 'bg-blue-600 border-blue-600 text-white' : 'bg-slate-50 border-slate-100 text-transparent'
                }`}>
                  <Check size={14} strokeWidth={4} />
                </div>
                <span className="text-sm font-bold">{opt}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <label className="text-sm font-bold text-slate-500">Autre :</label>
            <input
              type="text"
              value={formData.answers.q16other}
              onChange={(e) => setFormData({ ...formData, answers: { ...formData.answers, q16other: e.target.value } })}
              className="flex-grow px-4 py-2 rounded-xl border-2 border-slate-200 focus:border-blue-500 outline-none text-sm"
              placeholder="Précisez..."
            />
          </div>
          {errors.q16 && <p className="mt-2 text-xs font-bold text-red-500">{errors.q16}</p>}
        </div>

        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
          <label className="block text-base font-bold text-slate-800 mb-4">
            À votre avis, ces difficultés sont dues essentiellement à : *
          </label>
          <div className="grid grid-cols-1 gap-3">
            {Q17_OPTIONS.map((opt) => (
              <button
                key={opt}
                onClick={() => {
                  const current = formData.answers.q17;
                  const next = current.includes(opt) 
                    ? current.filter((i: string) => i !== opt)
                    : [...current, opt];
                  setFormData({ ...formData, answers: { ...formData.answers, q17: next } });
                }}
                className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all ${
                  formData.answers.q17.includes(opt)
                    ? 'border-blue-600 bg-blue-50 text-blue-700'
                    : 'border-white bg-white hover:border-slate-200 text-slate-600'
                }`}
              >
                <div className={`w-6 h-6 rounded-md flex items-center justify-center border-2 transition-colors ${
                  formData.answers.q17.includes(opt) ? 'bg-blue-600 border-blue-600 text-white' : 'bg-slate-50 border-slate-100 text-transparent'
                }`}>
                  <Check size={14} strokeWidth={4} />
                </div>
                <span className="text-sm font-bold">{opt}</span>
              </button>
            ))}
          </div>
          {errors.q17 && <p className="mt-2 text-xs font-bold text-red-500">{errors.q17}</p>}
        </div>

        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
          <label className="block text-base font-bold text-slate-800 mb-4">
            Proposer d'autres alternatives, méthodes ou outils pour améliorer l'apprentissage : *
          </label>
          <textarea
            value={formData.answers.q18}
            onChange={(e) => setFormData({ ...formData, answers: { ...formData.answers, q18: e.target.value } })}
            className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none min-h-[120px]"
            placeholder="Vos propositions..."
          />
          {errors.q18 && <p className="mt-1 text-xs font-bold text-red-500">{errors.q18}</p>}
        </div>
      </div>
    </div>
  );
}
