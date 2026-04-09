export interface Specialty {
  id: number;
  name: string;
  nameEn: string;
  icon: string;
  color: string;
  bg: string;
  badgeClass: string;
}

export interface MCQQuestion {
  text: string;
  options: Record<string, string>;
}

export interface Response {
  id: number;
  full_name: string;
  gender: 'male' | 'female';
  age: number;
  educational_status: 'new' | 'repeating';
  specialty: number;
  submitted_at: string;
  answers: {
    q1: string;
    q2a: string;
    q2b: string;
    q2c: string;
    q3: string;
    q4: string;
    q5: string;
    q6: string;
    q7: string;
    q8: string;
    q9: string;
    q10: string;
    q11: string;
    q12: string;
    q13: string;
    q14: string;
    q15: string;
    q16: string[];
    q16other: string;
    q17: string[];
    q18: string;
  };
}
