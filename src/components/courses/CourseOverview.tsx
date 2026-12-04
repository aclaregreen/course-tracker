import { calculateGrade, formatGrade } from '@/lib/assessments';
import type { Tables } from '@/types/database';

type Props = {
  assessments: Tables<'assessments'>[];
};

export default function CourseOverview({ assessments }: Props) {
  return <div>{formatGrade(calculateGrade(assessments))}</div>;
}
