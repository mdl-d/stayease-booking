import { r as reactExports, u as useNavigate, j as jsxRuntimeExports, L as Link, S as Spinner } from "./index-BUwMmFMU.js";
import { L as Layout } from "./Layout-XgbalAGA.js";
import { S as Search, R as RoomCard } from "./RoomCard-CZrOGfrJ.js";
import { u as useAllRooms } from "./useRooms-Bs4ToUvE.js";
import { r as resolveElements, m as motion } from "./proxy-CzV9CkYo.js";
import { C as Calendar } from "./calendar-SowOiF-F.js";
import { c as createLucideIcon } from "./x-BserjJ8_.js";
import { S as ShieldCheck } from "./shield-check-CmD7PL4c.js";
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
const __iconNode$4 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$4);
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
      d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z",
      key: "3c2336"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const BadgeCheck = createLucideIcon("badge-check", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
      key: "1xhozi"
    }
  ]
];
const Headphones = createLucideIcon("headphones", __iconNode$2);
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
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode$1);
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
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode);
const thresholds = {
  some: 0,
  all: 1
};
function inView(elementOrSelector, onStart, { root, margin: rootMargin, amount = "some" } = {}) {
  const elements = resolveElements(elementOrSelector);
  const activeIntersections = /* @__PURE__ */ new WeakMap();
  const onIntersectionChange = (entries) => {
    entries.forEach((entry) => {
      const onEnd = activeIntersections.get(entry.target);
      if (entry.isIntersecting === Boolean(onEnd))
        return;
      if (entry.isIntersecting) {
        const newOnEnd = onStart(entry.target, entry);
        if (typeof newOnEnd === "function") {
          activeIntersections.set(entry.target, newOnEnd);
        } else {
          observer.unobserve(entry.target);
        }
      } else if (typeof onEnd === "function") {
        onEnd(entry);
        activeIntersections.delete(entry.target);
      }
    });
  };
  const observer = new IntersectionObserver(onIntersectionChange, {
    root,
    rootMargin,
    threshold: typeof amount === "number" ? amount : thresholds[amount]
  });
  elements.forEach((element) => observer.observe(element));
  return () => observer.disconnect();
}
function useInView(ref, { root, margin, amount, once = false, initial = false } = {}) {
  const [isInView, setInView] = reactExports.useState(initial);
  reactExports.useEffect(() => {
    if (!ref.current || once && isInView)
      return;
    const onEnter = () => {
      setInView(true);
      return once ? void 0 : () => setInView(false);
    };
    const options = {
      root: root && root.current || void 0,
      margin,
      amount
    };
    return inView(ref.current, onEnter, options);
  }, [root, ref, margin, once, amount]);
  return isInView;
}
const features = [
  {
    icon: Headphones,
    title: "24/7 Support",
    desc: "Our team is available around the clock to assist with any questions or concerns during your stay."
  },
  {
    icon: ShieldCheck,
    title: "Free Cancellation",
    desc: "Plans change — we get it. Cancel up to 48 hours before check-in with zero fees."
  },
  {
    icon: Tag,
    title: "Best Price Guarantee",
    desc: "Found a lower price elsewhere? We'll match it and give you an extra 10% off."
  }
];
const stats = [
  { value: 500, suffix: "+", label: "Happy Guests" },
  { value: 20, suffix: "+", label: "Room Types" },
  { value: 5, suffix: "★", label: "Star Rating" },
  { value: 10, suffix: "+", label: "Years Experience" }
];
const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Verified Guest",
    rating: 5,
    quote: "Absolutely stunning property! The staff were incredibly welcoming and the ocean views were breathtaking. Will definitely return."
  },
  {
    name: "David Chen",
    role: "Business Traveler",
    rating: 5,
    quote: "Perfect for my work trip. Fast WiFi, comfortable beds, and a great breakfast included. StayEase made the whole booking seamless."
  },
  {
    name: "Amélie Durand",
    role: "Honeymoon Couple",
    rating: 5,
    quote: "We chose StayEase for our honeymoon and it exceeded every expectation. Romantic setting, exceptional service, perfect memories."
  }
];
function AnimatedCounter({
  target,
  suffix
}) {
  const [count, setCount] = reactExports.useState(0);
  const ref = reactExports.useRef(null);
  const isInView = useInView(ref, { once: true });
  reactExports.useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1800;
    const step = Math.ceil(target / (duration / 16));
    const timer = setInterval(() => {
      start = Math.min(start + step, target);
      setCount(start);
      if (start >= target) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { ref, children: [
    count,
    suffix
  ] });
}
function HomePage() {
  const { data: rooms, isLoading } = useAllRooms();
  const featuredRooms = (rooms == null ? void 0 : rooms.slice(0, 6)) ?? [];
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = reactExports.useState("");
  const [checkOut, setCheckOut] = reactExports.useState("");
  const handleHeroSearch = () => {
    const query = {};
    if (checkIn) query.checkIn = checkIn;
    if (checkOut) query.checkOut = checkOut;
    navigate({ to: "/rooms", search: query });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { fullWidth: true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative min-h-[640px] flex items-center justify-center text-center overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 bg-cover bg-center bg-no-repeat",
          style: {
            backgroundImage: "url('/assets/generated/hero-guesthouse.dim_1400x700.jpg')"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0",
          style: {
            background: "linear-gradient(160deg, oklch(0.3 0.22 264 / 0.82) 0%, oklch(0.45 0.24 264 / 0.70) 55%, oklch(0.55 0.2 220 / 0.55) 100%)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 32 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: "easeOut" },
          className: "relative z-10 px-4 py-20 max-w-4xl mx-auto w-full",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-4 drop-shadow-lg", children: "Welcome to StayEase" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl md:text-2xl text-primary-foreground/85 mb-10 max-w-2xl mx-auto", children: "Discover handpicked guest houses and boutique retreats. Book with confidence." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card/95 backdrop-blur-sm rounded-2xl p-4 shadow-elevated max-w-2xl mx-auto mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 items-stretch", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "hero-checkin-input",
                    className: "text-xs font-semibold text-muted-foreground mb-1 ml-1",
                    children: "Check-in"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border border-input bg-background rounded-lg px-3 py-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-4 w-4 text-primary shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "hero-checkin-input",
                      type: "date",
                      value: checkIn,
                      onChange: (e) => setCheckIn(e.target.value),
                      "data-ocid": "hero-checkin",
                      className: "flex-1 bg-transparent text-foreground text-sm focus:outline-none"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 flex flex-col", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "hero-checkout-input",
                    className: "text-xs font-semibold text-muted-foreground mb-1 ml-1",
                    children: "Check-out"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 border border-input bg-background rounded-lg px-3 py-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-4 w-4 text-primary shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "hero-checkout-input",
                      type: "date",
                      value: checkOut,
                      onChange: (e) => setCheckOut(e.target.value),
                      "data-ocid": "hero-checkout",
                      className: "flex-1 bg-transparent text-foreground text-sm focus:outline-none"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-end", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: handleHeroSearch,
                  "data-ocid": "hero-search-btn",
                  className: "flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold text-sm transition-smooth hover:opacity-90 hover:scale-105 shadow-md w-full justify-center",
                  style: {
                    background: "oklch(0.68 0.21 63)",
                    color: "oklch(0.98 0 0)"
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "h-4 w-4" }),
                    " Search"
                  ]
                }
              ) })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/rooms",
                  "data-ocid": "hero-cta-primary",
                  className: "inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-lg transition-smooth hover:opacity-90 hover:scale-105 shadow-elevated",
                  style: {
                    background: "oklch(0.68 0.21 63)",
                    color: "oklch(0.98 0 0)"
                  },
                  children: [
                    "Browse Rooms ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-5 w-5" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/booking",
                  "data-ocid": "hero-cta-secondary",
                  className: "inline-flex items-center gap-2 px-8 py-3.5 bg-primary-foreground/10 text-primary-foreground border-2 border-primary-foreground/40 rounded-xl font-bold text-lg transition-smooth hover:bg-primary-foreground/20",
                  children: "Book Now"
                }
              )
            ] })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-foreground", children: "Featured Rooms" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-1", children: "Handpicked stays for your perfect getaway" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Link,
          {
            to: "/rooms",
            "data-ocid": "featured-view-all",
            className: "text-primary hover:text-primary/80 font-medium text-sm flex items-center gap-1 transition-colors",
            children: [
              "View All ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
            ]
          }
        )
      ] }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "lg" }) }) : featuredRooms.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "featured-empty",
          className: "text-center py-20 rounded-2xl border border-border bg-muted/20",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BadgeCheck, { className: "h-8 w-8 text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-semibold text-foreground mb-2", children: "No rooms yet — check back soon!" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "We're adding new properties regularly." })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: featuredRooms.map((room, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1, duration: 0.5 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(RoomCard, { room })
        },
        room.id
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-foreground mb-3", children: "Why Choose StayEase?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "We go the extra mile so your stay is unforgettable." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8", children: features.map(({ icon: Icon, title, desc }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.12, duration: 0.5 },
          className: "bg-card rounded-2xl p-7 border-2 border-primary/15 shadow-subtle text-center transition-smooth hover:shadow-elevated hover:-translate-y-1 hover:border-primary/40",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-7 w-7 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-xl mb-2", children: title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: desc })
          ]
        },
        title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16",
        style: {
          background: "linear-gradient(135deg, oklch(0.45 0.24 264) 0%, oklch(0.55 0.24 264) 60%, oklch(0.62 0.2 240) 100%)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-8 text-center", children: stats.map(({ value, suffix, label }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, scale: 0.85 },
            whileInView: { opacity: 1, scale: 1 },
            viewport: { once: true },
            transition: { delay: i * 0.1, duration: 0.5 },
            className: "text-primary-foreground",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-4xl md:text-5xl font-bold mb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedCounter, { target: value, suffix }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-primary-foreground/75 text-sm font-medium", children: label })
            ]
          },
          label
        )) }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-foreground mb-3", children: "What Our Guests Say" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-xl mx-auto", children: "Real stories from real travelers who loved their stay." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: testimonials.map(({ name, role, rating, quote }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: i % 2 === 0 ? -20 : 20 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.12, duration: 0.5 },
          className: "bg-card rounded-2xl p-6 border border-border shadow-subtle hover:shadow-elevated transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-0.5 mb-4", children: "★".repeat(rating).split("").map((_, j) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                className: "h-4 w-4 fill-current",
                style: { color: "oklch(0.68 0.21 63)" }
              },
              `${name}-star-${j + 1}`
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm leading-relaxed mb-5 italic", children: [
              '"',
              quote,
              '"'
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-full bg-primary/15 flex items-center justify-center text-primary font-display font-bold text-lg", children: name[0] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: role })
              ] })
            ] })
          ]
        },
        name
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 text-center",
        style: {
          background: "linear-gradient(135deg, oklch(0.62 0.22 63) 0%, oklch(0.68 0.21 45) 100%)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 24 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: { duration: 0.6 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl md:text-4xl font-bold text-accent-foreground mb-4", children: "Ready to Book Your Stay?" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent-foreground/85 mb-8 max-w-md mx-auto text-lg", children: "Join hundreds of happy guests who found their perfect retreat with StayEase." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-4 justify-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to: "/rooms",
                    "data-ocid": "cta-browse",
                    className: "inline-flex items-center gap-2 px-8 py-3.5 bg-card text-primary rounded-xl font-bold text-lg transition-smooth hover:opacity-90 hover:scale-105 shadow-elevated",
                    children: [
                      "Browse Rooms ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-5 w-5" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Link,
                  {
                    to: "/register",
                    "data-ocid": "cta-signup",
                    className: "inline-flex items-center gap-2 px-8 py-3.5 bg-accent-foreground/10 text-accent-foreground border-2 border-accent-foreground/30 rounded-xl font-bold text-lg transition-smooth hover:bg-accent-foreground/20",
                    children: "Create Free Account"
                  }
                )
              ] })
            ]
          }
        ) })
      }
    )
  ] });
}
export {
  HomePage as default
};
