import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { queryClient } from '@/queryClient';
import { useUserId } from '@/useAuth';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { supabase } from '@/supabaseClient';
import { set } from 'date-fns';
import AssessmentForm, { type AssessmentFormValues } from '@/components/assessments/AssessmentForm';

export default function NewAssessmentDialog({
  termId,
  courseId,
}: {
  termId: string;
  courseId: string;
}) {
  const userId = useUserId();
  const [open, setOpen] = useState(false);

  const createAssessment = useMutation({
    mutationFn: async (values: AssessmentFormValues) => {
      const [hours, minutes] = values.dueTime.split(':').map(Number);

      const { error } = await supabase.from('assessments').insert({
        user_id: userId,
        course_id: courseId,
        title: values.title,
        description: values.description || null,
        due_date: values.dueDate
          ? set(values.dueDate, { hours, minutes }).toISOString()
          : null,
        weight: values.weight,
      });
      if (error) throw error;
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ['term', termId] }),
        queryClient.invalidateQueries({ queryKey: ['terms', userId] }),
      ]);
      setOpen(false);
    },
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Add Assessment</Button>
      </DialogTrigger>
      <DialogContent className="form-dialog">
        <DialogHeader>
          <DialogTitle>Add Assessment</DialogTitle>
        </DialogHeader>

        <AssessmentForm
          defaultValues={{ dueTime: '23:59' }}
          onSubmit={(values) => createAssessment.mutate(values)}
        >
          <DialogFooter>
            <Button>Add</Button>
          </DialogFooter>
        </AssessmentForm>
      </DialogContent>
    </Dialog>
  );
}
