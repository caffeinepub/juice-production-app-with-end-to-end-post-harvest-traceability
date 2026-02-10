import { useQuery } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { TraceStep } from '../../backend';

export function useGetTraceChain(productLotId: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<TraceStep[] | null>({
    queryKey: ['traceChain', productLotId],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getTraceChain(productLotId);
    },
    enabled: !!actor && !actorFetching && !!productLotId,
    retry: false,
  });
}

export function useGetHarvestBatchTrace(harvestBatchId: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<TraceStep[]>({
    queryKey: ['harvestBatchTrace', harvestBatchId],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getHarvestBatchTrace(harvestBatchId);
    },
    enabled: !!actor && !actorFetching && !!harvestBatchId,
    retry: false,
  });
}
