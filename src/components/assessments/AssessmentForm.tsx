import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { DatePicker } from '@/components/DatePicker';
import z from 'zod';

const assessmentSchema = z.object({
  title: z.string().trim().min(1, 'Required'),
  description: z.string().trim().optional(),
  dueDate: z.date().optional(),
  dueTime: z.string(),
  weight: z.number({ error: 'Required' }).min(0).max(100),
});

export type AssessmentFormValues = z.infer<typeof assessmentSchema>;

export default function AssessmentForm({
  defaultValues,
  onSubmit,
  children,
}: {
  defaultValues: Partial<AssessmentFormValues>;
  onSubmit: (values: AssessmentFormValues) => void;
  children: React.ReactNode;
}) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<AssessmentFormValues>({
    resolver: zodResolver(assessmentSchema),
    defaultValues,
  });

  return (
    <form onSubmit={(e) => void handleSubmit(onSubmit)(e)}>
      <div className="form-field">
        <Label>Name</Label>
        <Input {...register('title')} />
        {errors.title && <p className="error-message">{errors.title.message}</p>}
      </div>
      <div className="form-field">
        <Label>Description</Label>
        <Input {...register('description')} />
        {errors.description && (
          <p className="error-message">{errors.description.message}</p>
        )}
      </div>
      <div className="form-field">
        <Label>Due date</Label>
        <div className="date-time-row">
          <Controller
            control={control}
            name="dueDate"
            render={({ field }) => (
              <DatePicker date={field.value} onSelect={field.onChange} />
            )}
          />
          <Input type="time" {...register('dueTime')} />
        </div>
      </div>
      <div className="form-field">
        <Label>Weight</Label>
        <Input
          type="number"
          {...register('weight', { valueAsNumber: true })}
        />
        {errors.weight && (
          <p className="error-message">{errors.weight.message}</p>
        )}
      </div>

      {children}
    </form>
  );
}
