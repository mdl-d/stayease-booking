import { j as jsxRuntimeExports, e as useAuth, r as reactExports, d as useToast, B as BookingStatus, S as Spinner, L as Link, f as useBackend } from "./index-BUwMmFMU.js";
import { L as Layout, U as User, a as Mail, P as Phone } from "./Layout-XgbalAGA.js";
import { P as ProtectedRoute } from "./ProtectedRoute-C3FKlS1r.js";
import { C as CircleCheck, a as CircleX, M as Modal, S as Shield } from "./Modal-C9o-z_0J.js";
import { B as BookingStatusBadge } from "./StatusBadge-DWurwzFl.js";
import { c as useMyBookings, d as useCancelBooking } from "./useBookings-CKZl5cjl.js";
import { b as useRoomById } from "./useRooms-Bs4ToUvE.js";
import { C as CalendarDays } from "./calendar-days-w-EiwKkn.js";
import { c as createLucideIcon } from "./x-BserjJ8_.js";
import { C as Clock } from "./clock-YEp-YQsv.js";
import { U as Users } from "./users-BiiUoPTh.js";
import { C as CreditCard } from "./credit-card-DnlcosWv.js";
import "./useMutation-BScDfT2o.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
];
const KeyRound = createLucideIcon("key-round", __iconNode);
const STATUS_FILTERS = [
  "All",
  "Confirmed",
  "Pending",
  "Cancelled",
  "Paid"
];
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
function isCancellable(booking) {
  if (booking.status === BookingStatus.Cancelled || booking.status === BookingStatus.Paid)
    return false;
  const checkInMs = Number(booking.checkIn) / 1e6;
  const hoursUntilCheckIn = (checkInMs - Date.now()) / (1e3 * 60 * 60);
  return hoursUntilCheckIn >= 48;
}
function truncatePrincipal(p) {
  if (p.length <= 16) return p;
  return `${p.slice(0, 8)}...${p.slice(-6)}`;
}
function StatCard({
  icon,
  label,
  value,
  colorClass
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-4 flex items-center gap-4 shadow-sm", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: `w-10 h-10 rounded-lg flex items-center justify-center ${colorClass}`,
        children: icon
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-foreground", children: value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label })
    ] })
  ] });
}
function RoomName({ roomId }) {
  const { data: room, isLoading } = useRoomById(roomId);
  if (isLoading)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground italic", children: "Loading…" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold", children: (room == null ? void 0 : room.name) ?? roomId });
}
function BookingCard({
  booking,
  onCancelRequest,
  isCancelling
}) {
  const checkIn = formatDate(booking.checkIn);
  const checkOut = formatDate(booking.checkOut);
  const cancellable = isCancellable(booking);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "booking-row",
      className: "bg-card border border-border rounded-xl p-5 shadow-sm hover:shadow-md transition-smooth flex flex-col sm:flex-row sm:items-start justify-between gap-4",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookingStatusBadge, { status: booking.status }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-mono", children: [
              "#",
              booking.confirmationNumber
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground truncate", children: [
            "Room: ",
            /* @__PURE__ */ jsxRuntimeExports.jsx(RoomName, { roomId: booking.roomId })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-3.5 w-3.5 text-primary" }),
              "Check-in:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground ml-1", children: checkIn })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-3.5 w-3.5 text-primary" }),
              "Check-out:",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-foreground ml-1", children: checkOut })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-muted-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-3.5 w-3.5" }),
              Number(booking.guestCount),
              " ",
              Number(booking.guestCount) === 1 ? "guest" : "guests"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 font-semibold text-foreground", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-3.5 w-3.5 text-accent" }),
              "$",
              booking.totalPrice.toFixed(2),
              " total"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-shrink-0", children: [
          booking.status === BookingStatus.Pending && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: `/booking/confirm?bookingId=${booking.id}`,
              className: "btn-accent text-sm px-4 py-2 rounded-md",
              "data-ocid": "pay-now-btn",
              children: "Pay Now"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onCancelRequest(booking.id),
              disabled: !cancellable || isCancelling,
              "data-ocid": "cancel-booking-btn",
              title: !cancellable ? booking.status === BookingStatus.Cancelled ? "Already cancelled" : booking.status === BookingStatus.Paid ? "Paid bookings cannot be cancelled" : "Cannot cancel within 48 hours of check-in" : "Cancel this booking",
              className: "px-4 py-2 text-sm text-destructive border border-destructive/30 rounded-md hover:bg-destructive/5 transition-smooth disabled:opacity-40 disabled:cursor-not-allowed",
              children: "Cancel"
            }
          )
        ] })
      ]
    }
  );
}
function MyBookingsTab() {
  const { currentUser } = useAuth();
  const { data: bookings, isLoading } = useMyBookings(!!currentUser);
  const cancelBooking = useCancelBooking();
  const { showToast } = useToast();
  const [filter, setFilter] = reactExports.useState("All");
  const [cancelTarget, setCancelTarget] = reactExports.useState(null);
  const stats = reactExports.useMemo(() => {
    if (!bookings) return { total: 0, confirmed: 0, cancelled: 0 };
    return {
      total: bookings.length,
      confirmed: bookings.filter(
        (b) => b.status === BookingStatus.Confirmed || b.status === BookingStatus.Paid
      ).length,
      cancelled: bookings.filter((b) => b.status === BookingStatus.Cancelled).length
    };
  }, [bookings]);
  const filtered = reactExports.useMemo(() => {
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
        "error"
      );
    } finally {
      setCancelTarget(null);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-5 w-5 text-primary" }),
          label: "Total Bookings",
          value: stats.total,
          colorClass: "bg-primary/10"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-5 w-5 text-green-600" }),
          label: "Confirmed / Paid",
          value: stats.confirmed,
          colorClass: "bg-green-50"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-5 w-5 text-destructive" }),
          label: "Cancelled",
          value: stats.cancelled,
          colorClass: "bg-destructive/10"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", "data-ocid": "booking-filter-bar", children: STATUS_FILTERS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: () => setFilter(s),
        "data-ocid": `filter-${s.toLowerCase()}`,
        className: `px-4 py-1.5 rounded-full text-sm font-medium border transition-smooth ${filter === s ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"}`,
        children: s
      },
      s
    )) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center py-14", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "lg" }) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "bookings-empty-state",
        className: "bg-muted/30 border border-border rounded-xl p-12 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-xl mb-2", children: filter === "All" ? "No bookings yet" : `No ${filter} bookings` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: filter === "All" ? "Start by browsing our rooms and make your first booking." : `You have no ${filter.toLowerCase()} bookings to show.` }),
          filter === "All" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/rooms",
              "data-ocid": "browse-rooms-cta",
              className: "btn-accent inline-block px-6 py-2.5 rounded-md",
              children: "Browse Rooms"
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: filtered.map((booking) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      BookingCard,
      {
        booking,
        onCancelRequest: (id) => setCancelTarget(id),
        isCancelling: cancelBooking.isPending
      },
      booking.id
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Modal,
      {
        isOpen: !!cancelTarget,
        onClose: () => setCancelTarget(null),
        title: "Cancel Booking",
        size: "sm",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Are you sure you want to cancel this booking? This action cannot be undone." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setCancelTarget(null),
                className: "px-4 py-2 text-sm border border-border rounded-md hover:bg-muted transition-smooth",
                "data-ocid": "cancel-modal-dismiss",
                children: "Keep Booking"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: handleCancelConfirm,
                disabled: cancelBooking.isPending,
                "data-ocid": "cancel-modal-confirm",
                className: "px-4 py-2 text-sm bg-destructive text-destructive-foreground rounded-md hover:opacity-90 transition-smooth disabled:opacity-50",
                children: cancelBooking.isPending ? "Cancelling…" : "Yes, Cancel"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
function MyProfileTab() {
  var _a;
  const { currentUser, refreshProfile } = useAuth();
  const { showToast } = useToast();
  const { actor } = useBackend();
  const [profileForm, setProfileForm] = reactExports.useState({
    fullName: (currentUser == null ? void 0 : currentUser.fullName) ?? "",
    email: (currentUser == null ? void 0 : currentUser.email) ?? "",
    phone: (currentUser == null ? void 0 : currentUser.phone) ?? ""
  });
  const [pwForm, setPwForm] = reactExports.useState({
    current: "",
    next: "",
    confirm: ""
  });
  const [profileSaving, setProfileSaving] = reactExports.useState(false);
  const handleProfileChange = reactExports.useCallback(
    (e) => {
      const { name, value } = e.target;
      setProfileForm((prev) => ({ ...prev, [name]: value }));
    },
    []
  );
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!actor) return;
    setProfileSaving(true);
    try {
      const result = await actor.updateMyProfile(
        profileForm.fullName,
        profileForm.phone,
        profileForm.email
      );
      if (result.__kind__ === "err") throw new Error(result.err);
      await refreshProfile();
      showToast("Profile updated successfully.", "success");
    } catch (err) {
      showToast(
        err instanceof Error ? err.message : "Failed to update profile.",
        "error"
      );
    } finally {
      setProfileSaving(false);
    }
  };
  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    if (pwForm.next !== pwForm.confirm) {
      showToast("New passwords do not match.", "error");
      return;
    }
    showToast("Password change is not supported via this interface.", "info");
  };
  const memberSince = (currentUser == null ? void 0 : currentUser.createdAt) ? new Date(Number(currentUser.createdAt) / 1e6).toLocaleDateString(
    "en-US",
    { month: "long", year: "numeric" }
  ) : "—";
  const principalStr = ((_a = currentUser == null ? void 0 : currentUser.id) == null ? void 0 : _a.toString()) ?? "—";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-6 shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-foreground text-base mb-5 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-4 w-4 text-primary" }),
        "Personal Information"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSaveProfile, className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "fullName",
                className: "text-sm font-medium text-foreground",
                children: "Full Name"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "fullName",
                  name: "fullName",
                  type: "text",
                  value: profileForm.fullName,
                  onChange: handleProfileChange,
                  className: "input-field w-full pl-9",
                  placeholder: "Your full name",
                  "data-ocid": "profile-fullname-input"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                htmlFor: "email",
                className: "text-sm font-medium text-foreground",
                children: "Email Address"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "email",
                  name: "email",
                  type: "email",
                  value: profileForm.email,
                  onChange: handleProfileChange,
                  className: "input-field w-full pl-9",
                  placeholder: "your@email.com",
                  "data-ocid": "profile-email-input"
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 sm:max-w-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "phone",
              className: "text-sm font-medium text-foreground",
              children: "Phone Number"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "phone",
                name: "phone",
                type: "tel",
                value: profileForm.phone,
                onChange: handleProfileChange,
                className: "input-field w-full pl-9",
                placeholder: "+1 (555) 000-0000",
                "data-ocid": "profile-phone-input"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "submit",
            disabled: profileSaving,
            "data-ocid": "save-profile-btn",
            className: "btn-primary px-6 py-2 disabled:opacity-50",
            children: profileSaving ? "Saving…" : "Save Changes"
          }
        ) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-xl p-6 shadow-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-foreground text-base mb-5 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(KeyRound, { className: "h-4 w-4 text-primary" }),
        "Change Password"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleUpdatePassword, className: "space-y-4 max-w-md", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "currentPw",
              className: "text-sm font-medium text-foreground",
              children: "Current Password"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "currentPw",
              type: "password",
              value: pwForm.current,
              onChange: (e) => setPwForm((p) => ({ ...p, current: e.target.value })),
              className: "input-field w-full",
              placeholder: "••••••••",
              "data-ocid": "current-password-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "newPw",
              className: "text-sm font-medium text-foreground",
              children: "New Password"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "newPw",
              type: "password",
              value: pwForm.next,
              onChange: (e) => setPwForm((p) => ({ ...p, next: e.target.value })),
              className: "input-field w-full",
              placeholder: "••••••••",
              "data-ocid": "new-password-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "confirmPw",
              className: "text-sm font-medium text-foreground",
              children: "Confirm New Password"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "confirmPw",
              type: "password",
              value: pwForm.confirm,
              onChange: (e) => setPwForm((p) => ({ ...p, confirm: e.target.value })),
              className: "input-field w-full",
              placeholder: "••••••••",
              "data-ocid": "confirm-password-input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "submit",
            "data-ocid": "update-password-btn",
            className: "btn-primary px-6 py-2",
            children: "Update Password"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/30 border border-border rounded-xl p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-foreground text-base mb-4 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-4 w-4 text-primary" }),
        "Account Information"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("dl", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("dt", { className: "text-muted-foreground mb-0.5 flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5" }),
            " Member Since"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { className: "font-medium text-foreground", children: memberSince })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground mb-0.5", children: "Role" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("dd", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20", children: (currentUser == null ? void 0 : currentUser.role) ?? "—" }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("dt", { className: "text-muted-foreground mb-0.5", children: "Principal ID" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "dd",
            {
              className: "font-mono text-xs text-foreground truncate",
              title: principalStr,
              children: truncatePrincipal(principalStr)
            }
          )
        ] })
      ] })
    ] })
  ] });
}
function DashboardContent() {
  var _a;
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = reactExports.useState("bookings");
  const firstName = ((_a = currentUser == null ? void 0 : currentUser.fullName) == null ? void 0 : _a.split(" ")[0]) ?? "there";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-gradient-to-r from-primary to-primary/80 rounded-2xl px-6 py-8 mb-8 text-primary-foreground shadow-md", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium opacity-80 mb-1", children: (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric"
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-3xl font-bold", children: [
        "Welcome back, ",
        firstName,
        "! 👋"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 opacity-80 text-sm", children: "Manage your bookings and profile settings here." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex gap-1 bg-muted/40 p-1 rounded-xl mb-8 w-fit",
        role: "tablist",
        "data-ocid": "dashboard-tabs",
        children: [
          { id: "bookings", label: "My Bookings", icon: CalendarDays },
          { id: "profile", label: "My Profile", icon: User }
        ].map(({ id, label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": activeTab === id,
            onClick: () => setActiveTab(id),
            "data-ocid": `tab-${id}`,
            className: `flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-smooth ${activeTab === id ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4" }),
              label
            ]
          },
          id
        ))
      }
    ),
    activeTab === "bookings" ? /* @__PURE__ */ jsxRuntimeExports.jsx(MyBookingsTab, {}) : /* @__PURE__ */ jsxRuntimeExports.jsx(MyProfileTab, {})
  ] });
}
function DashboardPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DashboardContent, {}) }) });
}
export {
  DashboardPage as default
};
