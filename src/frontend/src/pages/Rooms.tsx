import { useNavigate, useSearch } from "@tanstack/react-router";
import { Calendar, Filter, Search, SlidersHorizontal, X } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { Layout } from "../components/Layout";
import { RoomCard } from "../components/ui/RoomCard";
import { Spinner } from "../components/ui/Spinner";
import { useAllRooms, useSearchRooms } from "../hooks/useRooms";
import { RoomType } from "../types";
import type { Room, SearchParams } from "../types";

type SortOption = "price-asc" | "price-desc" | "capacity-asc";

const DEFAULT_PARAMS: SearchParams = {
  searchText: "",
  minPrice: null,
  maxPrice: null,
  capacity: null,
  roomType: null,
};

export default function RoomsPage() {
  const navigate = useNavigate();
  const rawSearch = useSearch({ strict: false }) as Record<string, string>;

  // Initialize state from URL params
  const [searchText, setSearchText] = useState(rawSearch.q ?? "");
  const [minPrice, setMinPrice] = useState(rawSearch.minPrice ?? "");
  const [maxPrice, setMaxPrice] = useState(rawSearch.maxPrice ?? "");
  const [guests, setGuests] = useState(rawSearch.guests ?? "");
  const [checkIn, setCheckIn] = useState(rawSearch.checkIn ?? "");
  const [checkOut, setCheckOut] = useState(rawSearch.checkOut ?? "");
  const [roomType, setRoomType] = useState<RoomType | "">(
    (rawSearch.type as RoomType) ?? "",
  );
  const [sort, setSort] = useState<SortOption>(
    (rawSearch.sort as SortOption) ?? "price-asc",
  );
  const [activeParams, setActiveParams] = useState<SearchParams>(() => ({
    searchText: rawSearch.q ?? "",
    minPrice: rawSearch.minPrice ? Number(rawSearch.minPrice) : null,
    maxPrice: rawSearch.maxPrice ? Number(rawSearch.maxPrice) : null,
    capacity: rawSearch.guests ? BigInt(rawSearch.guests) : null,
    roomType: (rawSearch.type as RoomType) || null,
  }));
  const [hasSearched, setHasSearched] = useState(
    !!(
      rawSearch.q ||
      rawSearch.minPrice ||
      rawSearch.maxPrice ||
      rawSearch.guests ||
      rawSearch.type ||
      rawSearch.checkIn ||
      rawSearch.checkOut
    ),
  );

  const isFiltered =
    activeParams.searchText !== "" ||
    activeParams.minPrice !== null ||
    activeParams.maxPrice !== null ||
    activeParams.capacity !== null ||
    activeParams.roomType !== null;

  const { data: allRooms = [], isLoading: allLoading } = useAllRooms();
  const { data: filteredRooms = [], isLoading: searchLoading } = useSearchRooms(
    activeParams,
    hasSearched || isFiltered,
  );

  const rooms = isFiltered || hasSearched ? filteredRooms : allRooms;
  const isLoading = isFiltered || hasSearched ? searchLoading : allLoading;

  const sortedRooms = useMemo(() => {
    const copy = [...rooms];
    if (sort === "price-asc")
      copy.sort((a, b) => a.pricePerNight - b.pricePerNight);
    else if (sort === "price-desc")
      copy.sort((a, b) => b.pricePerNight - a.pricePerNight);
    else if (sort === "capacity-asc")
      copy.sort((a, b) => Number(a.capacity) - Number(b.capacity));
    return copy;
  }, [rooms, sort]);

  const syncUrl = useCallback(
    (params: SearchParams, sortVal: SortOption) => {
      const query: Record<string, string> = {};
      if (params.searchText) query.q = params.searchText;
      if (params.minPrice !== null) query.minPrice = params.minPrice.toString();
      if (params.maxPrice !== null) query.maxPrice = params.maxPrice.toString();
      if (params.capacity !== null) query.guests = params.capacity.toString();
      if (params.roomType) query.type = params.roomType;
      if (sortVal !== "price-asc") query.sort = sortVal;
      navigate({ search: query as never, replace: true });
    },
    [navigate],
  );

  const handleSearch = () => {
    const newParams: SearchParams = {
      searchText,
      minPrice: minPrice ? Number(minPrice) : null,
      maxPrice: maxPrice ? Number(maxPrice) : null,
      capacity: guests ? BigInt(guests) : null,
      roomType: (roomType as RoomType) || null,
    };
    setActiveParams(newParams);
    setHasSearched(true);
    syncUrl(newParams, sort);
  };

  const handleClearFilters = () => {
    setSearchText("");
    setMinPrice("");
    setMaxPrice("");
    setGuests("");
    setCheckIn("");
    setCheckOut("");
    setRoomType("");
    setSort("price-asc");
    setActiveParams(DEFAULT_PARAMS);
    setHasSearched(false);
    navigate({ search: {} as never, replace: true });
  };

  const handleSortChange = (s: SortOption) => {
    setSort(s);
    syncUrl(activeParams, s);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <Layout fullWidth>
      {/* Page Header */}
      <div className="bg-primary py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-2">
            Browse Our Rooms
          </h1>
          <p className="text-primary-foreground/80 text-lg">
            Find the perfect room for your stay
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-card border-b border-border shadow-sm sticky top-16 z-20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1 min-w-0">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
              <input
                data-ocid="filter-search"
                type="text"
                placeholder="Search rooms by name or description..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                onKeyDown={handleKeyDown}
                className="input-field w-full pl-9 pr-4"
              />
            </div>

            {/* Date Range */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className="relative flex items-center gap-1 border border-input bg-background rounded-md px-2 py-1.5">
                <Calendar className="h-3.5 w-3.5 text-primary shrink-0" />
                <input
                  data-ocid="filter-checkin"
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  aria-label="Check-in date"
                  className="bg-transparent text-foreground text-sm focus:outline-none w-32"
                />
              </div>
              <span className="text-muted-foreground text-sm">→</span>
              <div className="relative flex items-center gap-1 border border-input bg-background rounded-md px-2 py-1.5">
                <Calendar className="h-3.5 w-3.5 text-primary shrink-0" />
                <input
                  data-ocid="filter-checkout"
                  type="date"
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  aria-label="Check-out date"
                  className="bg-transparent text-foreground text-sm focus:outline-none w-32"
                />
              </div>
            </div>

            {/* Price Range */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <input
                data-ocid="filter-min-price"
                type="number"
                placeholder="Min $"
                value={minPrice}
                min={0}
                onChange={(e) => setMinPrice(e.target.value)}
                onKeyDown={handleKeyDown}
                className="input-field w-24"
              />
              <span className="text-muted-foreground text-sm">–</span>
              <input
                data-ocid="filter-max-price"
                type="number"
                placeholder="Max $"
                value={maxPrice}
                min={0}
                onChange={(e) => setMaxPrice(e.target.value)}
                onKeyDown={handleKeyDown}
                className="input-field w-24"
              />
            </div>

            {/* Guests */}
            <select
              data-ocid="filter-guests"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="input-field flex-shrink-0"
              aria-label="Filter by guest count"
            >
              <option value="">Any guests</option>
              {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>
                  {n} guest{n > 1 ? "s" : ""}
                </option>
              ))}
            </select>

            {/* Room Type */}
            <select
              data-ocid="filter-room-type"
              value={roomType}
              onChange={(e) => setRoomType(e.target.value as RoomType | "")}
              className="input-field flex-shrink-0"
              aria-label="Filter by room type"
            >
              <option value="">All Types</option>
              <option value={RoomType.Single}>Single</option>
              <option value={RoomType.Double}>Double</option>
              <option value={RoomType.Suite}>Suite</option>
              <option value={RoomType.Deluxe}>Deluxe</option>
            </select>

            {/* Action Buttons */}
            <div className="flex gap-2 flex-shrink-0">
              <button
                data-ocid="filter-submit"
                type="button"
                onClick={handleSearch}
                className="btn-primary flex items-center gap-2 whitespace-nowrap"
              >
                <Filter className="h-4 w-4" />
                Filter
              </button>
              {(isFiltered || hasSearched) && (
                <button
                  data-ocid="filter-clear"
                  type="button"
                  onClick={handleClearFilters}
                  className="flex items-center gap-1 px-3 py-2 text-sm text-muted-foreground border border-border rounded-md hover:bg-muted transition-colors"
                >
                  <X className="h-4 w-4" />
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-background">
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Results Header + Sort */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
            <p className="text-muted-foreground text-sm">
              {isLoading ? (
                "Loading rooms..."
              ) : (
                <span>
                  Showing{" "}
                  <strong className="text-foreground">
                    {sortedRooms.length}
                  </strong>{" "}
                  room
                  {sortedRooms.length !== 1 ? "s" : ""}
                </span>
              )}
            </p>

            {/* Sort Options */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Sort by:</span>
              <div className="flex gap-1">
                {(
                  [
                    { value: "price-asc", label: "Price ↑" },
                    { value: "price-desc", label: "Price ↓" },
                    { value: "capacity-asc", label: "Capacity" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    data-ocid={`sort-${opt.value}`}
                    type="button"
                    onClick={() => handleSortChange(opt.value)}
                    className={`px-3 py-1.5 text-xs rounded-md font-medium border transition-colors ${
                      sort === opt.value
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-muted-foreground border-border hover:border-primary hover:text-primary"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="flex justify-center py-20">
              <Spinner size="lg" />
            </div>
          )}

          {/* Empty State */}
          {!isLoading && sortedRooms.length === 0 && (
            <div
              data-ocid="rooms-empty-state"
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="text-6xl mb-4">🏨</div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                No rooms match your search
              </h3>
              <p className="text-muted-foreground mb-6 max-w-md">
                Try adjusting your filters — different price range, guest count,
                or room type might reveal more options.
              </p>
              <button
                data-ocid="empty-state-clear"
                type="button"
                onClick={handleClearFilters}
                className="btn-primary"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Room Grid */}
          {!isLoading && sortedRooms.length > 0 && (
            <div
              data-ocid="rooms-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {sortedRooms.map((room) => (
                <RoomCardWithBooking key={room.id} room={room} />
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

function RoomCardWithBooking({ room }: { room: Room }) {
  const navigate = useNavigate();
  return (
    <div className="relative group">
      <RoomCard room={room} />
      {room.isAvailable && (
        <div className="absolute bottom-[72px] right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none group-hover:pointer-events-auto">
          <button
            data-ocid="room-book-now"
            type="button"
            onClick={(e) => {
              e.preventDefault();
              navigate({
                to: "/booking",
                search: { roomId: room.id } as never,
              });
            }}
            className="btn-accent text-sm shadow-md"
          >
            Book Now →
          </button>
        </div>
      )}
    </div>
  );
}
