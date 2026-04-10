import { b as useParams, u as useNavigate, j as jsxRuntimeExports, F as FullPageSpinner, L as Link, r as reactExports } from "./index-BUwMmFMU.js";
import { L as Layout, I as Info } from "./Layout-XgbalAGA.js";
import { R as RoomTypeBadge, A as AvailabilityBadge } from "./StatusBadge-DWurwzFl.js";
import { u as useCheckAvailability } from "./useBookings-CKZl5cjl.js";
import { b as useRoomById } from "./useRooms-Bs4ToUvE.js";
import { A as ArrowLeft } from "./arrow-left-Bc_LkHyV.js";
import { U as Users } from "./users-BiiUoPTh.js";
import { C as Check } from "./check-DsqsDTMe.js";
import { c as createLucideIcon } from "./x-BserjJ8_.js";
import { C as Calendar } from "./calendar-SowOiF-F.js";
import { C as Coffee, W as Wifi } from "./wifi-CjyiYuSY.js";
import "./useMutation-BScDfT2o.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M10 4 8 6", key: "1rru8s" }],
  ["path", { d: "M17 19v2", key: "ts1sot" }],
  ["path", { d: "M2 12h20", key: "9i4pu4" }],
  ["path", { d: "M7 19v2", key: "12npes" }],
  [
    "path",
    {
      d: "M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5",
      key: "14ym8i"
    }
  ]
];
const Bath = createLucideIcon("bath", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8", key: "1k78r4" }],
  ["path", { d: "M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4", key: "fb3tl2" }],
  ["path", { d: "M12 4v6", key: "1dcgq2" }],
  ["path", { d: "M2 18h20", key: "ajqnye" }]
];
const BedDouble = createLucideIcon("bed-double", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M2 4v16", key: "vw9hq8" }],
  ["path", { d: "M2 8h18a2 2 0 0 1 2 2v10", key: "1dgv2r" }],
  ["path", { d: "M2 17h20", key: "18nfp3" }],
  ["path", { d: "M6 8v9", key: "1yriud" }]
];
const Bed = createLucideIcon("bed", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z", key: "a7tn18" }]
];
const Moon = createLucideIcon("moon", __iconNode);
const HOUSE_RULES = [
  { icon: Moon, text: "Check-in after 2:00 PM" },
  { icon: Calendar, text: "Check-out before 11:00 AM" },
  { icon: Bed, text: "No smoking in rooms or common areas" },
  { icon: Coffee, text: "Complimentary breakfast 7:00–10:30 AM" },
  { icon: Users, text: "Quiet hours 10:00 PM – 8:00 AM" },
  { icon: Bath, text: "Fresh towels and toiletries provided daily" },
  { icon: BedDouble, text: "Extra beds available on request (fee applies)" },
  { icon: Wifi, text: "Complimentary high-speed WiFi throughout" }
];
function ImageGallery({ images, name }) {
  const [activeIdx, setActiveIdx] = reactExports.useState(0);
  const displayImages = images.length > 0 ? images : ["/assets/images/placeholder.svg"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "relative overflow-hidden rounded-xl bg-muted",
        style: { aspectRatio: "16/9" },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: displayImages[activeIdx],
              alt: `${name} - view ${activeIdx + 1}`,
              className: "w-full h-full object-cover transition-opacity duration-300",
              onError: (e) => {
                e.target.src = "/assets/images/placeholder.svg";
              }
            }
          ),
          displayImages.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-3 right-3 bg-foreground/60 text-background text-xs px-2.5 py-1 rounded-full font-medium", children: [
            activeIdx + 1,
            " / ",
            displayImages.length
          ] })
        ]
      }
    ),
    displayImages.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 overflow-x-auto pb-1", children: displayImages.map((img, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "data-ocid": `gallery-thumb-${idx}`,
        onClick: () => setActiveIdx(idx),
        "aria-label": `View image ${idx + 1}`,
        className: `flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 ${activeIdx === idx ? "border-primary shadow-md" : "border-border hover:border-primary/50 opacity-60 hover:opacity-100"}`,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: img,
            alt: `${name} thumbnail ${idx + 1}`,
            className: "w-full h-full object-cover",
            onError: (e) => {
              e.target.src = "/assets/images/placeholder.svg";
            }
          }
        )
      },
      `gallery-thumb-${img}`
    )) })
  ] });
}
function AvailabilityChecker({ roomId }) {
  const [checkIn, setCheckIn] = reactExports.useState("");
  const [checkOut, setCheckOut] = reactExports.useState("");
  const [guests, setGuests] = reactExports.useState("1");
  const [checked, setChecked] = reactExports.useState(false);
  const checkInTs = checkIn ? BigInt(new Date(checkIn).getTime() * 1e6) : null;
  const checkOutTs = checkOut ? BigInt(new Date(checkOut).getTime() * 1e6) : null;
  const { data: isAvailable, isLoading } = useCheckAvailability(
    checked ? roomId : void 0,
    checked ? checkInTs : null,
    checked ? checkOutTs : null
  );
  const nights = checkIn && checkOut ? Math.max(
    0,
    Math.ceil(
      (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 864e5
    )
  ) : 0;
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const isValid = checkIn && checkOut && checkOut > checkIn;
  const handleCheck = () => {
    if (isValid) setChecked(true);
  };
  const handleDateChange = () => setChecked(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/40 rounded-xl p-5 border border-border", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display font-semibold text-foreground text-lg mb-4 flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-5 w-5 text-primary" }),
      "Check Availability"
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 mb-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "avail-checkin",
            className: "block text-xs font-medium text-muted-foreground mb-1",
            children: "Check-in"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "avail-checkin",
            "data-ocid": "availability-checkin",
            type: "date",
            value: checkIn,
            min: today,
            onChange: (e) => {
              setCheckIn(e.target.value);
              handleDateChange();
            },
            className: "input-field w-full text-sm"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "label",
          {
            htmlFor: "avail-checkout",
            className: "block text-xs font-medium text-muted-foreground mb-1",
            children: "Check-out"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            id: "avail-checkout",
            "data-ocid": "availability-checkout",
            type: "date",
            value: checkOut,
            min: checkIn || today,
            onChange: (e) => {
              setCheckOut(e.target.value);
              handleDateChange();
            },
            className: "input-field w-full text-sm"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "label",
        {
          htmlFor: "avail-guests",
          className: "block text-xs font-medium text-muted-foreground mb-1",
          children: "Guests"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "select",
        {
          id: "avail-guests",
          "data-ocid": "availability-guests",
          value: guests,
          onChange: (e) => setGuests(e.target.value),
          className: "input-field w-full text-sm",
          children: Array.from({ length: 10 }, (_, i) => i + 1).map((n) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: n, children: [
            n,
            " guest",
            n > 1 ? "s" : ""
          ] }, n))
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        "data-ocid": "availability-check-btn",
        type: "button",
        onClick: handleCheck,
        disabled: !isValid || isLoading,
        className: "btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2",
        children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" }),
          "Checking..."
        ] }) : "Check Availability"
      }
    ),
    checked && !isLoading && isAvailable !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "availability-result",
        className: `mt-3 rounded-lg px-4 py-3 text-sm font-medium flex items-center gap-2 ${isAvailable ? "bg-green-50 text-green-700 border border-green-200" : "bg-red-50 text-red-700 border border-red-200"}`,
        "aria-live": "polite",
        children: isAvailable ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4 flex-shrink-0" }),
          "Available for selected dates!",
          nights > 0 && ` (${nights} night${nights > 1 ? "s" : ""})`
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "h-4 w-4 flex-shrink-0" }),
          "Not available for selected dates. Please try different dates."
        ] })
      }
    )
  ] });
}
function BookingSummaryCard({
  pricePerNight,
  roomId,
  isAvailable
}) {
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = reactExports.useState("");
  const [checkOut, setCheckOut] = reactExports.useState("");
  const nights = checkIn && checkOut ? Math.max(
    0,
    Math.ceil(
      (new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 864e5
    )
  ) : 0;
  const total = nights * pricePerNight;
  const today = (/* @__PURE__ */ new Date()).toISOString().split("T")[0];
  const handleBook = () => {
    const search = { roomId };
    if (checkIn) search.checkIn = checkIn;
    if (checkOut) search.checkOut = checkOut;
    navigate({ to: "/booking", search });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl border border-border shadow-md p-5 sticky top-24", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-3xl font-display font-bold text-primary", children: [
        "$",
        pricePerNight
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-sm", children: " / night" })
    ] }),
    isAvailable ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "booking-checkin-input",
              className: "block text-xs text-muted-foreground mb-1",
              children: "Check-in"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "booking-checkin-input",
              "data-ocid": "booking-checkin",
              type: "date",
              value: checkIn,
              min: today,
              onChange: (e) => setCheckIn(e.target.value),
              className: "input-field w-full text-sm"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "booking-checkout-input",
              className: "block text-xs text-muted-foreground mb-1",
              children: "Check-out"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "booking-checkout-input",
              "data-ocid": "booking-checkout",
              type: "date",
              value: checkOut,
              min: checkIn || today,
              onChange: (e) => setCheckOut(e.target.value),
              className: "input-field w-full text-sm"
            }
          )
        ] })
      ] }),
      nights > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border pt-3 mb-4 space-y-1.5 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "$",
            pricePerNight,
            " × ",
            nights,
            " night",
            nights > 1 ? "s" : ""
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "$",
            (pricePerNight * nights).toFixed(2)
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-semibold text-foreground text-base pt-1 border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
            "$",
            total.toFixed(2)
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          "data-ocid": "booking-book-now",
          type: "button",
          onClick: handleBook,
          className: "btn-accent w-full py-3 text-base font-semibold shadow-sm hover:shadow-md transition-shadow",
          children: "Book Now"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center mt-3", children: "No payment charged yet — confirm on next step" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "w-full py-3 bg-muted text-muted-foreground text-center rounded-md font-medium cursor-not-allowed text-sm",
        "aria-disabled": "true",
        children: "Currently Unavailable"
      }
    )
  ] });
}
function RoomDetailPage() {
  const { id } = useParams({ strict: false });
  const navigate = useNavigate();
  const { data: room, isLoading, isError } = useRoomById(id);
  if (isLoading) return /* @__PURE__ */ jsxRuntimeExports.jsx(FullPageSpinner, {});
  if (isError || !room) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center py-24 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-6xl mb-4", children: "🏨" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold text-foreground mb-2", children: "Room Not Found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6", children: "The room you're looking for doesn't exist or may have been removed." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => navigate({ to: "/rooms" }),
          className: "btn-primary",
          children: "Back to Rooms"
        }
      )
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Link,
      {
        to: "/rooms",
        "data-ocid": "back-to-rooms",
        className: "inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
          "Back to Rooms"
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(RoomTypeBadge, { roomType: room.roomType }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AvailabilityBadge, { isAvailable: room.isAvailable })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl md:text-4xl font-bold text-foreground mb-3", children: room.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-4 w-4" }),
              "Up to ",
              Number(room.capacity),
              " guests"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-primary text-xl", children: [
              "$",
              room.pricePerNight,
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground font-normal text-sm", children: [
                " ",
                "/ night"
              ] })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ImageGallery, { images: room.imageUrls, name: room.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground mb-3", children: "About this room" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed", children: room.description })
        ] }),
        room.amenities.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground mb-4", children: "Amenities" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-3", children: room.amenities.map((amenity) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-2 bg-muted/40 rounded-lg px-3 py-2.5 text-sm text-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { className: "h-4 w-4 text-primary flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: amenity })
              ]
            },
            amenity
          )) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AvailabilityChecker, { roomId: room.id }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground mb-4", children: "House Rules" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-xl divide-y divide-border overflow-hidden", children: HOUSE_RULES.map(({ icon: Icon, text }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center gap-3 px-5 py-3.5 text-sm text-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 text-primary flex-shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: text })
              ]
            },
            text
          )) })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        BookingSummaryCard,
        {
          pricePerNight: room.pricePerNight,
          roomId: room.id,
          isAvailable: room.isAvailable
        }
      ) })
    ] })
  ] });
}
export {
  RoomDetailPage as default
};
