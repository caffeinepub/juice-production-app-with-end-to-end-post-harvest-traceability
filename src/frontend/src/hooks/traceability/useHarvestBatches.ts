import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { HarvestBatch, ID, Timestamp } from '../../backend';

export function useGetAllHarvestBatches() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<HarvestBatch[]>({
    queryKey: ['harvestBatches'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllHarvestBatches();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetHarvestBatch(id: ID | null) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<HarvestBatch>({
    queryKey: ['harvestBatch', id],
    queryFn: async () => {
      if (!actor || !id) throw new Error('Actor or ID not available');
      return actor.getHarvestBatch(id);
    },
    enabled: !!actor && !actorFetching && !!id,
  });
}

export function useCreateHarvestBatch() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { cropType: string; quantity: number; harvestedOn: Timestamp; facilityId: ID }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createHarvestBatch(params.cropType, params.quantity, params.harvestedOn, params.facilityId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['harvestBatches'] });
    },
  });
}
