import { Response } from './types';
import { CORRECT_ANSWERS } from './constants';

export const calculateScore = (student: Response | Omit<Response, 'id' | 'submitted_at'>) => {
  let correct = 0;
  const total = Object.keys(CORRECT_ANSWERS).length;
  for (const [q, ans] of Object.entries(CORRECT_ANSWERS)) {
    if (student.answers && (student.answers as any)[q] === ans) correct++;
  }
  return { correct, total, percentage: Math.round((correct / total) * 100) };
};

export const getStats = (data: Response[]) => {
  const total = data.length;
  if (total === 0) return null;

  const males = data.filter(s => s.gender === 'male').length;
  const females = data.filter(s => s.gender === 'female').length;
  const newStudents = data.filter(s => s.educational_status === 'new').length;
  const repeating = data.filter(s => s.educational_status === 'repeating').length;

  let totalScore = 0;
  data.forEach(s => {
    totalScore += calculateScore(s).percentage;
  });
  const avgScore = Math.round(totalScore / total);

  return {
    total, males, females, newStudents, repeating, avgScore
  };
};
