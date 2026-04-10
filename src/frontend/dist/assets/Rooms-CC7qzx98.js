import { u as useNavigate, a as useSearch, r as reactExports, j as jsxRuntimeExports, R as RoomType, S as Spinner } from "./index-BUwMmFMU.js";
import { L as Layout } from "./Layout-XgbalAGA.js";
import { S as Search, R as RoomCard } from "./RoomCard-CZrOGfrJ.js";
import { u as useAllRooms, a as useSearchRooms } from "./useRooms-Bs4ToUvE.js";
import { C as Calendar } from "./calendar-SowOiF-F.js";
import { c as createLucideIcon, X } from "./x-BserjJ8_.js";
import "./StatusBadge-DWurwzFl.js";
import "./users-BiiUoPTh.js";
import "./wifi-CjyiYuSY.js";
import "./car-DthG7hVu.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
];
const Funnel = createLucideIcon("funnel", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode);
const DEFAULT_PARAMS = {
  searchText: "",
  minPrice: null,
  maxPrice: null,
  capacity: null,
  roomType: null
};
function RoomsPage() {
  const navigate = useNavigate();
  const rawSearch = useSearch({ strict: false });
  const [searchText, setSearchText] = reactExports.useState(rawSearch.q ?? "");
  const [minPrice, setMinPrice] = reactExports.useState(rawSearch.minPrice ?? "");
  const [maxPrice, setMaxPrice] = reactExports.useState(rawSearch.maxPrice ?? "");
  const [guests, setGuests] = reactExports.useState(rawSearch.guests ?? "");
  const [checkIn, setCheckIn] = reactExports.useState(rawSearch.checkIn ?? "");
  const [checkOut, setCheckOut] = reactExports.useState(rawSearch.checkOut ?? "");
  const [roomType, setRoomType] = reactExports.useState(
    rawSearch.type ?? ""
  );
  const [sort, setSort] = reactExports.useState(
    rawSearch.sort ?? "price-asc"
  );
  const [activeParams, setActiveParams] = reactExports.useState(() => ({
    searchText: rawSearch.q ?? "",
    minPrice: rawSearch.minPrice ? Number(rawSearch.minPrice) : null,
    maxPrice: rawSearch.maxPrice ? Number(rawSearch.maxPrice) : null,
    capacity: rawSearch.guests ? BigInt(rawSearch.guests) : null,
    roomType: rawSearch.type || null
  }));
  const [hasSearched, setHasSearched] = reactExports.useState(
    !!(rawSearch.q || rawSearch.minPrice || rawSearch.maxPrice || rawSearch.guests || rawSearch.type || rawSearch.checkIn || rawSearch.checkOut)
  );
  const isFiltered = activeParams.searchText !== "" || activeParams.minPrice !== null || activeParams.maxPrice !== null || activeParams.capacity !== null || activeParams.roomType !== null;
  const { data: allRooms = [], isLoading: allLoading } = useAllRooms();
  const { data: filteredRooms = [], isLoading: searchLoading } = useSearchRooms(
    activeParams,
    hasSearched || isFiltered
  );
  const rooms = isFiltered || hasSearched ? filteredRooms : allRooms;
  const isLoading = isFiltered || hasSearched ? searchLoading : allLoading;
  const sortedRooms = reactExports.useMemo(() => {
    const copy = [...rooms];
    if (sort === "price-asc")
      copy.sort((a, b) => a.pricePerNight - b.pricePerNight);
    else if (sort === "price-desc")
      copy.sort((a, b) => b.pricePerNight - a.pricePerNight);
    else if (sort === "capacity-asc")
      copy.sort((a, b) => Number(a.capacity) - Number(b.capacity));
    return copy;
  }, [rooms, sort]);
  const syncUrl = reactExports.useCallback(
    (params, sortVal) => {
      const query = {};
      if (params.searchText) query.q = params.searchText;
      if (params.minPrice !== null) query.minPrice = params.minPrice.toString();
      if (params.maxPrice !== null) query.maxPrice = params.maxPrice.toString();
      if (params.capacity !== null) query.guests = params.capacity.toString();
      if (params.roomType) query.type = params.roomType;
      if (sortVal !== "price-asc") query.sort = sortVal;
      navigate({ search: query, replace: true });
    },
    [navigate]
  );
  const handleSearch = () => {
    const newParams = {
      searchText,
      minPrice: minPrice ? Number(minPrice) : null,
      maxPrice: maxPrice ? Number(maxPrice) : null,
      capacity: guests ? BigInt(guests) : null,
      roomType: roomType || null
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
    navigate({ search: {}, replace: true });
  };
  const handleSortChange = (s) => {
    setSort(s);
    syncUrl(activeParams, s);
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSearch();
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { fullWidth: true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-primary py-12 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl md:text-4xl font-bold text-primary-foreground mb-2", children: "Browse Our Rooms" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-lg", children: "Find the perfect room for your stay" })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border-b border-border shadow-sm sticky top-16 z-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            "data-ocid": "filter-search",
            type: "text",
            placeholder: "Search rooms by name or description...",
            value: searchText,
            onChange: (e) => setSearchText(e.target.value),
            onKeyDown: handleKeyDown,
            className: "input-field w-full pl-9 pr-4"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center gap-1 border border-input bg-background rounded-md px-2 py-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3.5 w-3.5 text-primary shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              "data-ocid": "filter-checkin",
              type: "date",
              value: checkIn,
              onChange: (e) => setCheckIn(e.target.value),
              "aria-label": "Check-in date",
              className: "bg-transparent text-foreground text-sm focus:outline-none w-32"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "→" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex items-center gap-1 border border-input bg-background rounded-md px-2 py-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3.5 w-3.5 text-primary shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              "data-ocid": "filter-checkout",
              type: "date",
              value: checkOut,
              onChange: (e) => setCheckOut(e.target.value),
              "aria-label": "Check-out date",
              className: "bg-transparent text-foreground text-sm focus:outline-none w-32"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            "data-ocid": "filter-min-price",
            type: "number",
            placeholder: "Min $",
            value: minPrice,
            min: 0,
            onChange: (e) => setMinPrice(e.target.value),
            onKeyDown: handleKeyDown,
            className: "input-field w-24"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: "–" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            "data-ocid": "filter-max-price",
            type: "number",
            placeholder: "Max $",
            value: maxPrice,
            min: 0,
            onChange: (e) => setMaxPrice(e.target.value),
            onKeyDown: handleKeyDown,
            className: "input-field w-24"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          "data-ocid": "filter-guests",
          value: guests,
          onChange: (e) => setGuests(e.target.value),
          className: "input-field flex-shrink-0",
          "aria-label": "Filter by guest count",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Any guests" }),
            Array.from({ length: 10 }, (_, i) => i + 1).map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: n, children: [
              n,
              " guest",
              n > 1 ? "s" : ""
            ] }, n))
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          "data-ocid": "filter-room-type",
          value: roomType,
          onChange: (e) => setRoomType(e.target.value),
          className: "input-field flex-shrink-0",
          "aria-label": "Filter by room type",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All Types" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: RoomType.Single, children: "Single" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: RoomType.Double, children: "Double" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: RoomType.Suite, children: "Suite" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: RoomType.Deluxe, children: "Deluxe" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 flex-shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            "data-ocid": "filter-submit",
            type: "button",
            onClick: handleSearch,
            className: "btn-primary flex items-center gap-2 whitespace-nowrap",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "h-4 w-4" }),
              "Filter"
            ]
          }
        ),
        (isFiltered || hasSearched) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            "data-ocid": "filter-clear",
            type: "button",
            onClick: handleClearFilters,
            className: "flex items-center gap-1 px-3 py-2 text-sm text-muted-foreground border border-border rounded-md hover:bg-muted transition-colors",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" }),
              "Clear"
            ]
          }
        )
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: isLoading ? "Loading rooms..." : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "Showing",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground", children: sortedRooms.length }),
          " ",
          "room",
          sortedRooms.length !== 1 ? "s" : ""
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SlidersHorizontal, { className: "h-4 w-4 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Sort by:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1", children: [
            { value: "price-asc", label: "Price ↑" },
            { value: "price-desc", label: "Price ↓" },
            { value: "capacity-asc", label: "Capacity" }
          ].map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              "data-ocid": `sort-${opt.value}`,
              type: "button",
              onClick: () => handleSortChange(opt.value),
              className: `px-3 py-1.5 text-xs rounded-md font-medium border transition-colors ${sort === opt.value ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary hover:text-primary"}`,
              children: opt.label
            },
            opt.value
          )) })
        ] })
      ] }),
      isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "lg" }) }),
      !isLoading && sortedRooms.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "rooms-empty-state",
          className: "flex flex-col items-center justify-center py-20 text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-6xl mb-4", children: "🏨" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold text-foreground mb-2", children: "No rooms match your search" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6 max-w-md", children: "Try adjusting your filters — different price range, guest count, or room type might reveal more options." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                "data-ocid": "empty-state-clear",
                type: "button",
                onClick: handleClearFilters,
                className: "btn-primary",
                children: "Clear Filters"
              }
            )
          ]
        }
      ),
      !isLoading && sortedRooms.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "data-ocid": "rooms-grid",
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
          children: sortedRooms.map((room) => /* @__PURE__ */ jsxRuntimeExports.jsx(RoomCardWithBooking, { room }, room.id))
        }
      )
    ] }) })
  ] });
}
function RoomCardWithBooking({ room }) {
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative group", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(RoomCard, { room }),
    room.isAvailable && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-[72px] right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none group-hover:pointer-events-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        "data-ocid": "room-book-now",
        type: "button",
        onClick: (e) => {
          e.preventDefault();
          navigate({
            to: "/booking",
            search: { roomId: room.id }
          });
        },
        className: "btn-accent text-sm shadow-md",
        children: "Book Now →"
      }
    ) })
  ] });
}
export {
  RoomsPage as default
};
