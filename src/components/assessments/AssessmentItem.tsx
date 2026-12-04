import type { Tables } from '@/types/database';
import { format, parseISO } from 'date-fns';

type Props = {
  assessment: Tables<'assessments'>;
  courseCode?: string | null;
};

export default function AssessmentItem({ assessment, courseCode }: Props) {
  return (
    <li className="item-row">
      <div className="item-main">
        <span className="item-title">{assessment.title}</span>
        {courseCode && <span className="item-badge">{courseCode}</span>}
      </div>
      {assessment.due_date && (
        <span className="item-meta">
          {format(parseISO(assessment.due_date), 'EEE MMM d, h:mm a')}
        </span>
      )}
      <span className="item-meta">{assessment.weight}%</span>
    </li>
  );
}
