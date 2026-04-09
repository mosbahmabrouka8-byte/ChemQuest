import React from 'react';
import { MCQ_QUESTIONS } from '../../constants';

interface Step3Props {
  formData: any;
  setFormData: (data: any) => void;
  errors: any;
}

export default function Step3({ formData, setFormData, errors }: Step3Props) {
  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-black text-slate-900">✅ Questions à Choix Multiples</h2>
      
      <div className="space-y-6">
        {Object.entries(MCQ_QUESTIONS).map(([id, q]) => (
          <div key={id} className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                {id.toUpperCase()}
              </div>
              <label className="text-base font-bold text-slate-800 leading-tight">{q.text}</label>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Object.entries(q.options).map(([opt, text]) => (
                <button
                  key={opt}
                  onClick={() => setFormData({ ...formData, answers: { ...formData.answers, [id]: opt } })}
                  className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all ${
                    (formData.answers as any)[id] === opt
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-white bg-white hover:border-slate-200 text-slate-600'
                  }`}
                >
                  <span className={`w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-black border-2 ${
                    (formData.answers as any)[id] === opt ? 'bg-blue-600 text-white border-blue-600' : 'bg-slate-50 text-slate-400 border-slate-100'
                  }`}>
                    {opt}
                  </span>
                  <span className="text-sm font-bold">{text}</span>
                </button>
              ))}
            </div>
            {(errors as any)[id] && <p className="mt-2 text-xs font-bold text-red-500">{(errors as any)[id]}</p>}
          </div>
        ))}

        <div className="p-6 rounded-3xl bg-amber-50 border border-amber-100">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-8 h-8 rounded-lg bg-amber-500 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
              Q12
            </div>
            <label className="text-base font-bold text-amber-900 leading-tight">
              Pourquoi l'eau pure à 25°C a un pH de 7, et est-ce toujours vrai si la température change ? Justifier brièvement. *
            </label>
          </div>
          <textarea
            value={formData.answers.q12}
            onChange={(e) => setFormData({ ...formData, answers: { ...formData.answers, q12: e.target.value } })}
            className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all outline-none min-h-[100px] bg-white"
            placeholder="Votre justification..."
          />
          {errors.q12 && <p className="mt-1 text-xs font-bold text-red-500">{errors.q12}</p>}
        </div>

        <div className="p-6 rounded-3xl bg-amber-50 border border-amber-100">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-8 h-8 rounded-lg bg-amber-500 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
              Q15
            </div>
            <label className="text-base font-bold text-amber-900 leading-tight">
              En thermodynamique et en cinétique, une réaction peut être spontanée mais très lente, expliquez pourquoi ? *
            </label>
          </div>
          <textarea
            value={formData.answers.q15}
            onChange={(e) => setFormData({ ...formData, answers: { ...formData.answers, q15: e.target.value } })}
            className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all outline-none min-h-[100px] bg-white"
            placeholder="Votre explication..."
          />
          {errors.q15 && <p className="mt-1 text-xs font-bold text-red-500">{errors.q15}</p>}
        </div>
      </div>
    </div>
  );
}
