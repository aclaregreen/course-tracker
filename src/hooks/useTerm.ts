import { supabase } from '@/supabaseClient';
import { useQuery } from '@tanstack/react-query';

// One term with all of its courses, grading categories and assessments.
// Shared by the term page and the course page so they use the same cached data.
export function useTerm(termId: string | undefined) {
  return useQuery({
    queryKey: ['term', termId],
    queryFn: async () => {
      if (!termId) throw new Error('No term id');
      const { data, error } = await supabase
        .from('terms')
        .select('*, courses(*, grading_categories(*), assessments(*))')
        .eq('id', termId)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!termId,
  });
}
