import { c as createLucideIcon } from "./x-BserjJ8_.js";
import { j as jsxRuntimeExports, L as Link, c as cn } from "./index-BUwMmFMU.js";
import { R as RoomTypeBadge, A as AvailabilityBadge } from "./StatusBadge-DWurwzFl.js";
import { U as Users } from "./users-BiiUoPTh.js";
import { C as Coffee, W as Wifi } from "./wifi-CjyiYuSY.js";
import { C as Car } from "./car-DthG7hVu.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode$2);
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
      d: "M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
      key: "knzxuh"
    }
  ],
  [
    "path",
    {
      d: "M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
      key: "2jd2cc"
    }
  ],
  [
    "path",
    {
      d: "M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",
      key: "rd2r6e"
    }
  ]
];
const Waves = createLucideIcon("waves", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
  ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
  ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
];
const Wind = createLucideIcon("wind", __iconNode);
const amenityIcons = {
  WiFi: Wifi,
  "Free WiFi": Wifi,
  Parking: Car,
  "Free Parking": Car,
  Pool: Waves,
  "Swimming Pool": Waves,
  "Air Conditioning": Wind,
  AC: Wind,
  Breakfast: Coffee,
  "Free Breakfast": Coffee
};
function AmenityIcon({ amenity }) {
  const Icon = amenityIcons[amenity];
  if (!Icon) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "span",
    {
      className: "inline-flex items-center gap-1 text-xs text-muted-foreground",
      title: amenity,
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-3.5 w-3.5" })
    }
  );
}
function RoomCard({ room, className }) {
  const heroImage = room.imageUrls[0] || "/assets/images/placeholder.svg";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "article",
    {
      "data-ocid": "room-card",
      className: cn(
        "group bg-card rounded-xl border border-border overflow-hidden cursor-pointer",
        "transition-all duration-300 hover:shadow-elevated-hover hover:-translate-y-1",
        className
      ),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/rooms/$id", params: { id: room.id }, className: "block", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden aspect-[4/3]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: heroImage,
              alt: room.name,
              className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",
              loading: "lazy",
              onError: (e) => {
                e.target.src = "/assets/images/placeholder.svg";
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 left-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(RoomTypeBadge, { roomType: room.roomType }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvailabilityBadge, { isAvailable: room.isAvailable }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-lg leading-snug truncate mb-1", children: room.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-2 mb-3", children: room.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-muted-foreground text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-4 w-4" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                "Up to ",
                Number(room.capacity),
                " guests"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-1", children: room.amenities.slice(0, 3).map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx(AmenityIcon, { amenity: a }, a)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 pt-3 border-t border-border flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-2xl font-display font-bold text-primary", children: [
                "$",
                room.pricePerNight
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: " / night" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn(
                  "text-sm font-medium px-3 py-1.5 rounded-md transition-colors",
                  room.isAvailable ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground cursor-not-allowed"
                ),
                children: room.isAvailable ? "Book Now" : "Unavailable"
              }
            )
          ] })
        ] })
      ] })
    }
  );
}
export {
  RoomCard as R,
  Search as S
};
