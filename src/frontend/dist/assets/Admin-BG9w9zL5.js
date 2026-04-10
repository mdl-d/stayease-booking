import { e as useAuth, j as jsxRuntimeExports, N as Navigate, f as useBackend, g as useQuery, h as useQueryClient, r as reactExports, d as useToast, S as Spinner, B as BookingStatus, U as UserRole, R as RoomType } from "./index-BUwMmFMU.js";
import { S as Shield, C as CircleCheck, a as CircleX, M as Modal } from "./Modal-C9o-z_0J.js";
import { B as BookingStatusBadge, R as RoomTypeBadge, A as AvailabilityBadge } from "./StatusBadge-DWurwzFl.js";
import { u as useMutation } from "./useMutation-BScDfT2o.js";
import { u as useAllRooms } from "./useRooms-Bs4ToUvE.js";
import { c as createLucideIcon } from "./x-BserjJ8_.js";
import { H as House } from "./house-C2p9GUrJ.js";
import { C as CalendarDays } from "./calendar-days-w-EiwKkn.js";
import { U as Users } from "./users-BiiUoPTh.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$7 = [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
];
const Building2 = createLucideIcon("building-2", __iconNode$7);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
];
const ChartColumn = createLucideIcon("chart-column", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 12h8", key: "1wcyev" }],
  ["path", { d: "M12 8v8", key: "napkw2" }]
];
const CirclePlus = createLucideIcon("circle-plus", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
  ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
];
const DollarSign = createLucideIcon("dollar-sign", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ]
];
const Pen = createLucideIcon("pen", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m16 11 2 2 4-4", key: "9rsbq5" }],
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const UserCheck = createLucideIcon("user-check", __iconNode);
function AdminRoute({
  children,
  redirectTo = "/admin/login"
}) {
  const { currentUser, isAdmin, isLoading } = useAuth();
  if (isLoading) return null;
  if (!currentUser || !isAdmin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Navigate, { to: redirectTo });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children });
}
function useAdminStats() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["adminStats"],
    queryFn: async () => {
      if (!actor) throw new Error("Backend not ready");
      return actor.adminGetStats();
    },
    enabled: !!actor && !isFetching
  });
}
function useAdminAllBookings() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["adminBookings"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminGetAllBookings();
    },
    enabled: !!actor && !isFetching
  });
}
function useAdminAllUsers() {
  const { actor, isFetching } = useBackend();
  return useQuery({
    queryKey: ["adminUsers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.adminGetAllUsers();
    },
    enabled: !!actor && !isFetching
  });
}
function useAdminAddRoom() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (room) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.adminAddRoom(
        room.name,
        room.description,
        room.pricePerNight,
        room.capacity,
        room.amenities,
        room.imageUrls,
        room.roomType
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["rooms"] })
  });
}
function useAdminUpdateRoom() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (room) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.adminUpdateRoom(
        room.id,
        room.name,
        room.description,
        room.pricePerNight,
        room.capacity,
        room.amenities,
        room.imageUrls,
        room.isAvailable,
        room.roomType
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["rooms"] });
      queryClient.invalidateQueries({ queryKey: ["room", variables.id] });
    }
  });
}
function useAdminDeleteRoom() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.adminDeleteRoom(id);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["rooms"] })
  });
}
function useAdminUpdateBookingStatus() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      bookingId,
      status
    }) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.adminUpdateBookingStatus(bookingId, status);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["adminBookings"] })
  });
}
function useAdminSetUserRole() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      userId,
      role
    }) => {
      if (!actor) throw new Error("Backend not ready");
      const result = await actor.adminSetUserRole(userId, role);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["adminUsers"] })
  });
}
function useAdminSeedRooms() {
  const { actor } = useBackend();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Backend not ready");
      return actor.adminSeedRooms();
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["rooms"] })
  });
}
const emptyRoomForm = () => ({
  name: "",
  description: "",
  pricePerNight: "",
  capacity: "1",
  roomType: RoomType.Single,
  amenities: "",
  imageUrls: "",
  isAvailable: true
});
function roomToForm(room) {
  return {
    name: room.name,
    description: room.description,
    pricePerNight: String(room.pricePerNight),
    capacity: String(room.capacity),
    roomType: room.roomType,
    amenities: room.amenities.join(", "),
    imageUrls: room.imageUrls.join(", "),
    isAvailable: room.isAvailable
  };
}
function StatCard({
  label,
  value,
  icon: Icon,
  colorClass,
  bgClass
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-5 shadow-subtle flex items-start justify-between gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `font-display text-3xl font-bold ${colorClass}`, children: value })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `rounded-xl p-2.5 ${bgClass}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `h-5 w-5 ${colorClass}` }) })
  ] });
}
function RoomFormModal({
  editRoom,
  onClose
}) {
  const [form, setForm] = reactExports.useState(
    editRoom ? roomToForm(editRoom) : emptyRoomForm()
  );
  const addRoom = useAdminAddRoom();
  const updateRoom = useAdminUpdateRoom();
  const { showToast } = useToast();
  const set = (field, value) => setForm((f) => ({ ...f, [field]: value }));
  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      pricePerNight: Number.parseFloat(form.pricePerNight) || 0,
      capacity: BigInt(Number.parseInt(form.capacity, 10) || 1),
      amenities: form.amenities.split(",").map((s) => s.trim()).filter(Boolean),
      imageUrls: form.imageUrls.split(",").map((s) => s.trim()).filter(Boolean),
      roomType: form.roomType
    };
    try {
      if (editRoom) {
        await updateRoom.mutateAsync({
          ...payload,
          id: editRoom.id,
          isAvailable: form.isAvailable
        });
        showToast("Room updated successfully.", "success");
      } else {
        await addRoom.mutateAsync(payload);
        showToast("Room added successfully.", "success");
      }
      onClose();
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to save room",
        "error"
      );
    }
  };
  const isPending = addRoom.isPending || updateRoom.isPending;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "rf-name",
            className: "block text-sm font-medium text-foreground mb-1",
            children: "Room Name"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "rf-name",
            required: true,
            value: form.name,
            onChange: (e) => set("name", e.target.value),
            className: "input-field w-full",
            placeholder: "Ocean View Suite",
            "data-ocid": "room-form-name"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "rf-desc",
            className: "block text-sm font-medium text-foreground mb-1",
            children: "Description"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "textarea",
          {
            id: "rf-desc",
            required: true,
            rows: 3,
            value: form.description,
            onChange: (e) => set("description", e.target.value),
            className: "input-field w-full resize-none",
            placeholder: "Spacious room with panoramic sea views…",
            "data-ocid": "room-form-description"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "rf-price",
            className: "block text-sm font-medium text-foreground mb-1",
            children: "Price / Night ($)"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "rf-price",
            required: true,
            type: "number",
            min: "1",
            step: "0.01",
            value: form.pricePerNight,
            onChange: (e) => set("pricePerNight", e.target.value),
            className: "input-field w-full",
            placeholder: "150",
            "data-ocid": "room-form-price"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "rf-capacity",
            className: "block text-sm font-medium text-foreground mb-1",
            children: "Capacity (guests)"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "rf-capacity",
            required: true,
            type: "number",
            min: "1",
            max: "20",
            value: form.capacity,
            onChange: (e) => set("capacity", e.target.value),
            className: "input-field w-full",
            placeholder: "2",
            "data-ocid": "room-form-capacity"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "rf-type",
            className: "block text-sm font-medium text-foreground mb-1",
            children: "Room Type"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "select",
          {
            id: "rf-type",
            value: form.roomType,
            onChange: (e) => set("roomType", e.target.value),
            className: "input-field w-full",
            "data-ocid": "room-form-type",
            children: Object.values(RoomType).map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: t, children: t }, t))
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "label",
        {
          htmlFor: "rf-available",
          className: "flex items-center gap-2 cursor-pointer select-none",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "rf-available",
                type: "checkbox",
                checked: form.isAvailable,
                onChange: (e) => set("isAvailable", e.target.checked),
                className: "h-4 w-4 rounded border-border text-primary",
                "data-ocid": "room-form-available"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium text-foreground", children: "Available for booking" })
          ]
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "label",
          {
            htmlFor: "rf-amenities",
            className: "block text-sm font-medium text-foreground mb-1",
            children: [
              "Amenities",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-normal text-muted-foreground", children: "(comma-separated)" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "rf-amenities",
            value: form.amenities,
            onChange: (e) => set("amenities", e.target.value),
            className: "input-field w-full",
            placeholder: "WiFi, AC, Pool, Free Parking",
            "data-ocid": "room-form-amenities"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "label",
          {
            htmlFor: "rf-images",
            className: "block text-sm font-medium text-foreground mb-1",
            children: [
              "Image URLs",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-normal text-muted-foreground", children: "(comma-separated)" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "rf-images",
            value: form.imageUrls,
            onChange: (e) => set("imageUrls", e.target.value),
            className: "input-field w-full",
            placeholder: "https://example.com/room1.jpg, https://…",
            "data-ocid": "room-form-images"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-3 pt-2 border-t border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: onClose,
          className: "px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors",
          children: "Cancel"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "submit",
          disabled: isPending,
          className: "btn-primary disabled:opacity-50",
          "data-ocid": "room-form-submit",
          children: isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "sm", className: "mx-auto" }) : editRoom ? "Save Changes" : "Add Room"
        }
      )
    ] })
  ] });
}
function AdminContent() {
  const [tab, setTab] = reactExports.useState("dashboard");
  const [bookingFilter, setBookingFilter] = reactExports.useState("All");
  const [roomModal, setRoomModal] = reactExports.useState(false);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const { data: stats, isLoading: statsLoading } = useAdminStats();
  const { data: bookings, isLoading: bookingsLoading } = useAdminAllBookings();
  const { data: users, isLoading: usersLoading } = useAdminAllUsers();
  const { data: rooms, isLoading: roomsLoading } = useAllRooms();
  const seedRooms = useAdminSeedRooms();
  const updateStatus = useAdminUpdateBookingStatus();
  const deleteRoom = useAdminDeleteRoom();
  const setUserRole = useAdminSetUserRole();
  const { showToast } = useToast();
  const tabs = [
    { key: "dashboard", label: "Dashboard", icon: ChartColumn },
    { key: "rooms", label: "Rooms", icon: House },
    { key: "bookings", label: "Bookings", icon: CalendarDays },
    { key: "users", label: "Users", icon: Users }
  ];
  const handleSeed = async () => {
    try {
      const msg = await seedRooms.mutateAsync();
      showToast(msg, "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Seed failed", "error");
    }
  };
  const confirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteRoom.mutateAsync(deleteTarget.id);
      showToast("Room deleted.", "info");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Delete failed", "error");
    } finally {
      setDeleteTarget(null);
    }
  };
  const handleBookingStatus = async (bookingId, status) => {
    try {
      await updateStatus.mutateAsync({ bookingId, status });
      showToast("Booking status updated.", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Update failed", "error");
    }
  };
  const handleSetRole = async (userId, role) => {
    try {
      await setUserRole.mutateAsync({ userId, role });
      showToast("User role updated.", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Update failed", "error");
    }
  };
  const filteredBookings = (bookings ?? []).filter(
    (b) => bookingFilter === "All" ? true : b.status === bookingFilter
  );
  const recentBookings = [...bookings ?? []].sort((a, b) => Number(b.createdAt) - Number(a.createdAt)).slice(0, 10);
  const formatDate = (ts) => new Date(Number(ts) / 1e6).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
  const truncate = (str, len = 16) => str.length > len ? `${str.slice(0, len)}…` : str;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-screen bg-muted/20", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "hidden md:flex flex-col w-56 bg-card border-r border-border py-8 px-4 gap-1 shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 px-3 mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-lg bg-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-4 w-4 text-primary-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground text-sm", children: "Admin Panel" })
      ] }),
      tabs.map(({ key, label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          onClick: () => setTab(key),
          "data-ocid": `admin-tab-${key}`,
          className: `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth w-full text-left ${tab === key ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-muted/60"}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 shrink-0" }),
            label
          ]
        },
        key
      ))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border flex z-40", children: tabs.map(({ key, label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setTab(key),
        className: `flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors ${tab === key ? "text-primary" : "text-muted-foreground"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" }),
          label
        ]
      },
      key
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "flex-1 p-6 pb-24 md:pb-6 overflow-x-auto", children: [
      tab === "dashboard" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Dashboard Overview" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: () => setRoomModal("add"),
                "data-ocid": "add-room-btn",
                className: "btn-primary text-sm flex items-center gap-1.5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-4 w-4" }),
                  "Add Room"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                onClick: handleSeed,
                disabled: seedRooms.isPending,
                "data-ocid": "seed-rooms-btn",
                className: "btn-accent text-sm flex items-center gap-1.5 disabled:opacity-50",
                children: [
                  seedRooms.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "sm" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Building2, { className: "h-4 w-4" }),
                  "Seed Demo Rooms"
                ]
              }
            )
          ] })
        ] }),
        statsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "lg", className: "mx-auto block" }) : stats ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 xl:grid-cols-5 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Total Bookings",
              value: String(stats.totalBookings),
              icon: CalendarDays,
              colorClass: "text-primary",
              bgClass: "bg-primary/10"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Active Rooms",
              value: String(stats.activeRooms ?? (rooms ?? []).length),
              icon: House,
              colorClass: "text-green-600",
              bgClass: "bg-green-50"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Available",
              value: String(stats.availableRooms),
              icon: CircleCheck,
              colorClass: "text-teal-600",
              bgClass: "bg-teal-50"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Total Users",
              value: String(stats.totalUsers),
              icon: Users,
              colorClass: "text-purple-600",
              bgClass: "bg-purple-50"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              label: "Revenue",
              value: `$${stats.revenue.toFixed(0)}`,
              icon: DollarSign,
              colorClass: "text-accent",
              bgClass: "bg-accent/10"
            }
          )
        ] }) : null,
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "h-4 w-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-medium text-foreground", children: "Recent Bookings" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-auto", children: "Last 10" })
          ] }),
          bookingsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "md", className: "block mx-auto mt-4" }) : recentBookings.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl p-8 text-center text-muted-foreground text-sm", children: "No bookings yet" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl overflow-hidden shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/30 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground", children: "Confirmation" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground", children: "Room" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground hidden lg:table-cell", children: "Guest" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground hidden md:table-cell", children: "Check-in" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground hidden md:table-cell", children: "Check-out" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground", children: "Status" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-medium text-foreground", children: "Total" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: recentBookings.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                "data-ocid": "dashboard-booking-row",
                className: "hover:bg-muted/20 transition-colors",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-foreground", children: b.confirmationNumber }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-foreground max-w-[120px] truncate", children: b.roomId }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground font-mono text-xs hidden lg:table-cell", children: truncate(b.userId.toString()) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden md:table-cell", children: formatDate(b.checkIn) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden md:table-cell", children: formatDate(b.checkOut) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookingStatusBadge, { status: b.status }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right font-medium text-foreground", children: [
                    "$",
                    b.totalPrice.toFixed(2)
                  ] })
                ]
              },
              b.id
            )) })
          ] }) }) })
        ] })
      ] }),
      tab === "rooms" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Rooms Management" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setRoomModal("add"),
              "data-ocid": "add-room-top-btn",
              className: "btn-primary text-sm flex items-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-4 w-4" }),
                "Add New Room"
              ]
            }
          )
        ] }),
        roomsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "lg", className: "mx-auto block mt-8" }) : (rooms ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-xl p-12 text-center",
            "data-ocid": "rooms-empty-state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "h-10 w-10 text-muted-foreground mx-auto mb-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: "No rooms yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 mb-4", children: "Add your first room or seed demo data" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setRoomModal("add"),
                  className: "btn-primary text-sm",
                  children: "Add Room"
                }
              )
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl overflow-hidden shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/30 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground", children: "Room Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground", children: "Type" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-medium text-foreground", children: "Price/Night" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-medium text-foreground hidden sm:table-cell", children: "Capacity" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground", children: "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-right font-medium text-foreground", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: (rooms ?? []).map((room) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              "data-ocid": "admin-room-row",
              className: "hover:bg-muted/20 transition-colors",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground", children: room.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RoomTypeBadge, { roomType: room.roomType }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right text-foreground font-medium", children: [
                  "$",
                  room.pricePerNight
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right text-muted-foreground hidden sm:table-cell", children: [
                  String(room.capacity),
                  " guests"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvailabilityBadge, { isAvailable: room.isAvailable }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setRoomModal(room),
                      "aria-label": `Edit ${room.name}`,
                      "data-ocid": "admin-edit-room",
                      className: "p-1.5 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { className: "h-4 w-4" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setDeleteTarget(room),
                      "aria-label": `Delete ${room.name}`,
                      "data-ocid": "admin-delete-room",
                      className: "p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-4 w-4" })
                    }
                  )
                ] }) })
              ]
            },
            room.id
          )) })
        ] }) }) })
      ] }),
      tab === "bookings" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Bookings Management" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 border-b border-border", role: "tablist", children: ["All", ...Object.values(BookingStatus)].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": bookingFilter === f,
            onClick: () => setBookingFilter(f),
            "data-ocid": `booking-filter-${f.toLowerCase()}`,
            className: `px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${bookingFilter === f ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`,
            children: [
              f,
              f !== "All" && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1.5 text-xs", children: [
                "(",
                (bookings ?? []).filter((b) => b.status === f).length,
                ")"
              ] })
            ]
          },
          f
        )) }),
        bookingsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "lg", className: "mx-auto block mt-8" }) : filteredBookings.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-xl p-12 text-center",
            "data-ocid": "bookings-empty-state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-10 w-10 text-muted-foreground mx-auto mb-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: "No bookings found" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: bookingFilter === "All" ? "No bookings have been made yet" : `No ${bookingFilter.toLowerCase()} bookings` })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl overflow-hidden shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/30 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground", children: "Confirmation" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground", children: "Room" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground hidden lg:table-cell", children: "Guest Principal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground hidden md:table-cell", children: "Check-in" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground hidden md:table-cell", children: "Check-out" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-right px-4 py-3 font-medium text-foreground", children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground", children: "Status" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: filteredBookings.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              "data-ocid": "admin-booking-row",
              className: "hover:bg-muted/20 transition-colors",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-foreground", children: b.confirmationNumber }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-foreground max-w-[120px] truncate", children: b.roomId }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground hidden lg:table-cell", children: truncate(b.userId.toString(), 20) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden md:table-cell", children: formatDate(b.checkIn) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden md:table-cell", children: formatDate(b.checkOut) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-right font-medium text-foreground", children: [
                  "$",
                  b.totalPrice.toFixed(2)
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BookingStatusBadge, { status: b.status }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 flex-wrap", children: [
                  b.status === BookingStatus.Pending && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => handleBookingStatus(
                        b.id,
                        BookingStatus.Confirmed
                      ),
                      "data-ocid": "booking-confirm-btn",
                      className: "inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3 w-3" }),
                        "Confirm"
                      ]
                    }
                  ),
                  (b.status === BookingStatus.Pending || b.status === BookingStatus.Confirmed) && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => handleBookingStatus(
                        b.id,
                        BookingStatus.Paid
                      ),
                      "data-ocid": "booking-paid-btn",
                      className: "inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-700 hover:bg-green-200 transition-colors",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "h-3 w-3" }),
                        "Mark Paid"
                      ]
                    }
                  ),
                  b.status !== BookingStatus.Cancelled && b.status !== BookingStatus.Paid && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => handleBookingStatus(
                        b.id,
                        BookingStatus.Cancelled
                      ),
                      "data-ocid": "booking-cancel-btn",
                      className: "inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-red-100 text-red-700 hover:bg-red-200 transition-colors",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3 w-3" }),
                        "Cancel"
                      ]
                    }
                  )
                ] }) })
              ]
            },
            b.id
          )) })
        ] }) }) })
      ] }),
      tab === "users" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground", children: "Users Management" }),
          !usersLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "bg-muted text-muted-foreground text-xs font-medium px-2.5 py-1 rounded-full", children: [
            (users ?? []).length,
            " total"
          ] })
        ] }),
        usersLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "lg", className: "mx-auto block mt-8" }) : (users ?? []).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-xl p-12 text-center",
            "data-ocid": "users-empty-state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-10 w-10 text-muted-foreground mx-auto mb-3" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: "No registered users" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl overflow-hidden shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-muted/30 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground", children: "Principal" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground", children: "Full Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground hidden md:table-cell", children: "Email" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground", children: "Role" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground hidden lg:table-cell", children: "Joined" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "text-left px-4 py-3 font-medium text-foreground", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { className: "divide-y divide-border", children: (users ?? []).map((user) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              "data-ocid": "admin-user-row",
              className: "hover:bg-muted/20 transition-colors",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono text-xs text-muted-foreground", children: truncate(user.id.toString(), 18) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground", children: user.fullName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground hidden md:table-cell", children: user.email }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: `inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${user.role === UserRole.Admin ? "bg-accent/10 text-accent border-accent/20" : "bg-muted text-muted-foreground border-border"}`,
                    children: [
                      user.role === UserRole.Admin && /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-3 w-3" }),
                      user.role
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground text-xs hidden lg:table-cell", children: user.createdAt ? formatDate(user.createdAt) : "—" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: user.role === UserRole.Admin ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleSetRole(user.id, UserRole.User),
                    "data-ocid": "demote-user-btn",
                    className: "inline-flex items-center gap-1 px-3 py-1 rounded text-xs font-medium bg-muted text-muted-foreground hover:text-destructive hover:bg-destructive/10 border border-border transition-colors",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(UserCheck, { className: "h-3 w-3" }),
                      "Demote to User"
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => handleSetRole(user.id, UserRole.Admin),
                    "data-ocid": "promote-user-btn",
                    className: "inline-flex items-center gap-1 px-3 py-1 rounded text-xs font-medium bg-accent/10 text-accent hover:bg-accent/20 border border-accent/20 transition-colors",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-3 w-3" }),
                      "Promote to Admin"
                    ]
                  }
                ) })
              ]
            },
            user.id.toString()
          )) })
        ] }) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Modal,
      {
        isOpen: roomModal !== false,
        onClose: () => setRoomModal(false),
        title: roomModal === "add" ? "Add New Room" : "Edit Room",
        size: "lg",
        children: roomModal !== false && /* @__PURE__ */ jsxRuntimeExports.jsx(
          RoomFormModal,
          {
            editRoom: roomModal === "add" ? null : roomModal,
            onClose: () => setRoomModal(false)
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Modal,
      {
        isOpen: deleteTarget !== null,
        onClose: () => setDeleteTarget(null),
        title: "Delete Room",
        size: "sm",
        children: deleteTarget && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "Are you sure you want to delete",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: deleteTarget.name }),
            "? This action cannot be undone."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 justify-end", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setDeleteTarget(null),
                className: "px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors",
                children: "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: confirmDelete,
                disabled: deleteRoom.isPending,
                "data-ocid": "confirm-delete-btn",
                className: "px-4 py-2 text-sm font-medium bg-destructive text-destructive-foreground rounded-md hover:opacity-90 transition-smooth disabled:opacity-50",
                children: deleteRoom.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "sm", className: "mx-auto" }) : "Delete Room"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
function AdminPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AdminRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(AdminContent, {}) });
}
export {
  AdminPage as default
};
