import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { queryClient } from '@/queryClient';
import { supabase } from '@/supabaseClient';
import type { Tables } from '@/types/database';
import { useMutation } from '@tanstack/react-query';
import { format, parseISO } from 'date-fns';

type Props = {
  assessment: Tables<'assessments'>;
  courseCode?: string | null;
};

export default function AssessmentItem({ assessment, courseCode }: Props) {
  async function refreshTerms() {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: ['term'] }),
      queryClient.invalidateQueries({ queryKey: ['terms'] }),
    ]);
  }

  const updateScore = useMutation({
    mutationFn: async (score: number | null) => {
      const { error } = await supabase
        .from('assessments')
        // Entering a score marks it done; clearing it leaves completed as it was
        .update(score === null ? { score } : { score, completed: true })
        .eq('id', assessment.id);
      if (error) throw error;
    },
    onSuccess: refreshTerms,
  });

  const toggleCompleted = useMutation({
    mutationFn: async (completed: boolean) => {
      const { error } = await supabase
        .from('assessments')
        .update({ completed })
        .eq('id', assessment.id);
      if (error) throw error;
    },
    onSuccess: refreshTerms,
  });

  function saveScore(value: string) {
    const score = value === '' ? null : Number(value);
    if (score !== null && score < 0) return;
    if (score === assessment.score) return;
    updateScore.mutate(score);
  }

  return (
    <li className="item-row">
      <Checkbox
        checked={assessment.completed}
        onCheckedChange={(checked) => toggleCompleted.mutate(checked === true)}
      />
      <div className="item-main">
        <span className="item-title">{assessment.title}</span>
        <div className="item-details">
          {courseCode && <span className="item-badge">{courseCode}</span>}
          {assessment.due_date && (
            <span>
              {format(parseISO(assessment.due_date), 'EEE MMM d, h:mm a')}
            </span>
          )}
          <span>Weight {assessment.weight}%</span>
        </div>
      </div>
      <div className="score-field">
        <Input
          type="number"
          className="score-input"
          placeholder="–"
          aria-label="Score"
          defaultValue={assessment.score ?? ''}
          onBlur={(e) => saveScore(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
        />
        <span>%</span>
      </div>
    </li>
  );
}
