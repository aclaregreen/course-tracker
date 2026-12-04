import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Cached data counts as fresh for 5 minutes, so moving between pages doesn't refetch.
      // Mutations still refresh immediately via invalidateQueries.
      staleTime: 5 * 60 * 1000,
    },
  },
});
