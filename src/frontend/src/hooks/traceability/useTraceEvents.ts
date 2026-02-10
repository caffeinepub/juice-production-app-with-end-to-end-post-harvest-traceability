import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { TraceEvent, ID } from '../../backend';

export function useGetAllTraceEvents() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<TraceEvent[]>({
    queryKey: ['traceEvents'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllTraceEvents();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetTraceEvent(id: ID | null) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<TraceEvent>({
    queryKey: ['traceEvent', id],
    queryFn: async () => {
      if (!actor || !id) throw new Error('Actor or ID not available');
      return actor.getTraceEvent(id);
    },
    enabled: !!actor && !actorFetching && !!id,
  });
}

export function useCreateTraceEvent() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: { inputIds: ID[]; outputIds: ID[]; eventType: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createTraceEvent(params.inputIds, params.outputIds, params.eventType);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['traceEvents'] });
    },
  });
}
