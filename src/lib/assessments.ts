import type { Tables } from '@/types/database';

type Assessment = Tables<'assessments'>;

// Type guard: after .filter(hasDueDate), TypeScript knows due_date is a string, not null
export function hasDueDate(
  a: Assessment,
): a is Assessment & { due_date: string } {
  return a.due_date !== null;
}
