import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  Check,
  Send
} from 'lucide-react';
import { Response } from '../types';
import Step1 from './questionnaire/Step1';
import Step2 from './questionnaire/Step2';
import Step3 from './questionnaire/Step3';
import Step4 from './questionnaire/Step4';

interface QuestionnaireProps {
  onSubmit: (data: Omit<Response, 'id' | 'submitted_at'>) => void;
  onNavigate: (page: string) => void;
}

export default function Questionnaire({ onSubmit, onNavigate }: QuestionnaireProps) {
  const [step, setStep] = React.useState(1);
  const [isSubmitted, setIsSubmitted] = React.useState(false);
  const [errors, setErrors] = React.useState<Record<string, string>>({});

  const [formData, setFormData] = React.useState({
    full_name: '',
    gender: '' as 'male' | 'female',
    age: '',
    educational_status: '' as 'new' | 'repeating',
    specialty: 0,
    consent: false,
    answers: {
      q1: '', q2a: '', q2b: '', q2c: '', q3: '', q4: '', q5: '', q6: '', q7: '', q8: '', q9: '', q10: '', q11: '', q12: '', q13: '', q14: '', q15: '', q16: [] as string[], q16other: '', q17: [] as string[], q18: ''
    }
  });

  const validateStep = (s: number) => {
    const newErrors: Record<string, string> = {};
    if (s === 1) {
      if (!formData.full_name) newErrors.full_name = 'Nom requis';
      if (!formData.gender) newErrors.gender = 'Sexe requis';
      if (!formData.age || parseInt(formData.age) < 16) newErrors.age = 'Âge invalide';
      if (!formData.educational_status) newErrors.educational_status = 'Statut requis';
      if (!formData.specialty) newErrors.specialty = 'Spécialité requise';
      if (!formData.consent) newErrors.consent = 'Consentement requis';
    } else if (s === 2) {
      if (!formData.answers.q1) newErrors.q1 = 'Champ requis';
      if (!formData.answers.q2a) newErrors.q2a = 'Champ requis';
      if (!formData.answers.q2b) newErrors.q2b = 'Champ requis';
      if (!formData.answers.q2c) newErrors.q2c = 'Champ requis';
    } else if (s === 3) {
      const mcqs = ['q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10', 'q11', 'q13', 'q14'];
      mcqs.forEach(q => { if (!(formData.answers as any)[q]) newErrors[q] = 'Réponse requise'; });
      if (!formData.answers.q12) newErrors.q12 = 'Champ requis';
      if (!formData.answers.q15) newErrors.q15 = 'Champ requis';
    } else if (s === 4) {
      if (formData.answers.q16.length === 0) newErrors.q16 = 'Sélectionnez au moins un choix';
      if (formData.answers.q17.length === 0) newErrors.q17 = 'Sélectionnez au moins un choix';
      if (!formData.answers.q18) newErrors.q18 = 'Champ requis';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => { if (validateStep(step)) { setStep(step + 1); window.scrollTo({ top: 0, behavior: 'smooth' }); } };
  const handlePrev = () => { setStep(step - 1); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  const handleSubmit = () => {
    if (validateStep(4)) {
      onSubmit({ ...formData, age: parseInt(formData.age), specialty: formData.specialty, gender: formData.gender as 'male' | 'female', educational_status: formData.educational_status as 'new' | 'repeating' });
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (isSubmitted) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-white p-12 rounded-3xl shadow-2xl shadow-blue-500/10 border border-slate-100">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8"><CheckCircle2 size={48} /></div>
          <h2 className="text-3xl font-black text-slate-900 mb-4">Merci pour votre participation !</h2>
          <p className="text-slate-500 mb-10 text-lg">Vos réponses ont été enregistrées avec succès. <br /> Ce questionnaire est destiné uniquement à des fins académiques.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => onNavigate('results')} className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">Voir les Résultats</button>
            <button onClick={() => onNavigate('home')} className="px-8 py-4 bg-slate-100 text-slate-700 rounded-2xl font-bold hover:bg-slate-200 transition-all">Retour à l'accueil</button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-black text-slate-900 mb-2">Questionnaire de Chimie</h1>
        <p className="text-slate-500 italic">Toutes vos réponses seront traitées de façon confidentielle.</p>
      </div>

      <div className="mb-12">
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden mb-6"><motion.div animate={{ width: `${(step / 4) * 100}%` }} className="h-full bg-blue-600" /></div>
        <div className="flex justify-between">
          {['Profil', 'Ouvertes', 'QCM', 'Difficultés'].map((label, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${step > i + 1 ? 'bg-emerald-500 text-white' : step === i + 1 ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'}`}>{step > i + 1 ? <Check size={16} /> : i + 1}</div>
              <span className={`text-[10px] font-bold uppercase tracking-widest ${step === i + 1 ? 'text-blue-600' : 'text-slate-400'}`}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
          {step === 1 && <Step1 formData={formData} setFormData={setFormData} errors={errors} />}
          {step === 2 && <Step2 formData={formData} setFormData={setFormData} errors={errors} />}
          {step === 3 && <Step3 formData={formData} setFormData={setFormData} errors={errors} />}
          {step === 4 && <Step4 formData={formData} setFormData={setFormData} errors={errors} />}

          <div className="mt-12 pt-8 border-t border-slate-100 flex justify-between items-center">
            {step > 1 ? (<button onClick={handlePrev} className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-slate-600 hover:bg-slate-50 transition-colors"><ChevronLeft size={20} />Précédent</button>) : <div />}
            {step < 4 ? (<button onClick={handleNext} className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">Suivant<ChevronRight size={20} /></button>) : (<button onClick={handleSubmit} className="flex items-center gap-2 px-8 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200">Soumettre<Send size={20} /></button>)}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
