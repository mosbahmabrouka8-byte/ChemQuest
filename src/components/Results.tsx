import React from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  Legend
} from 'recharts';
import { 
  Users, 
  UserCheck, 
  UserMinus, 
  GraduationCap, 
  RotateCcw, 
  Target,
  Search,
  Filter,
  Download,
  Eye,
  CheckCircle2,
  Check,
  X,
  BarChart3
} from 'lucide-react';
import { Response } from '../types';
import { SPECIALTIES, MCQ_QUESTIONS, CORRECT_ANSWERS } from '../constants';
import { calculateScore, getStats } from '../utils';

interface ResultsProps {
  responses: Response[];
}

export default function Results({ responses }: ResultsProps) {
  const [activeTab, setActiveTab] = React.useState('overview');
  const [selectedStudentId, setSelectedStudentId] = React.useState<number | null>(null);
  const [filter, setFilter] = React.useState({ specialty: 'all', gender: 'all', status: 'all', search: '' });

  const filteredResponses = responses.filter(r => {
    if (filter.specialty !== 'all' && r.specialty !== parseInt(filter.specialty)) return false;
    if (filter.gender !== 'all' && r.gender !== filter.gender) return false;
    if (filter.status !== 'all' && r.educational_status !== filter.status) return false;
    if (filter.search && !r.full_name.toLowerCase().includes(filter.search.toLowerCase())) return false;
    return true;
  });

  const stats = getStats(filteredResponses);

  if (!stats) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-6">
          <Users size={40} />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Aucune donnée disponible</h2>
        <p className="text-slate-500">Soyez le premier à remplir le questionnaire !</p>
      </div>
    );
  }

  const selectedStudent = responses.find(r => r.id === selectedStudentId);

  const specialtyData = Object.values(SPECIALTIES).map(s => ({
    name: s.name.split(' ').slice(0, 2).join(' '),
    count: filteredResponses.filter(r => r.specialty === s.id).length,
    color: s.color
  }));

  const genderData = [
    { name: 'Hommes', value: stats.males, color: '#3B82F6' },
    { name: 'Femmes', value: stats.females, color: '#EC4899' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-slate-900 mb-2">Tableau de Bord des Résultats</h1>
          <p className="text-slate-500">Analyse en temps réel des connaissances des étudiants.</p>
        </div>
        {selectedStudentId && (
          <button 
            onClick={() => setSelectedStudentId(null)}
            className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-all flex items-center gap-2"
          >
            <RotateCcw size={18} />
            Retour à la liste
          </button>
        )}
      </div>

      {!selectedStudentId ? (
        <>
          {/* Tabs */}
          <div className="flex gap-2 mb-8 border-b border-slate-200 overflow-x-auto pb-px">
            {[
              { id: 'overview', label: 'Vue d\'ensemble', icon: BarChart },
              { id: 'students', label: 'Liste des Étudiants', icon: Users },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 text-sm font-bold flex items-center gap-2 transition-all border-b-2 ${
                  activeTab === tab.id 
                    ? 'border-blue-600 text-blue-600' 
                    : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Filters */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 mb-8 flex flex-wrap gap-4 items-end">
            <div className="flex-grow min-w-[200px]">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Rechercher</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  value={filter.search}
                  onChange={(e) => setFilter({ ...filter, search: e.target.value })}
                  className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                  placeholder="Nom de l'étudiant..."
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Spécialité</label>
              <select
                value={filter.specialty}
                onChange={(e) => setFilter({ ...filter, specialty: e.target.value })}
                className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none"
              >
                <option value="all">Toutes</option>
                {Object.values(SPECIALTIES).map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Sexe</label>
              <select
                value={filter.gender}
                onChange={(e) => setFilter({ ...filter, gender: e.target.value })}
                className="px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none"
              >
                <option value="all">Tous</option>
                <option value="male">Homme</option>
                <option value="female">Femme</option>
              </select>
            </div>
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-8">
              {/* Stats Cards */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                  { label: 'Total', value: stats.total, icon: Users, color: 'bg-blue-50 text-blue-600' },
                  { label: 'Hommes', value: stats.males, icon: UserCheck, color: 'bg-sky-50 text-sky-600' },
                  { label: 'Femmes', value: stats.females, icon: UserMinus, color: 'bg-pink-50 text-pink-600' },
                  { label: 'Nouveaux', value: stats.newStudents, icon: GraduationCap, color: 'bg-emerald-50 text-emerald-600' },
                  { label: 'Redoublants', value: stats.repeating, icon: RotateCcw, color: 'bg-amber-50 text-amber-600' },
                  { label: 'Score Moyen', value: `${stats.avgScore}%`, icon: Target, color: 'bg-indigo-50 text-indigo-600' },
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${stat.color}`}>
                      <stat.icon size={20} />
                    </div>
                    <div className="text-2xl font-black text-slate-900">{stat.value}</div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900 mb-6">Distribution par Spécialité</h3>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={specialtyData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#64748b' }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fontWeight: 600, fill: '#64748b' }} />
                        <Tooltip 
                          contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                          cursor={{ fill: '#f8fafc' }}
                        />
                        <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                          {specialtyData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900 mb-6">Répartition par Sexe</h3>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={genderData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {genderData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        />
                        <Legend verticalAlign="bottom" height={36} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'students' && (
            <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100">
                      <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Étudiant</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Sexe</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Âge</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Spécialité</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Score</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {filteredResponses.map((r) => {
                      const score = calculateScore(r);
                      const spec = SPECIALTIES[r.specialty];
                      return (
                        <tr key={r.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4">
                            <div className="font-bold text-slate-900">{r.full_name}</div>
                            <div className="text-xs text-slate-400">{r.educational_status === 'new' ? 'Nouveau' : 'Redoublant'}</div>
                          </td>
                          <td className="px-6 py-4 text-sm font-medium text-slate-600">
                            {r.gender === 'male' ? 'Homme' : 'Femme'}
                          </td>
                          <td className="px-6 py-4 text-sm font-medium text-slate-600">{r.age}</td>
                          <td className="px-6 py-4">
                            <span 
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider"
                              style={{ backgroundColor: spec.bg, color: spec.color }}
                            >
                              {spec.icon} {spec.name.split(' ').slice(0, 2).join(' ')}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl font-black text-sm ${
                              score.percentage >= 70 ? 'bg-emerald-50 text-emerald-600' : 
                              score.percentage >= 40 ? 'bg-amber-50 text-amber-600' : 'bg-red-50 text-red-600'
                            }`}>
                              {score.percentage}%
                            </div>
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button 
                              onClick={() => setSelectedStudentId(r.id)}
                              className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Voir les détails"
                            >
                              <Eye size={20} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          {/* Student Detailed View */}
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-8 border-b border-slate-100">
              <div className="flex items-center gap-6">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center text-3xl ${
                  selectedStudent?.gender === 'male' ? 'bg-blue-50 text-blue-600' : 'bg-pink-50 text-pink-600'
                }`}>
                  {selectedStudent?.gender === 'male' ? '👨' : '👩'}
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900">{selectedStudent?.full_name}</h2>
                  <div className="flex flex-wrap gap-3 mt-2">
                    <span className="px-3 py-1 bg-slate-100 rounded-full text-xs font-bold text-slate-600">
                      {selectedStudent?.age} ans
                    </span>
                    <span className="px-3 py-1 bg-slate-100 rounded-full text-xs font-bold text-slate-600">
                      {selectedStudent?.educational_status === 'new' ? 'Nouveau' : 'Redoublant'}
                    </span>
                    <span 
                      className="px-3 py-1 rounded-full text-xs font-bold"
                      style={{ backgroundColor: SPECIALTIES[selectedStudent!.specialty].bg, color: SPECIALTIES[selectedStudent!.specialty].color }}
                    >
                      {SPECIALTIES[selectedStudent!.specialty].name}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-center md:text-right">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Score Global</div>
                <div className={`text-4xl font-black ${
                  calculateScore(selectedStudent!).percentage >= 70 ? 'text-emerald-600' : 
                  calculateScore(selectedStudent!).percentage >= 40 ? 'text-amber-600' : 'text-red-600'
                }`}>
                  {calculateScore(selectedStudent!).percentage}%
                </div>
                <div className="text-sm font-bold text-slate-500 mt-1">
                  {calculateScore(selectedStudent!).correct} / {calculateScore(selectedStudent!).total} correctes
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Open Questions */}
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <BarChart3 size={20} className="text-blue-600" />
                  Réponses Ouvertes
                </h3>
                <div className="space-y-4">
                  {[
                    { id: 'q1', label: 'Définition de la chimie' },
                    { id: 'q2a', label: 'Réaction chimique' },
                    { id: 'q2b', label: 'Transformation chimique' },
                    { id: 'q2c', label: 'Équation chimique' },
                    { id: 'q12', label: 'pH de l\'eau pure' },
                    { id: 'q15', label: 'Réaction spontanée vs lente' },
                    { id: 'q18', label: 'Suggestions' }
                  ].map((q) => (
                    <div key={q.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">{q.label}</div>
                      <p className="text-sm text-slate-700 leading-relaxed italic">
                        "{(selectedStudent?.answers as any)[q.id] || 'Non répondu'}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* MCQ Questions */}
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <CheckCircle2 size={20} className="text-emerald-600" />
                  Questions QCM
                </h3>
                <div className="space-y-3">
                  {Object.entries(MCQ_QUESTIONS).map(([id, q]) => {
                    const studentAns = (selectedStudent?.answers as any)[id];
                    const isCorrect = studentAns === CORRECT_ANSWERS[id];
                    return (
                      <div key={id} className={`p-4 rounded-2xl border-2 flex items-center justify-between gap-4 ${
                        isCorrect ? 'bg-emerald-50 border-emerald-100' : 'bg-red-50 border-red-100'
                      }`}>
                        <div className="flex-grow">
                          <div className="text-xs font-bold text-slate-400 mb-1">{id.toUpperCase()}</div>
                          <div className="text-sm font-bold text-slate-800">{q.text}</div>
                          <div className={`text-sm mt-1 ${isCorrect ? 'text-emerald-700' : 'text-red-700'}`}>
                            Réponse : <span className="font-black">{studentAns}</span> — {q.options[studentAns]}
                          </div>
                          {!isCorrect && (
                            <div className="text-xs text-slate-500 mt-1">
                              Correcte : <span className="font-bold">{CORRECT_ANSWERS[id]}</span>
                            </div>
                          )}
                        </div>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          isCorrect ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'
                        }`}>
                          {isCorrect ? <Check size={16} /> : <X size={16} />}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Multiple Selects */}
                <div className="pt-4 space-y-4">
                  <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100">
                    <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">Matières difficiles</div>
                    <div className="flex flex-wrap gap-2">
                      {selectedStudent?.answers.q16.map(m => (
                        <span key={m} className="px-2 py-1 bg-white text-indigo-600 rounded-lg text-xs font-bold border border-indigo-100">
                          {m}
                        </span>
                      ))}
                      {selectedStudent?.answers.q16other && (
                        <span className="px-2 py-1 bg-white text-indigo-600 rounded-lg text-xs font-bold border border-indigo-100">
                          Autre: {selectedStudent.answers.q16other}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100">
                    <div className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-2">Causes des difficultés</div>
                    <div className="flex flex-wrap gap-2">
                      {selectedStudent?.answers.q17.map(m => (
                        <span key={m} className="px-2 py-1 bg-white text-indigo-600 rounded-lg text-xs font-bold border border-indigo-100">
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
