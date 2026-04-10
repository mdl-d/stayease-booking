import { Link } from "@tanstack/react-router";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  CreditCard,
  KeyRound,
  Mail,
  Phone,
  Shield,
  User,
  Users,
  XCircle,
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { Layout } from "../components/Layout";
import { ProtectedRoute } from "../components/ProtectedRoute";
import { Modal } from "../components/ui/Modal";
import { Spinner } from "../components/ui/Spinner";
import { BookingStatusBadge } from "../components/ui/StatusBadge";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { useBackend } from "../hooks/useBackend";
import { useCancelBooking, useMyBookings } from "../hooks/useBookings";
import { useRoomById } from "../hooks/useRooms";
import { BookingStatus } from "../types";
import type { Booking } from "../types";

/* ─── Filter type ─────────────────────────────────────────────── */
type StatusFilter = "All" | "Confirmed" | "Pending" | "Cancelled" | "Paid";
const STATUS_FILTERS: StatusFilter[] = [
  "All",
  "Confirmed",
  "Pending",
  "Cancelled",
  "Paid",
];

/* ─── Helpers ─────────────────────────────────────────────────── */
function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function isCancellable(booking: Booking): boolean {
  if (
    booking.status === BookingStatus.Cancelled ||
    booking.status === BookingStatus.Paid
  )
    return false;
  const checkInMs = Number(booking.checkIn) / 1_000_000;
  const hoursUntilCheckIn = (checkInMs - Date.now()) / (1000 * 60 * 60);
  return hoursUntilCheckIn >= 48;
}

function truncatePrincipal(p: string): string {
  if (p.length <= 16) return p;
  return `${p.slice(0, 8)}...${p.slice(-6)}`;
}

/* ─── Stat Card ───────────────────────────────────────────────── */
function StatCard({
  icon,
  label,
  value,
  colorClass,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  colorClass: string;
}) {
  return (
    <div className="bg-card border border-border rounded-xl p-4 flex items-center gap-4 shadow-sm">
      <div
        className={`w-10 h-10 rounded-lg flex items-center justify-center ${colorClass}`}
      >
        {icon}
      </div>
      <div>
        <p className="text-2xl font-display font-bold text-foreground">
          {value}
        </p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

/* ─── Room Name Resolver ──────────────────────────────────────── */
function RoomName({ roomId }: { roomId: string }) {
  const { data: room, isLoading } = useRoomById(roomId);
  if (isLoading)
    return <span className="text-muted-foreground italic">Loading…</span>;
  return (
    <span className="text-primary font-semibold">{room?.name ?? roomId}</span>
  );
}

/* ─── Booking Card ────────────────────────────────────────────── */
function BookingCard({
  booking,
  onCancelRequest,
  isCancelling,
}: {
  booking: Booking;
  onCancelRequest: (id: string) => void;
  isCancelling: boolean;
}) {
  const checkIn = formatDate(booking.checkIn);
  const checkOut = formatDate(booking.checkOut);
  const cancellable = isCancellable(booking);

  return (
    <div
      data-ocid="booking-row"
      className="bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-smooth flex flex-col sm:flex-row sm:items-start justify-between gap-4"
    >
      <div className="flex-1 space-y-2 min-w-0">
        {/* Room name + confirmation */}
        <div className="flex flex-wrap items-center gap-2">
          <BookingStatusBadge status={booking.status} />
          <span className="text-xs text-muted-foreground font-mono">
            #{booking.confirmationNumber}
          </span>
        </div>

        {/* Room name */}
        <p className="text-sm font-medium text-foreground truncate">
          Room: <RoomName roomId={booking.roomId} />
        </p>

        {/* Dates */}
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5 text-primary" />
            Check-in:{" "}
            <strong className="text-foreground ml-1">{checkIn}</strong>
          </span>
          <span className="flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5 text-primary" />
            Check-out:{" "}
            <strong className="text-foreground ml-1">{checkOut}</strong>
          </span>
        </div>

        {/* Guests + price */}
        <div className="flex flex-wrap gap-4 text-sm">
          <span className="flex items-center gap-1 text-muted-foreground">
            <Users className="h-3.5 w-3.5" />
            {Number(booking.guestCount)}{" "}
            {Number(booking.guestCount) === 1 ? "guest" : "guests"}
          </span>
          <span className="flex items-center gap-1 font-semibold text-foreground">
            <CreditCard className="h-3.5 w-3.5 text-accent" />$
            {booking.totalPrice.toFixed(2)} total
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {booking.status === BookingStatus.Pending && (
          <a
            href={`/booking/confirm?bookingId=${booking.id}`}
            className="btn-accent text-sm px-4 py-2 rounded-md"
            data-ocid="pay-now-btn"
          >
            Pay Now
          </a>
        )}
        <button
          type="button"
          onClick={() => onCancelRequest(booking.id)}
          disabled={!cancellable || isCancelling}
          data-ocid="cancel-booking-btn"
          title={
            !cancellable
              ? booking.status === BookingStatus.Cancelled
                ? "Already cancelled"
                : booking.status === BookingStatus.Paid
                  ? "Paid bookings cannot be cancelled"
                  : "Cannot cancel within 48 hours of check-in"
              : "Cancel this booking"
          }
          className="px-4 py-2 text-sm text-destructive border border-destructive/30 rounded-md hover:bg-destructive/5 transition-smooth disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

/* ─── My Bookings Tab ─────────────────────────────────────────── */
function MyBookingsTab() {
  const { currentUser } = useAuth();
  const { data: bookings, isLoading } = useMyBookings(!!currentUser);
  const cancelBooking = useCancelBooking();
  const { showToast } = useToast();

  const [filter, setFilter] = useState<StatusFilter>("All");
  const [cancelTarget, setCancelTarget] = useState<string | null>(null);

  const stats = useMemo(() => {
    if (!bookings) return { total: 0, confirmed: 0, cancelled: 0 };
    return {
      total: bookings.length,
      confirmed: bookings.filter(
        (b) =>
          b.status === BookingStatus.Confirmed ||
          b.status === BookingStatus.Paid,
      ).length,
      cancelled: bookings.filter((b) => b.status === BookingStatus.Cancelled)
        .length,
    };
  }, [bookings]);

  const filtered = useMemo(() => {
    if (!bookings) return [];
    if (filter === "All") return bookings;
    return bookings.filter((b) => b.status === filter);
  }, [bookings, filter]);

  const handleCancelConfirm = async () => {
    if (!cancelTarget) return;
    try {
      await cancelBooking.mutateAsync(cancelTarget);
      showToast("Booking cancelled successfully.", "info");
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Cancellation failed.",
        "error",
      );
    } finally {
      setCancelTarget(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          icon={<CalendarDays className="h-5 w-5 text-primary" />}
          label="Total Bookings"
          value={stats.total}
          colorClass="bg-primary/10"
        />
        <StatCard
          icon={<CheckCircle2 className="h-5 w-5 text-green-600" />}
          label="Confirmed / Paid"
          value={stats.confirmed}
          colorClass="bg-green-50"
        />
        <StatCard
          icon={<XCircle className="h-5 w-5 text-destructive" />}
          label="Cancelled"
          value={stats.cancelled}
          colorClass="bg-destructive/10"
        />
      </div>

      {/* Filter bar */}
      <div className="flex flex-wrap gap-2" data-ocid="booking-filter-bar">
        {STATUS_FILTERS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setFilter(s)}
            data-ocid={`filter-${s.toLowerCase()}`}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-smooth ${
              filter === s
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Bookings list */}
      {isLoading ? (
        <div className="flex justify-center py-14">
          <Spinner size="lg" />
        </div>
      ) : filtered.length === 0 ? (
        <div
          data-ocid="bookings-empty-state"
          className="bg-muted/30 border border-border rounded-xl p-12 text-center"
        >
          <CalendarDays className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-40" />
          <h3 className="font-display font-semibold text-foreground text-xl mb-2">
            {filter === "All" ? "No bookings yet" : `No ${filter} bookings`}
          </h3>
          <p className="text-muted-foreground mb-6">
            {filter === "All"
              ? "Start by browsing our rooms and make your first booking."
              : `You have no ${filter.toLowerCase()} bookings to show.`}
          </p>
          {filter === "All" && (
            <Link
              to="/rooms"
              data-ocid="browse-rooms-cta"
              className="btn-accent inline-block px-6 py-2.5 rounded-md"
            >
              Browse Rooms
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onCancelRequest={(id) => setCancelTarget(id)}
              isCancelling={cancelBooking.isPending}
            />
          ))}
        </div>
      )}

      {/* Cancel confirmation modal */}
      <Modal
        isOpen={!!cancelTarget}
        onClose={() => setCancelTarget(null)}
        title="Cancel Booking"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-muted-foreground text-sm">
            Are you sure you want to cancel this booking? This action cannot be
            undone.
          </p>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setCancelTarget(null)}
              className="px-4 py-2 text-sm border border-border rounded-md hover:bg-muted transition-smooth"
              data-ocid="cancel-modal-dismiss"
            >
              Keep Booking
            </button>
            <button
              type="button"
              onClick={handleCancelConfirm}
              disabled={cancelBooking.isPending}
              data-ocid="cancel-modal-confirm"
              className="px-4 py-2 text-sm bg-destructive text-destructive-foreground rounded-md hover:opacity-90 transition-smooth disabled:opacity-50"
            >
              {cancelBooking.isPending ? "Cancelling…" : "Yes, Cancel"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

/* ─── My Profile Tab ──────────────────────────────────────────── */
function MyProfileTab() {
  const { currentUser, refreshProfile } = useAuth();
  const { showToast } = useToast();
  const { actor } = useBackend();

  const [profileForm, setProfileForm] = useState({
    fullName: currentUser?.fullName ?? "",
    email: currentUser?.email ?? "",
    phone: currentUser?.phone ?? "",
  });
  const [pwForm, setPwForm] = useState({
    current: "",
    next: "",
    confirm: "",
  });
  const [profileSaving, setProfileSaving] = useState(false);

  const handleProfileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const { name, value } = e.target;
      setProfileForm((prev) => ({ ...prev, [name]: value }));
    },
    [],
  );

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!actor) return;
    setProfileSaving(true);
    try {
      const result = await actor.updateMyProfile(
        profileForm.fullName,
        profileForm.phone,
        profileForm.email,
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      await refreshProfile();
      showToast("Profile updated successfully.", "success");
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to update profile.",
        "error",
      );
    } finally {
      setProfileSaving(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pwForm.next !== pwForm.confirm) {
      showToast("New passwords do not match.", "error");
      return;
    }
    showToast("Password change is not supported via this interface.", "info");
  };

  const memberSince = currentUser?.createdAt
    ? new Date(Number(currentUser.createdAt) / 1_000_000).toLocaleDateString(
        "en-US",
        { month: "long", year: "numeric" },
      )
    : "—";

  const principalStr = currentUser?.id?.toString() ?? "—";

  return (
    <div className="space-y-8">
      {/* Profile form */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="font-display font-semibold text-foreground text-base mb-5 flex items-center gap-2">
          <User className="h-4 w-4 text-primary" />
          Personal Information
        </h3>
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label
                htmlFor="fullName"
                className="text-sm font-medium text-foreground"
              >
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={profileForm.fullName}
                  onChange={handleProfileChange}
                  className="input-field w-full pl-9"
                  placeholder="Your full name"
                  data-ocid="profile-fullname-input"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label
                htmlFor="email"
                className="text-sm font-medium text-foreground"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={profileForm.email}
                  onChange={handleProfileChange}
                  className="input-field w-full pl-9"
                  placeholder="your@email.com"
                  data-ocid="profile-email-input"
                />
              </div>
            </div>
          </div>
          <div className="space-y-1 sm:max-w-sm">
            <label
              htmlFor="phone"
              className="text-sm font-medium text-foreground"
            >
              Phone Number
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                id="phone"
                name="phone"
                type="tel"
                value={profileForm.phone}
                onChange={handleProfileChange}
                className="input-field w-full pl-9"
                placeholder="+1 (555) 000-0000"
                data-ocid="profile-phone-input"
              />
            </div>
          </div>
          <div className="pt-1">
            <button
              type="submit"
              disabled={profileSaving}
              data-ocid="save-profile-btn"
              className="btn-primary px-6 py-2 disabled:opacity-50"
            >
              {profileSaving ? "Saving…" : "Save Changes"}
            </button>
          </div>
        </form>
      </div>

      {/* Change password */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="font-display font-semibold text-foreground text-base mb-5 flex items-center gap-2">
          <KeyRound className="h-4 w-4 text-primary" />
          Change Password
        </h3>
        <form onSubmit={handleUpdatePassword} className="space-y-4 max-w-md">
          <div className="space-y-1">
            <label
              htmlFor="currentPw"
              className="text-sm font-medium text-foreground"
            >
              Current Password
            </label>
            <input
              id="currentPw"
              type="password"
              value={pwForm.current}
              onChange={(e) =>
                setPwForm((p) => ({ ...p, current: e.target.value }))
              }
              className="input-field w-full"
              placeholder="••••••••"
              data-ocid="current-password-input"
            />
          </div>
          <div className="space-y-1">
            <label
              htmlFor="newPw"
              className="text-sm font-medium text-foreground"
            >
              New Password
            </label>
            <input
              id="newPw"
              type="password"
              value={pwForm.next}
              onChange={(e) =>
                setPwForm((p) => ({ ...p, next: e.target.value }))
              }
              className="input-field w-full"
              placeholder="••••••••"
              data-ocid="new-password-input"
            />
          </div>
          <div className="space-y-1">
            <label
              htmlFor="confirmPw"
              className="text-sm font-medium text-foreground"
            >
              Confirm New Password
            </label>
            <input
              id="confirmPw"
              type="password"
              value={pwForm.confirm}
              onChange={(e) =>
                setPwForm((p) => ({ ...p, confirm: e.target.value }))
              }
              className="input-field w-full"
              placeholder="••••••••"
              data-ocid="confirm-password-input"
            />
          </div>
          <button
            type="submit"
            data-ocid="update-password-btn"
            className="btn-primary px-6 py-2"
          >
            Update Password
          </button>
        </form>
      </div>

      {/* Account info */}
      <div className="bg-muted/30 border border-border rounded-xl p-6">
        <h3 className="font-display font-semibold text-foreground text-base mb-4 flex items-center gap-2">
          <Shield className="h-4 w-4 text-primary" />
          Account Information
        </h3>
        <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div>
            <dt className="text-muted-foreground mb-0.5 flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> Member Since
            </dt>
            <dd className="font-medium text-foreground">{memberSince}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground mb-0.5">Role</dt>
            <dd>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                {currentUser?.role ?? "—"}
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground mb-0.5">Principal ID</dt>
            <dd
              className="font-mono text-xs text-foreground truncate"
              title={principalStr}
            >
              {truncatePrincipal(principalStr)}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}

/* ─── Dashboard Content ───────────────────────────────────────── */
type Tab = "bookings" | "profile";

function DashboardContent() {
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState<Tab>("bookings");

  const firstName = currentUser?.fullName?.split(" ")[0] ?? "there";

  return (
    <div className="max-w-4xl mx-auto">
      {/* Welcome banner */}
      <div className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl px-6 py-8 mb-8 text-primary-foreground shadow-md">
        <p className="text-sm font-medium opacity-80 mb-1">
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </p>
        <h1 className="font-display text-3xl font-bold">
          Welcome back, {firstName}! 👋
        </h1>
        <p className="mt-1 opacity-80 text-sm">
          Manage your bookings and profile settings here.
        </p>
      </div>

      {/* Tabs */}
      <div
        className="flex gap-1 bg-muted/40 p-1 rounded-xl mb-8 w-fit"
        role="tablist"
        data-ocid="dashboard-tabs"
      >
        {(
          [
            { id: "bookings", label: "My Bookings", icon: CalendarDays },
            { id: "profile", label: "My Profile", icon: User },
          ] as const
        ).map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={activeTab === id}
            onClick={() => setActiveTab(id)}
            data-ocid={`tab-${id}`}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-smooth ${
              activeTab === id
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Tab panels */}
      {activeTab === "bookings" ? <MyBookingsTab /> : <MyProfileTab />}
    </div>
  );
}

/* ─── Page export ─────────────────────────────────────────────── */
export default function DashboardPage() {
  return (
    <Layout>
      <ProtectedRoute>
        <DashboardContent />
      </ProtectedRoute>
    </Layout>
  );
}
