import { Specialty, MCQQuestion } from './types';

export const SPECIALTIES: Record<number, Specialty> = {
  1: { id: 1, name: 'Chimie de Recherche', nameEn: 'Research Chemistry', icon: '🔬', color: '#2563EB', bg: '#EFF6FF', badgeClass: 'badge-research' },
  2: { id: 2, name: 'Chimie des Matériaux', nameEn: 'Materials Chemistry', icon: '🧱', color: '#D97706', bg: '#FFFBEB', badgeClass: 'badge-materials' },
  3: { id: 3, name: 'Chimie Médicinale et des Substances Naturelles', nameEn: 'Medicinal & Natural Substances', icon: '💊', color: '#059669', bg: '#ECFDF5', badgeClass: 'badge-medicinal' },
  4: { id: 4, name: "Chimie de l'Eau et de l'Environnement", nameEn: 'Water & Environmental Chemistry', icon: '💧', color: '#0891B2', bg: '#ECFEFF', badgeClass: 'badge-water' }
};

export const CORRECT_ANSWERS: Record<string, string> = {
  q3: 'B', q4: 'C', q5: 'B', q6: 'B', q7: 'C',
  q8: 'B', q9: 'C', q10: 'B', q11: 'B', q13: 'B', q14: 'B'
};

export const MCQ_QUESTIONS: Record<string, MCQQuestion> = {
  q3: {
    text: 'Si on dilue une solution acide, son pH :',
    options: { A: 'Diminue', B: 'Augmente', C: 'Ne change pas', D: 'Devient nul' }
  },
  q4: {
    text: 'La concentration molaire dépend :',
    options: { A: 'De la masse uniquement', B: 'Du volume uniquement', C: 'De la quantité de matière et du volume', D: 'De la température uniquement' }
  },
  q5: {
    text: 'En thermodynamique, une réaction exothermique :',
    options: { A: 'Absorbe de la chaleur', B: 'Libère de la chaleur', C: "N'échange pas d'énergie", D: 'Est toujours lente' }
  },
  q6: {
    text: "L'entropie mesure :",
    options: { A: "L'énergie totale", B: "Le désordre d'un système", C: 'La température', D: 'La pression' }
  },
  q7: {
    text: 'Dans le cadre de la chimie organique, les alcanes sont :',
    options: { A: 'Insaturés', B: 'Aromatiques', C: 'Saturés', D: 'Polaires' }
  },
  q8: {
    text: "Une liaison double est plus libre en rotation qu'une liaison simple :",
    options: { A: 'Vrai', B: 'Faux' }
  },
  q9: {
    text: "C'est quoi un polymère ?",
    options: { A: 'Une petite molécule simple formée de 2 à 3 atomes', B: 'Un composé inorganique toujours solide à température ambiante', C: 'Une macromolécule formée par la répétition d\'unités de base appelées monomères', D: 'Un mélange homogène de plusieurs solvants' }
  },
  q10: {
    text: 'Tous les polymères sont biodégradables :',
    options: { A: 'Vrai', B: 'Faux' }
  },
  q11: {
    text: 'Les polymères sont forcément synthétiques :',
    options: { A: 'Vrai', B: 'Faux' }
  },
  q13: {
    text: 'Lorsqu\'on augmente la température, la solubilité des gaz dans l\'eau :',
    options: { A: 'Augmente', B: 'Diminue', C: 'Ne change pas', D: 'Devient infinie' }
  },
  q14: {
    text: 'Une réaction spontanée est toujours rapide :',
    options: { A: 'Vrai', B: 'Faux' }
  }
};

export const OPEN_QUESTIONS: Record<string, string> = {
  q1: 'Que désigne pour vous la chimie ? (3 à 4 mots)',
  q2a: 'Que signifie pour vous une réaction chimique ?',
  q2b: 'Que signifie pour vous une transformation chimique ?',
  q2c: 'Que signifie pour vous une équation chimique ?',
  q12: "Pourquoi l'eau pure à 25°C a un pH de 7, et est-ce toujours vrai si la température change ?",
  q15: 'En thermodynamique et en cinétique, une réaction peut être spontanée mais très lente, expliquez pourquoi ?',
  q18: 'Proposer d\'autres alternatives, méthodes ou outils pour améliorer l\'apprentissage de ces matières par les étudiants :'
};

export const Q16_OPTIONS = ['Thermodynamique', 'Polymère', 'Chimie organique', 'RMN'];
export const Q17_OPTIONS = [
  'Langage de la matière',
  'La difficulté des concepts',
  'Les symbols utilisés',
  "Les méthodes pédagogiques d'enseignement",
  "Le manque d'expérimentation",
  'Le manque de matériel explicatif',
  'Surcharge du programme',
  'Décalage entre les cours et les TP',
  "Manque de l'évaluation"
];
