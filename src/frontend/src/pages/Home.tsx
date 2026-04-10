import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Calendar,
  HeadphonesIcon,
  Search,
  ShieldCheck,
  Star,
  Tag,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Layout } from "../components/Layout";
import { RoomCard } from "../components/ui/RoomCard";
import { Spinner } from "../components/ui/Spinner";
import { useAllRooms } from "../hooks/useRooms";

// ─── Data ─────────────────────────────────────────────────────────────────────

const features = [
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    desc: "Our team is available around the clock to assist with any questions or concerns during your stay.",
  },
  {
    icon: ShieldCheck,
    title: "Free Cancellation",
    desc: "Plans change — we get it. Cancel up to 48 hours before check-in with zero fees.",
  },
  {
    icon: Tag,
    title: "Best Price Guarantee",
    desc: "Found a lower price elsewhere? We'll match it and give you an extra 10% off.",
  },
];

const stats = [
  { value: 500, suffix: "+", label: "Happy Guests" },
  { value: 20, suffix: "+", label: "Room Types" },
  { value: 5, suffix: "★", label: "Star Rating" },
  { value: 10, suffix: "+", label: "Years Experience" },
];

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Verified Guest",
    rating: 5,
    quote:
      "Absolutely stunning property! The staff were incredibly welcoming and the ocean views were breathtaking. Will definitely return.",
  },
  {
    name: "David Chen",
    role: "Business Traveler",
    rating: 5,
    quote:
      "Perfect for my work trip. Fast WiFi, comfortable beds, and a great breakfast included. StayEase made the whole booking seamless.",
  },
  {
    name: "Amélie Durand",
    role: "Honeymoon Couple",
    rating: 5,
    quote:
      "We chose StayEase for our honeymoon and it exceeded every expectation. Romantic setting, exceptional service, perfect memories.",
  },
];

// ─── Animated Counter ─────────────────────────────────────────────────────────

function AnimatedCounter({
  target,
  suffix,
}: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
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

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const { data: rooms, isLoading } = useAllRooms();
  const featuredRooms = rooms?.slice(0, 6) ?? [];
  const navigate = useNavigate();

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  const handleHeroSearch = () => {
    const query: Record<string, string> = {};
    if (checkIn) query.checkIn = checkIn;
    if (checkOut) query.checkOut = checkOut;
    navigate({ to: "/rooms", search: query as never });
  };

  return (
    <Layout fullWidth>
      {/* ── Hero ── */}
      <section className="relative min-h-[640px] flex items-center justify-center text-center overflow-hidden">
        {/* Background image with overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "url('/assets/generated/hero-guesthouse.dim_1400x700.jpg')",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(160deg, oklch(0.3 0.22 264 / 0.82) 0%, oklch(0.45 0.24 264 / 0.70) 55%, oklch(0.55 0.2 220 / 0.55) 100%)",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative z-10 px-4 py-20 max-w-4xl mx-auto w-full"
        >
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-tight mb-4 drop-shadow-lg">
            Welcome to StayEase
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/85 mb-10 max-w-2xl mx-auto">
            Discover handpicked guest houses and boutique retreats. Book with
            confidence.
          </p>

          {/* Search bar */}
          <div className="bg-card/95 backdrop-blur-sm rounded-2xl p-4 shadow-elevated max-w-2xl mx-auto mb-8">
            <div className="flex flex-col sm:flex-row gap-3 items-stretch">
              <div className="flex-1 flex flex-col">
                <label
                  htmlFor="hero-checkin-input"
                  className="text-xs font-semibold text-muted-foreground mb-1 ml-1"
                >
                  Check-in
                </label>
                <div className="flex items-center gap-2 border border-input bg-background rounded-lg px-3 py-2">
                  <Calendar className="h-4 w-4 text-primary shrink-0" />
                  <input
                    id="hero-checkin-input"
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    data-ocid="hero-checkin"
                    className="flex-1 bg-transparent text-foreground text-sm focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex-1 flex flex-col">
                <label
                  htmlFor="hero-checkout-input"
                  className="text-xs font-semibold text-muted-foreground mb-1 ml-1"
                >
                  Check-out
                </label>
                <div className="flex items-center gap-2 border border-input bg-background rounded-lg px-3 py-2">
                  <Calendar className="h-4 w-4 text-primary shrink-0" />
                  <input
                    id="hero-checkout-input"
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    data-ocid="hero-checkout"
                    className="flex-1 bg-transparent text-foreground text-sm focus:outline-none"
                  />
                </div>
              </div>
              <div className="flex items-end">
                <button
                  type="button"
                  onClick={handleHeroSearch}
                  data-ocid="hero-search-btn"
                  className="flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold text-sm transition-smooth hover:opacity-90 hover:scale-105 shadow-md w-full justify-center"
                  style={{
                    background: "oklch(0.68 0.21 63)",
                    color: "oklch(0.98 0 0)",
                  }}
                >
                  <Search className="h-4 w-4" /> Search
                </button>
              </div>
            </div>
          </div>

          {/* Hero CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/rooms"
              data-ocid="hero-cta-primary"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-lg transition-smooth hover:opacity-90 hover:scale-105 shadow-elevated"
              style={{
                background: "oklch(0.68 0.21 63)",
                color: "oklch(0.98 0 0)",
              }}
            >
              Browse Rooms <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              to="/booking"
              data-ocid="hero-cta-secondary"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary-foreground/10 text-primary-foreground border-2 border-primary-foreground/40 rounded-xl font-bold text-lg transition-smooth hover:bg-primary-foreground/20"
            >
              Book Now
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ── Featured Rooms ── */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
                Featured Rooms
              </h2>
              <p className="text-muted-foreground mt-1">
                Handpicked stays for your perfect getaway
              </p>
            </div>
            <Link
              to="/rooms"
              data-ocid="featured-view-all"
              className="text-primary hover:text-primary/80 font-medium text-sm flex items-center gap-1 transition-colors"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {isLoading ? (
            <div className="flex justify-center py-16">
              <Spinner size="lg" />
            </div>
          ) : featuredRooms.length === 0 ? (
            <div
              data-ocid="featured-empty"
              className="text-center py-20 rounded-2xl border border-border bg-muted/20"
            >
              <div className="h-16 w-16 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-4">
                <BadgeCheck className="h-8 w-8 text-muted-foreground" />
              </div>
              <p className="text-lg font-semibold text-foreground mb-2">
                No rooms yet — check back soon!
              </p>
              <p className="text-muted-foreground text-sm">
                We're adding new properties regularly.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredRooms.map((room, i) => (
                <motion.div
                  key={room.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  <RoomCard room={room} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              Why Choose StayEase?
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              We go the extra mile so your stay is unforgettable.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="bg-card rounded-2xl p-7 border-2 border-primary/15 shadow-subtle text-center transition-smooth hover:shadow-elevated hover:-translate-y-1 hover:border-primary/40"
              >
                <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
                  <Icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-display font-bold text-foreground text-xl mb-2">
                  {title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section
        className="py-16"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.45 0.24 264) 0%, oklch(0.55 0.24 264) 60%, oklch(0.62 0.2 240) 100%)",
        }}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map(({ value, suffix, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-primary-foreground"
              >
                <div className="font-display text-4xl md:text-5xl font-bold mb-1">
                  <AnimatedCounter target={value} suffix={suffix} />
                </div>
                <div className="text-primary-foreground/75 text-sm font-medium">
                  {label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
              What Our Guests Say
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Real stories from real travelers who loved their stay.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(({ name, role, rating, quote }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="bg-card rounded-2xl p-6 border border-border shadow-subtle hover:shadow-elevated transition-smooth"
              >
                <div className="flex gap-0.5 mb-4">
                  {"★"
                    .repeat(rating)
                    .split("")
                    .map((_, j) => (
                      <Star
                        key={`${name}-star-${j + 1}`}
                        className="h-4 w-4 fill-current"
                        style={{ color: "oklch(0.68 0.21 63)" }}
                      />
                    ))}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5 italic">
                  "{quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/15 flex items-center justify-center text-primary font-display font-bold text-lg">
                    {name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm">
                      {name}
                    </p>
                    <p className="text-xs text-muted-foreground">{role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section
        className="py-20 text-center"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.62 0.22 63) 0%, oklch(0.68 0.21 45) 100%)",
        }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-accent-foreground mb-4">
              Ready to Book Your Stay?
            </h2>
            <p className="text-accent-foreground/85 mb-8 max-w-md mx-auto text-lg">
              Join hundreds of happy guests who found their perfect retreat with
              StayEase.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/rooms"
                data-ocid="cta-browse"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-card text-primary rounded-xl font-bold text-lg transition-smooth hover:opacity-90 hover:scale-105 shadow-elevated"
              >
                Browse Rooms <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/register"
                data-ocid="cta-signup"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-accent-foreground/10 text-accent-foreground border-2 border-accent-foreground/30 rounded-xl font-bold text-lg transition-smooth hover:bg-accent-foreground/20"
              >
                Create Free Account
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
