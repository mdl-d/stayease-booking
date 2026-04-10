import { Link } from "@tanstack/react-router";
import {
  Award,
  Car,
  Coffee,
  Dumbbell,
  Heart,
  Home,
  MapPin,
  Users,
  Utensils,
  Wifi,
} from "lucide-react";
import { motion } from "motion/react";
import { Layout } from "../components/Layout";

// ─── Data ─────────────────────────────────────────────────────────────────────

const missionFeatures = [
  "Comfortable Rooms with premium furnishings",
  "Friendly, attentive staff at your service",
  "Prime Location close to local attractions",
  "Modern Amenities for work and leisure",
];

const team = [
  {
    name: "Elena Papadopoulos",
    role: "General Manager",
    initials: "EP",
    bio: "With 15 years in hospitality, Elena ensures every guest experiences the warmth of true Greek hospitality.",
  },
  {
    name: "Marcus Rivera",
    role: "Front Desk Manager",
    initials: "MR",
    bio: "Marcus leads our front desk team with a passion for creating welcoming first impressions that last.",
  },
  {
    name: "Yuki Tanaka",
    role: "Head of Housekeeping",
    initials: "YT",
    bio: "Yuki's meticulous standards ensure every room is immaculate and every detail is perfect for your arrival.",
  },
];

const amenities = [
  { icon: Wifi, label: "High-Speed WiFi" },
  { icon: Car, label: "Free Parking" },
  { icon: Coffee, label: "Infinity Pool" },
  { icon: Utensils, label: "On-site Restaurant" },
  { icon: Dumbbell, label: "Fitness Center" },
  { icon: MapPin, label: "Concierge Service" },
];

const stats = [
  { value: "500+", label: "Happy Guests" },
  { value: "20+", label: "Room Types" },
  { value: "5★", label: "Average Rating" },
  { value: "10+", label: "Years Experience" },
];

const values = [
  {
    icon: Home,
    title: "Curated Properties",
    desc: "Every room is hand-picked and verified by our team for quality, comfort and character.",
  },
  {
    icon: Users,
    title: "Community First",
    desc: "We connect travelers with local hosts who share their passion for true hospitality.",
  },
  {
    icon: Award,
    title: "Quality Guaranteed",
    desc: "Our rating system ensures consistent, high-quality experiences on every visit.",
  },
  {
    icon: Heart,
    title: "Guest Wellbeing",
    desc: "Your comfort and safety are our top priority from the moment you book to check-out.",
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <Layout fullWidth>
      {/* ── Hero Banner ── */}
      <section
        className="relative py-24 text-center overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.45 0.24 264) 0%, oklch(0.58 0.22 264) 60%, oklch(0.65 0.18 220) 100%)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="container mx-auto px-4 relative z-10"
        >
          <h1 className="font-display text-5xl md:text-6xl font-bold text-primary-foreground mb-4 drop-shadow-md">
            About StayEase
          </h1>
          <p className="text-xl text-primary-foreground/85 max-w-2xl mx-auto leading-relaxed">
            We believe everyone deserves a perfect place to rest. Since 2014,
            we've been helping travelers discover their home away from home.
          </p>
        </motion.div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="bg-primary py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map(({ value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-primary-foreground"
              >
                <div className="font-display text-4xl font-bold mb-1">
                  {value}
                </div>
                <div className="text-primary-foreground/70 text-sm font-medium">
                  {label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission Section ── */}
      <section className="bg-background py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-5">
                Our Mission
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                StayEase was founded with a simple mission — make finding the
                perfect guest house as enjoyable as staying in one. What started
                as a small collection of boutique properties in Greece has grown
                into a trusted platform connecting travelers with memorable
                stays worldwide.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Our team personally vets every property, ensuring it meets our
                high standards for comfort, cleanliness, and character. When you
                book with us, you can rest assured you're getting the real deal.
              </p>
              <ul className="space-y-3">
                {missionFeatures.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-3 text-foreground"
                  >
                    <span className="h-5 w-5 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                      <span className="h-2 w-2 rounded-full bg-primary block" />
                    </span>
                    <span className="text-sm font-medium">{feat}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="grid grid-cols-2 gap-4"
            >
              {values.map(({ icon: Icon, title, desc }, i) => (
                <div
                  key={title}
                  className="bg-card rounded-xl p-5 border border-border shadow-subtle hover:shadow-elevated transition-smooth hover:-translate-y-1"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground text-sm mb-1">
                    {title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Team Section ── */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              The passionate people behind your perfect stay.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map(({ name, role, initials, bio }, i) => (
              <motion.div
                key={name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="bg-card rounded-2xl p-7 border border-border shadow-subtle text-center hover:shadow-elevated transition-smooth hover:-translate-y-1"
              >
                <div
                  className="h-20 w-20 rounded-full flex items-center justify-center text-2xl font-display font-bold text-primary-foreground mx-auto mb-5 shadow-md"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.55 0.24 264) 0%, oklch(0.65 0.2 220) 100%)",
                  }}
                >
                  {initials}
                </div>
                <h3 className="font-display font-bold text-foreground text-lg mb-1">
                  {name}
                </h3>
                <p
                  className="text-sm font-semibold mb-3"
                  style={{ color: "oklch(0.68 0.21 63)" }}
                >
                  {role}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Amenities Grid ── */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl font-bold text-foreground mb-3">
              Our Amenities
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Everything you need for a comfortable, memorable stay.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 max-w-4xl mx-auto">
            {amenities.map(({ icon: Icon, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="bg-card rounded-2xl p-5 border border-border shadow-subtle text-center hover:shadow-elevated hover:border-primary/30 transition-smooth hover:-translate-y-1 group"
              >
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <p className="text-xs font-semibold text-foreground leading-tight">
                  {label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact Teaser ── */}
      <section
        className="py-16 text-center"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.95 0.02 264) 0%, oklch(0.98 0.01 0) 100%)",
        }}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-3xl font-bold text-foreground mb-4">
              Have Questions?
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto mb-8">
              Our friendly team is ready to help you plan the perfect stay.
              Reach out any time.
            </p>
            <Link
              to="/contact"
              data-ocid="about-contact-cta"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary text-primary-foreground rounded-xl font-bold text-lg transition-smooth hover:opacity-90 hover:scale-105 shadow-md"
            >
              Contact Us
            </Link>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
