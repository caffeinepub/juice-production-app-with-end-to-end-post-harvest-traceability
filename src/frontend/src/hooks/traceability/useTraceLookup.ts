import { useQuery } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { ID, TraceabilityDetails } from '../../backend';

export function useTraceProductLot(lotId: ID | null) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<TraceabilityDetails | null>({
    queryKey: ['traceProductLot', lotId],
    queryFn: async () => {
      if (!actor || !lotId) return null;
      return actor.traceProductLot(lotId);
    },
    enabled: !!actor && !actorFetching && !!lotId,
  });
}
