import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { ProcessingStep, ID, Timestamp } from '../../backend';

export function useGetAllProcessingSteps() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ProcessingStep[]>({
    queryKey: ['processingSteps'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProcessingSteps();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetProcessingStep(id: ID | null) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ProcessingStep>({
    queryKey: ['processingStep', id],
    queryFn: async () => {
      if (!actor || !id) throw new Error('Actor or ID not available');
      return actor.getProcessingStep(id);
    },
    enabled: !!actor && !actorFetching && !!id,
  });
}

export function useCreateProcessingStep() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: {
      stepType: string;
      inputBatchIds: ID[];
      outputBatchIds: ID[];
      startedAt: Timestamp;
      facilityId: ID;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createProcessingStep(
        params.stepType,
        params.inputBatchIds,
        params.outputBatchIds,
        params.startedAt,
        params.facilityId
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['processingSteps'] });
    },
  });
}
