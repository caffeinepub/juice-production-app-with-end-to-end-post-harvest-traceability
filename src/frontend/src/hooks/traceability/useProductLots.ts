import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { ProductLot, ID, Timestamp } from '../../backend';

export function useGetAllProductLots() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ProductLot[]>({
    queryKey: ['productLots'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProductLots();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetProductLot(id: ID | null) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ProductLot>({
    queryKey: ['productLot', id],
    queryFn: async () => {
      if (!actor || !id) throw new Error('Actor or ID not available');
      return actor.getProductLot(id);
    },
    enabled: !!actor && !actorFetching && !!id,
  });
}

export function useCreateProductLot() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: {
      productType: string;
      processingStepId: ID;
      quantity: number;
      units: string;
      manufacturedAt: Timestamp;
      facilityId: ID;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createProductLot(
        params.productType,
        params.processingStepId,
        params.quantity,
        params.units,
        params.manufacturedAt,
        params.facilityId
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['productLots'] });
    },
  });
}
