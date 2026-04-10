import { d as useToast, r as reactExports, j as jsxRuntimeExports, S as Spinner } from "./index-BUwMmFMU.js";
import { L as Layout, M as MapPin, P as Phone, a as Mail, b as CircleAlert } from "./Layout-XgbalAGA.js";
import { m as motion } from "./proxy-CzV9CkYo.js";
import { C as Clock } from "./clock-YEp-YQsv.js";
import { c as createLucideIcon } from "./x-BserjJ8_.js";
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
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode);
const contactDetails = [
  {
    icon: MapPin,
    label: "Address",
    value: "123 Oceanview Drive, Santorini, Greece 84700",
    href: void 0
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+1 (555) 012-3456",
    href: "tel:+15550123456"
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@stayease.com",
    href: "mailto:hello@stayease.com"
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Fri 9am–6pm (GMT+2)",
    href: void 0
  }
];
function ContactPage() {
  const { showToast } = useToast();
  const [form, setForm] = reactExports.useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitting, setSubmitting] = reactExports.useState(false);
  const update = (field, value) => setForm((f) => ({ ...f, [field]: value }));
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    showToast(
      "Message sent! We'll get back to you within 24 hours.",
      "success"
    );
    setForm({ name: "", email: "", subject: "", message: "" });
    setSubmitting(false);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { fullWidth: true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 text-center",
        style: {
          background: "linear-gradient(135deg, oklch(0.45 0.24 264) 0%, oklch(0.58 0.22 264) 60%, oklch(0.65 0.18 220) 100%)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6 },
            className: "container mx-auto px-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl md:text-6xl font-bold text-primary-foreground mb-4 drop-shadow-md", children: "Contact Us" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl text-primary-foreground/85 max-w-xl mx-auto", children: "Have questions or need assistance? We'd love to hear from you and will respond as soon as possible." })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-background py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: -24 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.6 },
          className: "lg:col-span-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-7", children: "Get in Touch" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-5 mb-10", children: contactDetails.map(({ icon: Icon, label, value, href }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, x: -16 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { delay: i * 0.1, duration: 0.45 },
                className: "flex items-start gap-4",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-5 w-5 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mb-0.5", children: label }),
                    href ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "a",
                      {
                        href,
                        className: "text-muted-foreground text-sm hover:text-primary transition-colors",
                        children: value
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: value })
                  ] })
                ]
              },
              label
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl overflow-hidden border border-border bg-muted/30 h-52 flex items-center justify-center relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0 opacity-20",
                  style: {
                    backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 40px, oklch(0.55 0.24 264 / 0.3) 40px, oklch(0.55 0.24 264 / 0.3) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, oklch(0.55 0.24 264 / 0.3) 40px, oklch(0.55 0.24 264 / 0.3) 41px)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 text-center px-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-6 w-6 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mb-1", children: "Santorini, Greece" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "123 Oceanview Drive, 84700" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: "https://maps.google.com/?q=Santorini,Greece",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "inline-block mt-3 text-xs text-primary font-medium hover:underline",
                    children: "Open in Google Maps →"
                  }
                )
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, x: 24 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.6, delay: 0.1 },
          className: "lg:col-span-3",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border shadow-subtle p-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground mb-7", children: "Send a Message" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "label",
                    {
                      htmlFor: "c-name",
                      className: "block text-sm font-semibold text-foreground mb-1.5",
                      children: [
                        "Full Name ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "c-name",
                      type: "text",
                      required: true,
                      value: form.name,
                      onChange: (e) => update("name", e.target.value),
                      "data-ocid": "contact-name",
                      className: "input-field w-full",
                      placeholder: "Jane Smith"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "label",
                    {
                      htmlFor: "c-email",
                      className: "block text-sm font-semibold text-foreground mb-1.5",
                      children: [
                        "Email Address",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "c-email",
                      type: "email",
                      required: true,
                      value: form.email,
                      onChange: (e) => update("email", e.target.value),
                      "data-ocid": "contact-email",
                      className: "input-field w-full",
                      placeholder: "you@example.com"
                    }
                  )
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "label",
                  {
                    htmlFor: "c-subject",
                    className: "block text-sm font-semibold text-foreground mb-1.5",
                    children: [
                      "Subject ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "c-subject",
                    type: "text",
                    required: true,
                    value: form.subject,
                    onChange: (e) => update("subject", e.target.value),
                    "data-ocid": "contact-subject",
                    className: "input-field w-full",
                    placeholder: "How can we help you?"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "label",
                  {
                    htmlFor: "c-message",
                    className: "block text-sm font-semibold text-foreground mb-1.5",
                    children: [
                      "Message ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    id: "c-message",
                    required: true,
                    rows: 6,
                    value: form.message,
                    onChange: (e) => update("message", e.target.value),
                    "data-ocid": "contact-message",
                    className: "input-field w-full resize-none",
                    placeholder: "Tell us how we can help..."
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "submit",
                  disabled: submitting,
                  "data-ocid": "contact-submit",
                  className: "btn-primary w-full py-3.5 text-base font-bold disabled:opacity-50 flex items-center justify-center gap-2",
                  children: submitting ? /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, { size: "sm", className: "mx-auto" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "h-4 w-4" }),
                    " Send Message"
                  ] })
                }
              )
            ] })
          ] })
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/30 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        className: "flex flex-col sm:flex-row items-center justify-center gap-4 rounded-2xl border-2 border-destructive/25 bg-destructive/5 px-8 py-5 max-w-3xl mx-auto",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-full bg-destructive/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "h-5 w-5 text-destructive" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center sm:text-left", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: "Emergency / Urgent Assistance" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-0.5", children: "For immediate help during your stay, call our 24/7 emergency line:" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "tel:+15559999999",
              className: "shrink-0 px-5 py-2.5 bg-destructive text-destructive-foreground rounded-lg font-bold text-sm transition-smooth hover:opacity-90 hover:scale-105",
              children: "+1 (555) 999-9999"
            }
          )
        ]
      }
    ) }) })
  ] });
}
export {
  ContactPage as default
};
