import { AlertCircle, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Layout } from "../components/Layout";
import { Spinner } from "../components/ui/Spinner";
import { useToast } from "../context/ToastContext";

// ─── Data ─────────────────────────────────────────────────────────────────────

const contactDetails = [
  {
    icon: MapPin,
    label: "Address",
    value: "123 Oceanview Drive, Santorini, Greece 84700",
    href: undefined,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 012-3456",
    href: "tel:+15550123456",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@stayease.com",
    href: "mailto:hello@stayease.com",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Fri 9am–6pm (GMT+2)",
    href: undefined,
  },
];

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ContactPage() {
  const { showToast } = useToast();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const update = (field: keyof FormState, value: string) =>
    setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    showToast(
      "Message sent! We'll get back to you within 24 hours.",
      "success",
    );
    setForm({ name: "", email: "", subject: "", message: "" });
    setSubmitting(false);
  };

  return (
    <Layout fullWidth>
      {/* ── Hero Banner ── */}
      <section
        className="py-20 text-center"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.45 0.24 264) 0%, oklch(0.58 0.22 264) 60%, oklch(0.65 0.18 220) 100%)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="container mx-auto px-4"
        >
          <h1 className="font-display text-5xl md:text-6xl font-bold text-primary-foreground mb-4 drop-shadow-md">
            Contact Us
          </h1>
          <p className="text-xl text-primary-foreground/85 max-w-xl mx-auto">
            Have questions or need assistance? We'd love to hear from you and
            will respond as soon as possible.
          </p>
        </motion.div>
      </section>

      {/* ── Main Content ── */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <h2 className="font-display text-2xl font-bold text-foreground mb-7">
                Get in Touch
              </h2>
              <div className="space-y-5 mb-10">
                {contactDetails.map(({ icon: Icon, label, value, href }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.45 }}
                    className="flex items-start gap-4"
                  >
                    <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-0.5">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="text-muted-foreground text-sm hover:text-primary transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-muted-foreground text-sm">{value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="rounded-2xl overflow-hidden border border-border bg-muted/30 h-52 flex items-center justify-center relative">
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(0deg, transparent, transparent 40px, oklch(0.55 0.24 264 / 0.3) 40px, oklch(0.55 0.24 264 / 0.3) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, oklch(0.55 0.24 264 / 0.3) 40px, oklch(0.55 0.24 264 / 0.3) 41px)",
                  }}
                />
                <div className="relative z-10 text-center px-4">
                  <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <p className="text-sm font-semibold text-foreground mb-1">
                    Santorini, Greece
                  </p>
                  <p className="text-xs text-muted-foreground">
                    123 Oceanview Drive, 84700
                  </p>
                  <a
                    href="https://maps.google.com/?q=Santorini,Greece"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-3 text-xs text-primary font-medium hover:underline"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-3"
            >
              <div className="bg-card rounded-2xl border border-border shadow-subtle p-8">
                <h2 className="font-display text-2xl font-bold text-foreground mb-7">
                  Send a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="c-name"
                        className="block text-sm font-semibold text-foreground mb-1.5"
                      >
                        Full Name <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        data-ocid="contact-name"
                        className="input-field w-full"
                        placeholder="Jane Smith"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="c-email"
                        className="block text-sm font-semibold text-foreground mb-1.5"
                      >
                        Email Address{" "}
                        <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => update("email", e.target.value)}
                        data-ocid="contact-email"
                        className="input-field w-full"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="c-subject"
                      className="block text-sm font-semibold text-foreground mb-1.5"
                    >
                      Subject <span className="text-destructive">*</span>
                    </label>
                    <input
                      id="c-subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => update("subject", e.target.value)}
                      data-ocid="contact-subject"
                      className="input-field w-full"
                      placeholder="How can we help you?"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="c-message"
                      className="block text-sm font-semibold text-foreground mb-1.5"
                    >
                      Message <span className="text-destructive">*</span>
                    </label>
                    <textarea
                      id="c-message"
                      required
                      rows={6}
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                      data-ocid="contact-message"
                      className="input-field w-full resize-none"
                      placeholder="Tell us how we can help..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    data-ocid="contact-submit"
                    className="btn-primary w-full py-3.5 text-base font-bold disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <Spinner size="sm" className="mx-auto" />
                    ) : (
                      <>
                        <Send className="h-4 w-4" /> Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Emergency Contact Banner ── */}
      <section className="bg-muted/30 py-8">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 rounded-2xl border-2 border-destructive/25 bg-destructive/5 px-8 py-5 max-w-3xl mx-auto"
          >
            <div className="h-10 w-10 rounded-full bg-destructive/10 flex items-center justify-center shrink-0">
              <AlertCircle className="h-5 w-5 text-destructive" />
            </div>
            <div className="text-center sm:text-left">
              <p className="font-semibold text-foreground text-sm">
                Emergency / Urgent Assistance
              </p>
              <p className="text-muted-foreground text-xs mt-0.5">
                For immediate help during your stay, call our 24/7 emergency
                line:
              </p>
            </div>
            <a
              href="tel:+15559999999"
              className="shrink-0 px-5 py-2.5 bg-destructive text-destructive-foreground rounded-lg font-bold text-sm transition-smooth hover:opacity-90 hover:scale-105"
            >
              +1 (555) 999-9999
            </a>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}
