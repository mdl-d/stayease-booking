import {
  BarChart3,
  Building2,
  CalendarDays,
  CheckCircle2,
  DollarSign,
  Edit2,
  Home,
  PlusCircle,
  Shield,
  Trash2,
  TrendingUp,
  UserCheck,
  Users,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import type { Booking, Room, UserId } from "../backend.d.ts";
import { AdminRoute } from "../components/AdminRoute";
import { Modal } from "../components/ui/Modal";
import { Spinner } from "../components/ui/Spinner";
import {
  AvailabilityBadge,
  BookingStatusBadge,
  RoomTypeBadge,
} from "../components/ui/StatusBadge";
import { useToast } from "../context/ToastContext";
import {
  useAdminAddRoom,
  useAdminAllBookings,
  useAdminAllUsers,
  useAdminDeleteRoom,
  useAdminSeedRooms,
  useAdminSetUserRole,
  useAdminStats,
  useAdminUpdateBookingStatus,
  useAdminUpdateRoom,
} from "../hooks/useAdmin";
import { useAllRooms } from "../hooks/useRooms";
import { BookingStatus, RoomType, UserRole } from "../types";

type TabType = "dashboard" | "rooms" | "bookings" | "users";
type BookingFilter = "All" | BookingStatus;

// ── Room form state ─────────────────────────────────────────────────────────
interface RoomFormState {
  name: string;
  description: string;
  pricePerNight: string;
  capacity: string;
  roomType: RoomType;
  amenities: string;
  imageUrls: string;
  isAvailable: boolean;
}

const emptyRoomForm = (): RoomFormState => ({
  name: "",
  description: "",
  pricePerNight: "",
  capacity: "1",
  roomType: RoomType.Single,
  amenities: "",
  imageUrls: "",
  isAvailable: true,
});

function roomToForm(room: Room): RoomFormState {
  return {
    name: room.name,
    description: room.description,
    pricePerNight: String(room.pricePerNight),
    capacity: String(room.capacity),
    roomType: room.roomType as RoomType,
    amenities: room.amenities.join(", "),
    imageUrls: room.imageUrls.join(", "),
    isAvailable: room.isAvailable,
  };
}

// ── Stat card ────────────────────────────────────────────────────────────────
function StatCard({
  label,
  value,
  icon: Icon,
  colorClass,
  bgClass,
}: {
  label: string;
  value: string;
  icon: typeof BarChart3;
  colorClass: string;
  bgClass: string;
}) {
  return (
    <div className="bg-card border border-border rounded-xl p-5 shadow-subtle flex items-start justify-between gap-4">
      <div>
        <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-1">
          {label}
        </p>
        <p className={`font-display text-3xl font-bold ${colorClass}`}>
          {value}
        </p>
      </div>
      <div className={`rounded-xl p-2.5 ${bgClass}`}>
        <Icon className={`h-5 w-5 ${colorClass}`} />
      </div>
    </div>
  );
}

// ── Room form modal ──────────────────────────────────────────────────────────
function RoomFormModal({
  editRoom,
  onClose,
}: {
  editRoom: Room | null;
  onClose: () => void;
}) {
  const [form, setForm] = useState<RoomFormState>(
    editRoom ? roomToForm(editRoom) : emptyRoomForm(),
  );
  const addRoom = useAdminAddRoom();
  const updateRoom = useAdminUpdateRoom();
  const { showToast } = useToast();

  const set = (field: keyof RoomFormState, value: string | boolean) =>
    setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: form.name.trim(),
      description: form.description.trim(),
      pricePerNight: Number.parseFloat(form.pricePerNight) || 0,
      capacity: BigInt(Number.parseInt(form.capacity, 10) || 1),
      amenities: form.amenities
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      imageUrls: form.imageUrls
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      roomType: form.roomType,
    };
    try {
      if (editRoom) {
        await updateRoom.mutateAsync({
          ...payload,
          id: editRoom.id,
          isAvailable: form.isAvailable,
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
        "error",
      );
    }
  };

  const isPending = addRoom.isPending || updateRoom.isPending;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label
            htmlFor="rf-name"
            className="block text-sm font-medium text-foreground mb-1"
          >
            Room Name
          </label>
          <input
            id="rf-name"
            required
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            className="input-field w-full"
            placeholder="Ocean View Suite"
            data-ocid="room-form-name"
          />
        </div>
        <div className="col-span-2">
          <label
            htmlFor="rf-desc"
            className="block text-sm font-medium text-foreground mb-1"
          >
            Description
          </label>
          <textarea
            id="rf-desc"
            required
            rows={3}
            value={form.description}
            onChange={(e) => set("description", e.target.value)}
            className="input-field w-full resize-none"
            placeholder="Spacious room with panoramic sea views…"
            data-ocid="room-form-description"
          />
        </div>
        <div>
          <label
            htmlFor="rf-price"
            className="block text-sm font-medium text-foreground mb-1"
          >
            Price / Night ($)
          </label>
          <input
            id="rf-price"
            required
            type="number"
            min="1"
            step="0.01"
            value={form.pricePerNight}
            onChange={(e) => set("pricePerNight", e.target.value)}
            className="input-field w-full"
            placeholder="150"
            data-ocid="room-form-price"
          />
        </div>
        <div>
          <label
            htmlFor="rf-capacity"
            className="block text-sm font-medium text-foreground mb-1"
          >
            Capacity (guests)
          </label>
          <input
            id="rf-capacity"
            required
            type="number"
            min="1"
            max="20"
            value={form.capacity}
            onChange={(e) => set("capacity", e.target.value)}
            className="input-field w-full"
            placeholder="2"
            data-ocid="room-form-capacity"
          />
        </div>
        <div>
          <label
            htmlFor="rf-type"
            className="block text-sm font-medium text-foreground mb-1"
          >
            Room Type
          </label>
          <select
            id="rf-type"
            value={form.roomType}
            onChange={(e) => set("roomType", e.target.value)}
            className="input-field w-full"
            data-ocid="room-form-type"
          >
            {Object.values(RoomType).map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end pb-2">
          <label
            htmlFor="rf-available"
            className="flex items-center gap-2 cursor-pointer select-none"
          >
            <input
              id="rf-available"
              type="checkbox"
              checked={form.isAvailable}
              onChange={(e) => set("isAvailable", e.target.checked)}
              className="h-4 w-4 rounded border-border text-primary"
              data-ocid="room-form-available"
            />
            <span className="text-sm font-medium text-foreground">
              Available for booking
            </span>
          </label>
        </div>
        <div className="col-span-2">
          <label
            htmlFor="rf-amenities"
            className="block text-sm font-medium text-foreground mb-1"
          >
            Amenities{" "}
            <span className="font-normal text-muted-foreground">
              (comma-separated)
            </span>
          </label>
          <input
            id="rf-amenities"
            value={form.amenities}
            onChange={(e) => set("amenities", e.target.value)}
            className="input-field w-full"
            placeholder="WiFi, AC, Pool, Free Parking"
            data-ocid="room-form-amenities"
          />
        </div>
        <div className="col-span-2">
          <label
            htmlFor="rf-images"
            className="block text-sm font-medium text-foreground mb-1"
          >
            Image URLs{" "}
            <span className="font-normal text-muted-foreground">
              (comma-separated)
            </span>
          </label>
          <input
            id="rf-images"
            value={form.imageUrls}
            onChange={(e) => set("imageUrls", e.target.value)}
            className="input-field w-full"
            placeholder="https://example.com/room1.jpg, https://…"
            data-ocid="room-form-images"
          />
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 pt-2 border-t border-border">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="btn-primary disabled:opacity-50"
          data-ocid="room-form-submit"
        >
          {isPending ? (
            <Spinner size="sm" className="mx-auto" />
          ) : editRoom ? (
            "Save Changes"
          ) : (
            "Add Room"
          )}
        </button>
      </div>
    </form>
  );
}

// ── Admin content ────────────────────────────────────────────────────────────
function AdminContent() {
  const [tab, setTab] = useState<TabType>("dashboard");
  const [bookingFilter, setBookingFilter] = useState<BookingFilter>("All");
  const [roomModal, setRoomModal] = useState<false | "add" | Room>(false);
  const [deleteTarget, setDeleteTarget] = useState<Room | null>(null);

  const { data: stats, isLoading: statsLoading } = useAdminStats();
  const { data: bookings, isLoading: bookingsLoading } = useAdminAllBookings();
  const { data: users, isLoading: usersLoading } = useAdminAllUsers();
  const { data: rooms, isLoading: roomsLoading } = useAllRooms();

  const seedRooms = useAdminSeedRooms();
  const updateStatus = useAdminUpdateBookingStatus();
  const deleteRoom = useAdminDeleteRoom();
  const setUserRole = useAdminSetUserRole();
  const { showToast } = useToast();

  const tabs: { key: TabType; label: string; icon: typeof BarChart3 }[] = [
    { key: "dashboard", label: "Dashboard", icon: BarChart3 },
    { key: "rooms", label: "Rooms", icon: Home },
    { key: "bookings", label: "Bookings", icon: CalendarDays },
    { key: "users", label: "Users", icon: Users },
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

  const handleBookingStatus = async (
    bookingId: string,
    status: BookingStatus,
  ) => {
    try {
      await updateStatus.mutateAsync({ bookingId, status });
      showToast("Booking status updated.", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Update failed", "error");
    }
  };

  const handleSetRole = async (userId: UserId, role: UserRole) => {
    try {
      await setUserRole.mutateAsync({ userId, role });
      showToast("User role updated.", "success");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Update failed", "error");
    }
  };

  const filteredBookings = (bookings ?? []).filter((b: Booking) =>
    bookingFilter === "All" ? true : b.status === bookingFilter,
  );

  const recentBookings = [...(bookings ?? [])]
    .sort((a, b) => Number(b.createdAt) - Number(a.createdAt))
    .slice(0, 10);

  const formatDate = (ts: bigint | number) =>
    new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  const truncate = (str: string, len = 16) =>
    str.length > len ? `${str.slice(0, len)}…` : str;

  return (
    <div className="flex min-h-screen bg-muted/20">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-56 bg-card border-r border-border py-8 px-4 gap-1 shrink-0">
        <div className="flex items-center gap-2 px-3 mb-6">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
            <Shield className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="font-display font-semibold text-foreground text-sm">
            Admin Panel
          </span>
        </div>
        {tabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            data-ocid={`admin-tab-${key}`}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth w-full text-left ${
              tab === key
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
          </button>
        ))}
      </aside>

      {/* Mobile tabs */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border flex z-40">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`flex-1 flex flex-col items-center gap-1 py-3 text-xs font-medium transition-colors ${
              tab === key ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Main content */}
      <main className="flex-1 p-6 pb-24 md:pb-6 overflow-x-auto">
        {/* ── Dashboard ─────────────────────────────────────────────────── */}
        {tab === "dashboard" && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h1 className="font-display text-2xl font-bold text-foreground">
                Dashboard Overview
              </h1>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setRoomModal("add")}
                  data-ocid="add-room-btn"
                  className="btn-primary text-sm flex items-center gap-1.5"
                >
                  <PlusCircle className="h-4 w-4" />
                  Add Room
                </button>
                <button
                  type="button"
                  onClick={handleSeed}
                  disabled={seedRooms.isPending}
                  data-ocid="seed-rooms-btn"
                  className="btn-accent text-sm flex items-center gap-1.5 disabled:opacity-50"
                >
                  {seedRooms.isPending ? (
                    <Spinner size="sm" />
                  ) : (
                    <Building2 className="h-4 w-4" />
                  )}
                  Seed Demo Rooms
                </button>
              </div>
            </div>

            {/* Stats */}
            {statsLoading ? (
              <Spinner size="lg" className="mx-auto block" />
            ) : stats ? (
              <div className="grid grid-cols-2 xl:grid-cols-5 gap-4">
                <StatCard
                  label="Total Bookings"
                  value={String(stats.totalBookings)}
                  icon={CalendarDays}
                  colorClass="text-primary"
                  bgClass="bg-primary/10"
                />
                <StatCard
                  label="Active Rooms"
                  value={String(stats.activeRooms ?? (rooms ?? []).length)}
                  icon={Home}
                  colorClass="text-green-600"
                  bgClass="bg-green-50"
                />
                <StatCard
                  label="Available"
                  value={String(stats.availableRooms)}
                  icon={CheckCircle2}
                  colorClass="text-teal-600"
                  bgClass="bg-teal-50"
                />
                <StatCard
                  label="Total Users"
                  value={String(stats.totalUsers)}
                  icon={Users}
                  colorClass="text-purple-600"
                  bgClass="bg-purple-50"
                />
                <StatCard
                  label="Revenue"
                  value={`$${stats.revenue.toFixed(0)}`}
                  icon={DollarSign}
                  colorClass="text-accent"
                  bgClass="bg-accent/10"
                />
              </div>
            ) : null}

            {/* Recent bookings */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
                <h2 className="font-medium text-foreground">Recent Bookings</h2>
                <span className="text-xs text-muted-foreground ml-auto">
                  Last 10
                </span>
              </div>
              {bookingsLoading ? (
                <Spinner size="md" className="block mx-auto mt-4" />
              ) : recentBookings.length === 0 ? (
                <div className="bg-card border border-border rounded-xl p-8 text-center text-muted-foreground text-sm">
                  No bookings yet
                </div>
              ) : (
                <div className="bg-card border border-border rounded-xl overflow-hidden shadow-subtle">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="bg-muted/30 border-b border-border">
                        <tr>
                          <th className="text-left px-4 py-3 font-medium text-foreground">
                            Confirmation
                          </th>
                          <th className="text-left px-4 py-3 font-medium text-foreground">
                            Room
                          </th>
                          <th className="text-left px-4 py-3 font-medium text-foreground hidden lg:table-cell">
                            Guest
                          </th>
                          <th className="text-left px-4 py-3 font-medium text-foreground hidden md:table-cell">
                            Check-in
                          </th>
                          <th className="text-left px-4 py-3 font-medium text-foreground hidden md:table-cell">
                            Check-out
                          </th>
                          <th className="text-left px-4 py-3 font-medium text-foreground">
                            Status
                          </th>
                          <th className="text-right px-4 py-3 font-medium text-foreground">
                            Total
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {recentBookings.map((b: Booking) => (
                          <tr
                            key={b.id}
                            data-ocid="dashboard-booking-row"
                            className="hover:bg-muted/20 transition-colors"
                          >
                            <td className="px-4 py-3 font-mono text-xs text-foreground">
                              {b.confirmationNumber}
                            </td>
                            <td className="px-4 py-3 text-foreground max-w-[120px] truncate">
                              {b.roomId}
                            </td>
                            <td className="px-4 py-3 text-muted-foreground font-mono text-xs hidden lg:table-cell">
                              {truncate(b.userId.toString())}
                            </td>
                            <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                              {formatDate(b.checkIn)}
                            </td>
                            <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                              {formatDate(b.checkOut)}
                            </td>
                            <td className="px-4 py-3">
                              <BookingStatusBadge status={b.status} />
                            </td>
                            <td className="px-4 py-3 text-right font-medium text-foreground">
                              ${b.totalPrice.toFixed(2)}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ── Rooms ─────────────────────────────────────────────────────── */}
        {tab === "rooms" && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h1 className="font-display text-2xl font-bold text-foreground">
                Rooms Management
              </h1>
              <button
                type="button"
                onClick={() => setRoomModal("add")}
                data-ocid="add-room-top-btn"
                className="btn-primary text-sm flex items-center gap-1.5"
              >
                <PlusCircle className="h-4 w-4" />
                Add New Room
              </button>
            </div>

            {roomsLoading ? (
              <Spinner size="lg" className="mx-auto block mt-8" />
            ) : (rooms ?? []).length === 0 ? (
              <div
                className="bg-card border border-border rounded-xl p-12 text-center"
                data-ocid="rooms-empty-state"
              >
                <Home className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                <p className="font-medium text-foreground">No rooms yet</p>
                <p className="text-sm text-muted-foreground mt-1 mb-4">
                  Add your first room or seed demo data
                </p>
                <button
                  type="button"
                  onClick={() => setRoomModal("add")}
                  className="btn-primary text-sm"
                >
                  Add Room
                </button>
              </div>
            ) : (
              <div className="bg-card border border-border rounded-xl overflow-hidden shadow-subtle">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/30 border-b border-border">
                      <tr>
                        <th className="text-left px-4 py-3 font-medium text-foreground">
                          Room Name
                        </th>
                        <th className="text-left px-4 py-3 font-medium text-foreground">
                          Type
                        </th>
                        <th className="text-right px-4 py-3 font-medium text-foreground">
                          Price/Night
                        </th>
                        <th className="text-right px-4 py-3 font-medium text-foreground hidden sm:table-cell">
                          Capacity
                        </th>
                        <th className="text-left px-4 py-3 font-medium text-foreground">
                          Status
                        </th>
                        <th className="px-4 py-3 text-right font-medium text-foreground">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {(rooms ?? []).map((room: Room) => (
                        <tr
                          key={room.id}
                          data-ocid="admin-room-row"
                          className="hover:bg-muted/20 transition-colors"
                        >
                          <td className="px-4 py-3 font-medium text-foreground">
                            {room.name}
                          </td>
                          <td className="px-4 py-3">
                            <RoomTypeBadge roomType={room.roomType} />
                          </td>
                          <td className="px-4 py-3 text-right text-foreground font-medium">
                            ${room.pricePerNight}
                          </td>
                          <td className="px-4 py-3 text-right text-muted-foreground hidden sm:table-cell">
                            {String(room.capacity)} guests
                          </td>
                          <td className="px-4 py-3">
                            <AvailabilityBadge isAvailable={room.isAvailable} />
                          </td>
                          <td className="px-4 py-3 text-right">
                            <div className="flex items-center justify-end gap-1">
                              <button
                                type="button"
                                onClick={() => setRoomModal(room)}
                                aria-label={`Edit ${room.name}`}
                                data-ocid="admin-edit-room"
                                className="p-1.5 rounded-md text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                              >
                                <Edit2 className="h-4 w-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setDeleteTarget(room)}
                                aria-label={`Delete ${room.name}`}
                                data-ocid="admin-delete-room"
                                className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── Bookings ──────────────────────────────────────────────────── */}
        {tab === "bookings" && (
          <div className="space-y-5">
            <h1 className="font-display text-2xl font-bold text-foreground">
              Bookings Management
            </h1>

            {/* Filter tabs */}
            <div className="flex gap-1 border-b border-border" role="tablist">
              {(
                ["All", ...Object.values(BookingStatus)] as BookingFilter[]
              ).map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={bookingFilter === f}
                  onClick={() => setBookingFilter(f)}
                  data-ocid={`booking-filter-${f.toLowerCase()}`}
                  className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
                    bookingFilter === f
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f}
                  {f !== "All" && (
                    <span className="ml-1.5 text-xs">
                      (
                      {
                        (bookings ?? []).filter((b: Booking) => b.status === f)
                          .length
                      }
                      )
                    </span>
                  )}
                </button>
              ))}
            </div>

            {bookingsLoading ? (
              <Spinner size="lg" className="mx-auto block mt-8" />
            ) : filteredBookings.length === 0 ? (
              <div
                className="bg-card border border-border rounded-xl p-12 text-center"
                data-ocid="bookings-empty-state"
              >
                <CalendarDays className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                <p className="font-medium text-foreground">No bookings found</p>
                <p className="text-sm text-muted-foreground mt-1">
                  {bookingFilter === "All"
                    ? "No bookings have been made yet"
                    : `No ${bookingFilter.toLowerCase()} bookings`}
                </p>
              </div>
            ) : (
              <div className="bg-card border border-border rounded-xl overflow-hidden shadow-subtle">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/30 border-b border-border">
                      <tr>
                        <th className="text-left px-4 py-3 font-medium text-foreground">
                          Confirmation
                        </th>
                        <th className="text-left px-4 py-3 font-medium text-foreground">
                          Room
                        </th>
                        <th className="text-left px-4 py-3 font-medium text-foreground hidden lg:table-cell">
                          Guest Principal
                        </th>
                        <th className="text-left px-4 py-3 font-medium text-foreground hidden md:table-cell">
                          Check-in
                        </th>
                        <th className="text-left px-4 py-3 font-medium text-foreground hidden md:table-cell">
                          Check-out
                        </th>
                        <th className="text-right px-4 py-3 font-medium text-foreground">
                          Total
                        </th>
                        <th className="text-left px-4 py-3 font-medium text-foreground">
                          Status
                        </th>
                        <th className="text-left px-4 py-3 font-medium text-foreground">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {filteredBookings.map((b: Booking) => (
                        <tr
                          key={b.id}
                          data-ocid="admin-booking-row"
                          className="hover:bg-muted/20 transition-colors"
                        >
                          <td className="px-4 py-3 font-mono text-xs text-foreground">
                            {b.confirmationNumber}
                          </td>
                          <td className="px-4 py-3 text-foreground max-w-[120px] truncate">
                            {b.roomId}
                          </td>
                          <td className="px-4 py-3 font-mono text-xs text-muted-foreground hidden lg:table-cell">
                            {truncate(b.userId.toString(), 20)}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                            {formatDate(b.checkIn)}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                            {formatDate(b.checkOut)}
                          </td>
                          <td className="px-4 py-3 text-right font-medium text-foreground">
                            ${b.totalPrice.toFixed(2)}
                          </td>
                          <td className="px-4 py-3">
                            <BookingStatusBadge status={b.status} />
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              {b.status === BookingStatus.Pending && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleBookingStatus(
                                      b.id,
                                      BookingStatus.Confirmed,
                                    )
                                  }
                                  data-ocid="booking-confirm-btn"
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-700 hover:bg-blue-200 transition-colors"
                                >
                                  <CheckCircle2 className="h-3 w-3" />
                                  Confirm
                                </button>
                              )}
                              {(b.status === BookingStatus.Pending ||
                                b.status === BookingStatus.Confirmed) && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleBookingStatus(
                                      b.id,
                                      BookingStatus.Paid,
                                    )
                                  }
                                  data-ocid="booking-paid-btn"
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-green-100 text-green-700 hover:bg-green-200 transition-colors"
                                >
                                  <DollarSign className="h-3 w-3" />
                                  Mark Paid
                                </button>
                              )}
                              {b.status !== BookingStatus.Cancelled &&
                                b.status !== BookingStatus.Paid && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleBookingStatus(
                                        b.id,
                                        BookingStatus.Cancelled,
                                      )
                                    }
                                    data-ocid="booking-cancel-btn"
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-red-100 text-red-700 hover:bg-red-200 transition-colors"
                                  >
                                    <XCircle className="h-3 w-3" />
                                    Cancel
                                  </button>
                                )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── Users ─────────────────────────────────────────────────────── */}
        {tab === "users" && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <h1 className="font-display text-2xl font-bold text-foreground">
                Users Management
              </h1>
              {!usersLoading && (
                <span className="bg-muted text-muted-foreground text-xs font-medium px-2.5 py-1 rounded-full">
                  {(users ?? []).length} total
                </span>
              )}
            </div>

            {usersLoading ? (
              <Spinner size="lg" className="mx-auto block mt-8" />
            ) : (users ?? []).length === 0 ? (
              <div
                className="bg-card border border-border rounded-xl p-12 text-center"
                data-ocid="users-empty-state"
              >
                <Users className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                <p className="font-medium text-foreground">
                  No registered users
                </p>
              </div>
            ) : (
              <div className="bg-card border border-border rounded-xl overflow-hidden shadow-subtle">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-muted/30 border-b border-border">
                      <tr>
                        <th className="text-left px-4 py-3 font-medium text-foreground">
                          Principal
                        </th>
                        <th className="text-left px-4 py-3 font-medium text-foreground">
                          Full Name
                        </th>
                        <th className="text-left px-4 py-3 font-medium text-foreground hidden md:table-cell">
                          Email
                        </th>
                        <th className="text-left px-4 py-3 font-medium text-foreground">
                          Role
                        </th>
                        <th className="text-left px-4 py-3 font-medium text-foreground hidden lg:table-cell">
                          Joined
                        </th>
                        <th className="text-left px-4 py-3 font-medium text-foreground">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {(users ?? []).map((user) => (
                        <tr
                          key={user.id.toString()}
                          data-ocid="admin-user-row"
                          className="hover:bg-muted/20 transition-colors"
                        >
                          <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                            {truncate(user.id.toString(), 18)}
                          </td>
                          <td className="px-4 py-3 font-medium text-foreground">
                            {user.fullName}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                            {user.email}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                                user.role === UserRole.Admin
                                  ? "bg-accent/10 text-accent border-accent/20"
                                  : "bg-muted text-muted-foreground border-border"
                              }`}
                            >
                              {user.role === UserRole.Admin && (
                                <Shield className="h-3 w-3" />
                              )}
                              {user.role}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-muted-foreground text-xs hidden lg:table-cell">
                            {user.createdAt ? formatDate(user.createdAt) : "—"}
                          </td>
                          <td className="px-4 py-3">
                            {user.role === UserRole.Admin ? (
                              <button
                                type="button"
                                onClick={() =>
                                  handleSetRole(user.id, UserRole.User)
                                }
                                data-ocid="demote-user-btn"
                                className="inline-flex items-center gap-1 px-3 py-1 rounded text-xs font-medium bg-muted text-muted-foreground hover:text-destructive hover:bg-destructive/10 border border-border transition-colors"
                              >
                                <UserCheck className="h-3 w-3" />
                                Demote to User
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  handleSetRole(user.id, UserRole.Admin)
                                }
                                data-ocid="promote-user-btn"
                                className="inline-flex items-center gap-1 px-3 py-1 rounded text-xs font-medium bg-accent/10 text-accent hover:bg-accent/20 border border-accent/20 transition-colors"
                              >
                                <Shield className="h-3 w-3" />
                                Promote to Admin
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Room add/edit modal */}
      <Modal
        isOpen={roomModal !== false}
        onClose={() => setRoomModal(false)}
        title={roomModal === "add" ? "Add New Room" : "Edit Room"}
        size="lg"
      >
        {roomModal !== false && (
          <RoomFormModal
            editRoom={roomModal === "add" ? null : roomModal}
            onClose={() => setRoomModal(false)}
          />
        )}
      </Modal>

      {/* Delete confirmation modal */}
      <Modal
        isOpen={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        title="Delete Room"
        size="sm"
      >
        {deleteTarget && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Are you sure you want to delete{" "}
              <span className="font-semibold text-foreground">
                {deleteTarget.name}
              </span>
              ? This action cannot be undone.
            </p>
            <div className="flex gap-3 justify-end">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                disabled={deleteRoom.isPending}
                data-ocid="confirm-delete-btn"
                className="px-4 py-2 text-sm font-medium bg-destructive text-destructive-foreground rounded-md hover:opacity-90 transition-smooth disabled:opacity-50"
              >
                {deleteRoom.isPending ? (
                  <Spinner size="sm" className="mx-auto" />
                ) : (
                  "Delete Room"
                )}
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

// ── Page export ──────────────────────────────────────────────────────────────
export default function AdminPage() {
  return (
    <AdminRoute>
      <AdminContent />
    </AdminRoute>
  );
}
