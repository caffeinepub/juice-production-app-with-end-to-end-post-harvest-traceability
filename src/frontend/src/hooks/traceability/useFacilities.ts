import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { Facility, FacilityType, ID } from '../../backend';

export function useGetAllFacilities() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Facility[]>({
    queryKey: ['facilities'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllFacilities();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetFacility(id: ID | null) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Facility>({
    queryKey: ['facility', id],
    queryFn: async () => {
      if (!actor || !id) throw new Error('Actor or ID not available');
      return actor.getFacility(id);
    },
    enabled: !!actor && !actorFetching && !!id,
  });
}

export function useCreateFacility() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { name: string; location: string; facilityType: FacilityType }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createFacility(params.name, params.location, params.facilityType);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['facilities'] });
    },
  });
}
