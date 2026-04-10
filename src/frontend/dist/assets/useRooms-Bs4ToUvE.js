import { f as useBackend, g as useQuery } from "./index-BUwMmFMU.js";
function useAllRooms() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["rooms"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllRooms();
    },
    enabled: !!actor && !isFetching
  });
}
function useRoomById(id) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["room", id],
    queryFn: async () => {
      if (!actor || !id) return null;
      const result = await actor.getRoomById(id);
      return result.__kind__ === "ok" ? result.ok : null;
    },
    enabled: !!actor && !isFetching && !!id
  });
}
function useSearchRooms(params, enabled = true) {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["rooms", "search", params],
    queryFn: async () => {
      if (!actor) return [];
      return actor.searchRooms(
        params.searchText,
        params.minPrice,
        params.maxPrice,
        params.capacity,
        params.roomType
      );
    },
    enabled: !!actor && !isFetching && enabled
  });
}
export {
  useSearchRooms as a,
  useRoomById as b,
  useAllRooms as u
};
