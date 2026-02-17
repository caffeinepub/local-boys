import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { GetOrder, LineItem } from '../backend';

export function useUserOrders(userId: string, enabled: boolean) {
  const { actor, isFetching } = useActor();

  return useQuery<GetOrder[]>({
    queryKey: ['orders', userId],
    queryFn: async () => {
      if (!actor || !userId) return [];
      return actor.getUserOrders(userId);
    },
    enabled: !!actor && !isFetching && enabled && !!userId,
  });
}

export function usePlaceOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      lineItems,
      deliveryAddress,
    }: {
      lineItems: LineItem[];
      deliveryAddress: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.placeOrder(lineItems, deliveryAddress);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

