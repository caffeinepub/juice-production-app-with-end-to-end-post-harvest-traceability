import { useQuery } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { ID, TraceabilityDetails } from '../../backend';

export function usePublicTraceabilityDetails(lotId: ID) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<TraceabilityDetails | null>({
    queryKey: ['publicTraceabilityDetails', lotId],
    queryFn: async () => {
      if (!actor || !lotId) return null;
      return actor.getPublicTraceabilityDetails(lotId);
    },
    enabled: !!actor && !actorFetching && !!lotId,
    retry: 2,
  });
}
