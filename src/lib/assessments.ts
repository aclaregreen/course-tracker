import type { Tables } from '@/types/database';

type Assessment = Tables<'assessments'>;

// Type guard: after .filter(hasDueDate), TypeScript knows due_date is a string, not null
export function hasDueDate(
  a: Assessment,
): a is Assessment & { due_date: string } {
  return a.due_date !== null;
}

export function hasScore(a: Assessment): a is Assessment & { score: number } {
  return a.score !== null;
}

export function calculateGrade(assessments: Assessment[]): number | null {
  const graded = assessments.filter(hasScore);
  const totalWeight = graded.reduce((sum, a) => sum + a.weight, 0);
  const totalAchieved = graded.reduce(
    (sum, a) => sum + (a.score / 100) * a.weight,
    0,
  );
  if (totalWeight === 0) return null;
  return (totalAchieved / totalWeight) * 100;
}

export function formatGrade(grade: number | null) {
  return grade === null ? '—' : `${grade.toFixed(1)}%`;
}
