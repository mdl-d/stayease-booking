import { useQuery } from "@tanstack/react-query";
import type { Room, SearchParams } from "../types";
import { useBackend } from "./useBackend";

export function useAllRooms() {
  const { actor, isFetching } = useBackend();
  return useQuery<Room[]>({
    queryKey: ["rooms"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllRooms();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRoomById(id: string | undefined) {
  const { actor, isFetching } = useBackend();
  return useQuery<Room | null>({
    queryKey: ["room", id],
    queryFn: async () => {
      if (!actor || !id) return null;
      const result = await actor.getRoomById(id);
      return result.__kind__ === "ok" ? result.ok : null;
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useSearchRooms(params: SearchParams, enabled = true) {
  const { actor, isFetching } = useBackend();
  return useQuery<Room[]>({
    queryKey: ["rooms", "search", params],
    queryFn: async () => {
      if (!actor) return [];
      return actor.searchRooms(
        params.searchText,
        params.minPrice,
        params.maxPrice,
        params.capacity,
        params.roomType,
      );
    },
    enabled: !!actor && !isFetching && enabled,
  });
}
