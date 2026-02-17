import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Item } from '../backend';

export function useCatalog() {
  const { actor, isFetching } = useActor();

  return useQuery<Item[]>({
    queryKey: ['catalog'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listItems();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useItem(id: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<Item | null>({
    queryKey: ['item', id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getItem(id);
    },
    enabled: !!actor && !isFetching,
  });
}

