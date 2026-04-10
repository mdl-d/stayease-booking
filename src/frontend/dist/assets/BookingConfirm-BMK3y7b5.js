import { j as jsxRuntimeExports, a as useSearch, S as Spinner, L as Link } from "./index-BUwMmFMU.js";
import { L as Layout, C as CircleCheckBig, I as Info } from "./Layout-XgbalAGA.js";
import { P as ProtectedRoute } from "./ProtectedRoute-C3FKlS1r.js";
import { c as useMyBookings } from "./useBookings-CKZl5cjl.js";
import { b as useRoomById } from "./useRooms-Bs4ToUvE.js";
import { C as Clock } from "./clock-YEp-YQsv.js";
import { c as createLucideIcon } from "./x-BserjJ8_.js";
import { H as House } from "./house-C2p9GUrJ.js";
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
      d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",
      key: "143wyd"
    }
  ],
  ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6", key: "1itne7" }],
  ["rect", { x: "6", y: "14", width: "12", height: "8", rx: "1", key: "1ue0tg" }]
];
const Printer = createLucideIcon("printer", __iconNode);
function ConfirmationContent() {
  const search = useSearch({ strict: false });
  const bookingId = search.bookingId ?? "";
  const { data: bookings, isLoading: bookingsLoading } = useMyBookings();
  const booking = bookings == null ? void 0 : bookings.find((b) => b.id === bookingId);
  const { data: room, isLoading: roomLoading } = useRoomById(booking == null ? void 0 : booking.roomId);
  if (bookingsLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "lg" }) });
  }
  if (!booking) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "text-center py-20 max-w-md mx-auto",
        "data-ocid": "confirmation-not-found",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-4", children: "Booking not found. It may still be processing." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/dashboard",
              className: "btn-primary px-6 py-3 text-base font-semibold",
              children: "View My Bookings"
            }
          )
        ]
      }
    );
  }
  const checkInDate = new Date(
    Number(booking.checkIn) / 1e6
  ).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  const checkOutDate = new Date(
    Number(booking.checkOut) / 1e6
  ).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });
  const nights = Math.ceil(
    (Number(booking.checkOut) - Number(booking.checkIn)) / (1e6 * 1e3 * 60 * 60 * 24)
  );
  const confirmationNumber = booking.confirmationNumber ? `STAY-${booking.confirmationNumber.replace(/^STAY-/i, "").toUpperCase().slice(0, 8).padEnd(8, "0")}` : `STAY-${bookingId.slice(0, 8).toUpperCase()}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto", "data-ocid": "booking-confirmation", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center py-10 px-6 bg-card border border-border rounded-2xl shadow-subtle mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative inline-flex mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-20 w-20 rounded-full bg-green-100 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        CircleCheckBig,
        {
          className: "h-10 w-10 text-green-600",
          strokeWidth: 1.5
        }
      ) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground mb-1", children: "Booking Confirmed!" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-3", children: "Your reservation has been successfully created." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 bg-primary/10 text-primary px-5 py-2.5 rounded-full font-mono font-semibold text-base border border-primary/20", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-sans font-medium text-muted-foreground mr-1", children: "Confirmation #" }),
        confirmationNumber
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-xl shadow-subtle overflow-hidden mb-6",
        "data-ocid": "confirmation-details",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-4 border-b border-border bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: "Booking Details" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "divide-y divide-border", children: [
            [
              {
                label: "Confirmation Number",
                value: confirmationNumber,
                highlight: true
              },
              {
                label: "Room",
                value: roomLoading ? "Loading..." : (room == null ? void 0 : room.name) ?? booking.roomId
              },
              { label: "Check-in", value: checkInDate },
              { label: "Check-out", value: checkOutDate },
              {
                label: "Duration",
                value: `${nights} night${nights !== 1 ? "s" : ""}`
              },
              {
                label: "Guests",
                value: `${Number(booking.guestCount)} guest${Number(booking.guestCount) !== 1 ? "s" : ""}`
              }
            ].map(({ label, value, highlight }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex justify-between items-start px-6 py-4",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `font-medium text-sm text-right max-w-xs ${highlight ? "text-primary font-mono" : "text-foreground"}`,
                      children: value
                    }
                  )
                ]
              },
              label
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center px-6 py-4 bg-muted/20", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Total Paid" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold text-primary text-xl", children: [
                "$",
                booking.totalPrice.toFixed(2)
              ] })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "bg-card border border-border rounded-xl shadow-subtle overflow-hidden mb-8",
        "data-ocid": "confirmation-info",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 border-b border-border bg-muted/30 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "h-4 w-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground text-sm", children: "Important Information" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-primary mt-0.5 flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Check-in & Check-out Times" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-0.5", children: [
                  "Check-in from ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "2:00 PM" }),
                  " · Check-out by",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "11:00 AM" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "h-4 w-4 text-accent mt-0.5 flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "Cancellation Policy" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Free cancellation up to 24 hours before check-in. You can cancel from your dashboard." })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { className: "h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "A confirmation has been saved to your account. You can view or cancel your booking at any time from your dashboard." })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Link,
        {
          to: "/dashboard",
          className: "btn-accent flex-1 py-3 text-base font-semibold text-center",
          "data-ocid": "confirmation-view-bookings",
          children: "View My Bookings"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/rooms",
          className: "flex-1 py-3 text-base font-semibold text-center border border-border rounded-md text-foreground hover:bg-muted/50 transition-smooth flex items-center justify-center gap-2",
          "data-ocid": "confirmation-browse-rooms",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(House, { className: "h-4 w-4" }),
            " Browse More Rooms"
          ]
        }
      )
    ] })
  ] });
}
function BookingConfirmPage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProtectedRoute, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(ConfirmationContent, {}) }) });
}
export {
  BookingConfirmPage as default
};
