import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, k as CTAButton, M as MessageCircle, l as CircleCheck, L as Link, o as LeadModal } from "./index-Ch0CEJA2.js";
import { S as SectionHeader } from "./SectionHeader-QwpEM75l.js";
import { U as Users } from "./users-CJklNJPt.js";
import { S as Shield } from "./shield-C_rQ1LpP.js";
import { Z as Zap } from "./zap-BMDBbWGZ.js";
import { C as Clock } from "./clock-Z6GPmo6y.js";
import { A as ArrowRight } from "./arrow-right-B-o1V89n.js";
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
      d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
      key: "1xhozi"
    }
  ]
];
const Headphones = createLucideIcon("headphones", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.93 4.93 4.24 4.24", key: "1ymg45" }],
  ["path", { d: "m14.83 9.17 4.24-4.24", key: "1cb5xl" }],
  ["path", { d: "m14.83 14.83 4.24 4.24", key: "q42g0n" }],
  ["path", { d: "m9.17 14.83-4.24 4.24", key: "bqpfvv" }],
  ["circle", { cx: "12", cy: "12", r: "4", key: "4exip2" }]
];
const LifeBuoy = createLucideIcon("life-buoy", __iconNode);
const TRAINING_TYPES = [
  {
    icon: Users,
    label: "User Training",
    desc: "Role-based sessions for your day-to-day users — sales team, warehouse staff, finance team. Practical, hands-on, using your actual data."
  },
  {
    icon: Shield,
    label: "Admin Training",
    desc: "For your internal Odoo administrator. Configuration, user management, basic troubleshooting, access controls."
  },
  {
    icon: MessageCircle,
    label: "Module-Specific Deep Dives",
    desc: "When your team needs to master a specific module — inventory, accounting, manufacturing — we go deep, at your pace."
  }
];
const SUPPORT_TIERS = [
  {
    name: "Basic",
    icon: LifeBuoy,
    price: "Email / Ticket",
    features: [
      "Email and ticket support",
      "Response within 24 business hours",
      "Bug fixes and configuration help",
      "Monthly status report"
    ],
    ideal: "Small teams, stable setups",
    highlight: false
  },
  {
    name: "Standard",
    icon: Headphones,
    price: "Dedicated Support Hours",
    features: [
      "Everything in Basic",
      "Dedicated support hours per month",
      "Response within 4 business hours",
      "Proactive health checks",
      "Minor enhancements included"
    ],
    ideal: "Growing teams with regular changes",
    highlight: true
  },
  {
    name: "Enterprise",
    icon: Zap,
    price: "Dedicated Consultant",
    features: [
      "Everything in Standard",
      "Named consultant for your account",
      "Priority response (same day / next day)",
      "Quarterly business reviews",
      "Access to custom dev pool"
    ],
    ideal: "Large deployments, complex operations",
    highlight: false
  }
];
const BENEFITS = [
  {
    headline: "Confident users make fewer errors",
    body: "Trained users don't guess. They know exactly what to click, what to check, and when to escalate — which means fewer mistakes in your data."
  },
  {
    headline: "Fast issue resolution",
    body: "When something breaks, your team knows who to call. We respond within our committed SLA, every time."
  },
  {
    headline: "We improve as your needs change",
    body: "Business processes change. Odoo needs to keep up. Ongoing support means we make adjustments as your business evolves."
  }
];
const RELATED = [
  {
    slug: "implementation",
    label: "Implementation",
    desc: "Training is part of every go-live"
  },
  {
    slug: "custom-dev",
    label: "Custom Development",
    desc: "When your team needs new capabilities"
  },
  {
    slug: "odoo-erp",
    label: "Odoo ERP Platform",
    desc: "Understanding the platform you're training on"
  }
];
function TrainingSupport() {
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [selectedTier, setSelectedTier] = reactExports.useState("Standard");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "training_support.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "gradient-primary py-24 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1 rounded-full", children: "Training & Support" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-6 max-w-3xl", children: "We Don't Leave After Go-Live" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/85 text-xl max-w-2xl leading-relaxed mb-8", children: "User training, admin training, helpdesk, and ongoing support — so your team stays confident and your Odoo keeps running smoothly, long after we deliver the project." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CTAButton,
          {
            label: "Get a Support Plan",
            size: "lg",
            onClick: () => setModalOpen(true),
            "data-ocid": "training_support.hero.primary_button"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CTAButton,
          {
            label: "Book a Training Session",
            size: "lg",
            variant: "outline",
            onClick: () => setModalOpen(true),
            "data-ocid": "training_support.hero.secondary_button"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          tag: "Training",
          title: "Training that actually sticks",
          subtitle: "Generic video tutorials don't work for ERP. We train your team in your Odoo environment, on your data, doing your actual workflows.",
          align: "center"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: TRAINING_TYPES.map(({ icon: Icon, label, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl p-7 shadow-card hover:shadow-elevated transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: desc })
          ]
        },
        label
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          tag: "Support Plans",
          title: "Ongoing support that matches your needs",
          subtitle: "Three tiers — pick what fits your team size and how actively you use Odoo.",
          align: "center"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: SUPPORT_TIERS.map(
        ({ name, icon: Icon, price, features, ideal, highlight }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setSelectedTier(name),
            onKeyDown: (e) => e.key === "Enter" && setSelectedTier(name),
            className: `bg-card rounded-2xl p-7 shadow-card cursor-pointer transition-smooth border-2 text-left w-full ${selectedTier === name ? "border-accent shadow-elevated" : highlight ? "border-primary/30" : "border-border"}`,
            "data-ocid": `training_support.tier.${name.toLowerCase()}.card`,
            children: [
              highlight && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-3 bg-accent/10 px-3 py-1 rounded-full", children: "Most Popular" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-xl mb-1", children: name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent text-sm font-semibold mb-4", children: price }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 mb-6", children: features.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "li",
                {
                  className: "flex items-start gap-2 text-sm text-muted-foreground",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-accent shrink-0 mt-0.5" }),
                    f
                  ]
                },
                f
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground border-t border-border pt-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: "Ideal for:" }),
                " ",
                ideal
              ] })
            ]
          },
          name
        )
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mt-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-4", children: "All plans are customised to your actual usage. Pricing based on scope of Odoo and team size." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CTAButton,
          {
            label: "Get a Support Quote",
            size: "md",
            onClick: () => setModalOpen(true),
            "data-ocid": "training_support.support_quote.primary_button"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          tag: "Why It Matters",
          title: "What ongoing support actually does for your business",
          align: "center"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: BENEFITS.map(({ headline, body }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl p-7 shadow-card flex flex-col gap-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-6 h-6 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: headline }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: body })
          ]
        },
        headline
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 px-4 bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-2xl mb-6", children: "Related Services" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: RELATED.map(({ slug, label, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: `/services/${slug}`,
          className: "bg-card border border-border rounded-2xl p-6 shadow-card hover:border-accent hover:shadow-elevated transition-smooth group",
          "data-ocid": `training_support.related.${slug}.link`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1 group-hover:text-accent transition-colors", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mb-3", children: desc }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-accent text-xs font-semibold", children: [
              "Learn more ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-3 h-3" })
            ] })
          ]
        },
        slug
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 gradient-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-3xl mx-auto text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-primary-foreground text-3xl md:text-4xl mb-4", children: "Your team shouldn't be guessing in Odoo" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-lg mb-8", children: "Whether you need a one-off training session or an ongoing support partner — we're here. Tell us what you need." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        CTAButton,
        {
          label: "Book a Training or Support Call",
          size: "lg",
          onClick: () => setModalOpen(true),
          "data-ocid": "training_support.cta.primary_button"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LeadModal, { open: modalOpen, onClose: () => setModalOpen(false) })
  ] });
}
export {
  TrainingSupport
};
