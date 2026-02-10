import { useQuery } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { ID, ProductLot, ProcessingStep, HarvestBatch } from '../../backend';

export function useTraceProductLot(lotId: ID | null) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<{
    productLot: ProductLot;
    processingStep: ProcessingStep;
    inputBatches: HarvestBatch[];
  } | null>({
    queryKey: ['traceProductLot', lotId],
    queryFn: async () => {
      if (!actor || !lotId) return null;
      return actor.traceProductLot(lotId);
    },
    enabled: !!actor && !actorFetching && !!lotId,
  });
}
