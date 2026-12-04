import AssessmentItem from '@/components/courses/AssessmentItem';
import { hasDueDate } from '@/lib/assessments';
import type { Tables } from '@/types/database';
import { parseISO } from 'date-fns';

type Props = {
  assessments: Tables<'assessments'>[];
};

export default function CourseAssessments({ assessments }: Props) {
  const dated = assessments.filter(hasDueDate).toSorted((a, b) => {
    return parseISO(a.due_date).getTime() - parseISO(b.due_date).getTime();
  });
  const undated = assessments.filter((a) => !hasDueDate(a));

  if (assessments.length === 0) return <p>No assessments yet</p>;

  return (
    <div className="list-sections">
      {dated.length > 0 && (
        <ul className="item-list">
          {dated.map((a) => (
            <AssessmentItem key={a.id} assessment={a} />
          ))}
        </ul>
      )}

      {undated.length > 0 && (
        <section>
          <h3 className="section-title">Date to be announced</h3>
          <ul className="item-list">
            {undated.map((a) => (
              <AssessmentItem key={a.id} assessment={a} />
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
