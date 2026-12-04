import type { Tables } from '@/types/database';
import { format, parseISO } from 'date-fns';

type Props = {
  assessment: Tables<'assessments'>;
};

export default function AssessmentItem({ assessment }: Props) {
  return (
    <li className="item-row">
      <span className="item-title">{assessment.title}</span>
      {assessment.due_date && (
        <span className="item-meta">
          {format(parseISO(assessment.due_date), 'EEE MMM d, h:mm a')}
        </span>
      )}
      <span className="item-meta">{assessment.weight}%</span>
    </li>
  );
}
