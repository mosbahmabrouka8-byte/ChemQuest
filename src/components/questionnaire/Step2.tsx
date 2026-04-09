import React from 'react';

interface Step2Props {
  formData: any;
  setFormData: (data: any) => void;
  errors: any;
}

export default function Step2({ formData, setFormData, errors }: Step2Props) {
  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-black text-slate-900">✍️ Questions Ouvertes</h2>
      
      <div className="space-y-8">
        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
          <label className="block text-base font-bold text-slate-800 mb-4">
            Que désigne pour vous la chimie ? (3 à 4 mots) *
          </label>
          <textarea
            value={formData.answers.q1}
            onChange={(e) => setFormData({ ...formData, answers: { ...formData.answers, q1: e.target.value } })}
            className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none min-h-[80px]"
            placeholder="Votre réponse..."
          />
          {errors.q1 && <p className="mt-1 text-xs font-bold text-red-500">{errors.q1}</p>}
        </div>

        <div className="p-6 rounded-3xl bg-slate-50 border border-slate-100">
          <label className="block text-base font-bold text-slate-800 mb-6">Que signifie pour vous : *</label>
          <div className="space-y-6">
            {[
              { id: 'q2a', label: '¬ Une réaction chimique :' },
              { id: 'q2b', label: '¬ Une transformation chimique :' },
              { id: 'q2c', label: '¬ Une équation chimique :' }
            ].map((q) => (
              <div key={q.id}>
                <label className="block text-sm font-bold text-slate-600 mb-2">{q.label}</label>
                <textarea
                  value={(formData.answers as any)[q.id]}
                  onChange={(e) => setFormData({ ...formData, answers: { ...formData.answers, [q.id]: e.target.value } })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none min-h-[80px]"
                  placeholder="Définition..."
                />
                {(errors as any)[q.id] && <p className="mt-1 text-xs font-bold text-red-500">{(errors as any)[q.id]}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
