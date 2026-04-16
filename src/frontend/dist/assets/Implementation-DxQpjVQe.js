import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, k as CTAButton, l as CircleCheck, L as Link, o as LeadModal } from "./index-DufOvg7n.js";
import { S as SectionHeader } from "./SectionHeader-mc63aCh6.js";
import { T as TriangleAlert } from "./triangle-alert-B2AOtLAl.js";
import { C as Clock } from "./clock-B6yS1lVc.js";
import { S as Shield } from "./shield-DbdxMnY6.js";
import { C as ChevronRight } from "./chevron-right-CA4aMEoC.js";
import { A as ArrowRight } from "./arrow-right-C8TpmL1R.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M7 10v12", key: "1qc93n" }],
  [
    "path",
    {
      d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z",
      key: "emmmcr"
    }
  ]
];
const ThumbsUp = createLucideIcon("thumbs-up", __iconNode);
const HONEST_POINTS = [
  {
    icon: Clock,
    headline: "Realistic timelines — upfront",
    body: "We tell you exactly how long it'll take before we start. If something comes up that changes the scope, you'll know before we spend a rupee more."
  },
  {
    icon: Shield,
    headline: "No hidden fees",
    body: "Fixed-price projects where possible. Time-and-material only when the scope genuinely requires it. You always know what you're paying."
  },
  {
    icon: ThumbsUp,
    headline: "Phased rollout available",
    body: "You don't have to switch everything at once. We can go live module-by-module to reduce risk and let your team adapt."
  },
  {
    icon: CircleCheck,
    headline: "Post-live support included",
    body: "The first 30 days after go-live are the hardest. Our support is included in every project — no upsell required."
  }
];
const PROCESS = [
  {
    step: "01",
    label: "GAP Analysis",
    desc: "We document your current processes, pain points, and what needs to change. This is where we catch problems before they become expensive."
  },
  {
    step: "02",
    label: "Requirements",
    desc: "A detailed scope document you sign off on. No surprises later."
  },
  {
    step: "03",
    label: "Configuration",
    desc: "We build your Odoo environment in a staging system first — fully configured for your business before anyone goes near production."
  },
  {
    step: "04",
    label: "Testing",
    desc: "UAT with your team. We fix, you approve. No shortcuts."
  },
  {
    step: "05",
    label: "Training",
    desc: "Role-based sessions — sales team, warehouse staff, finance team, admins all get relevant training."
  },
  {
    step: "06",
    label: "Go Live",
    desc: "Supervised launch with Rootlevel team on standby. We stay close for 4 weeks post-launch."
  }
];
const INDUSTRIES = [
  "Manufacturing & Production",
  "Trading & Distribution",
  "Professional Services",
  "E-commerce & Retail",
  "Logistics & Supply Chain",
  "Healthcare & Pharma"
];
const RELATED = [
  {
    slug: "odoo-erp",
    label: "Odoo ERP Platform",
    desc: "All modules, fully connected"
  },
  {
    slug: "training-support",
    label: "Training & Support",
    desc: "Post-live confidence and ongoing help"
  },
  {
    slug: "custom-dev",
    label: "Custom Development",
    desc: "When standard modules aren't enough"
  }
];
function Implementation() {
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "implementation.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "gradient-primary py-24 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1 rounded-full", children: "Implementation" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-6 max-w-3xl", children: "New to Odoo? Or Starting Over? We Do It Right." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/85 text-xl max-w-2xl leading-relaxed mb-8", children: "Whether you're implementing Odoo for the first time or fixing a previous attempt that didn't go well — we've seen it all, and we know how to make it work." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CTAButton,
          {
            label: "Start Your Implementation",
            size: "lg",
            onClick: () => setModalOpen(true),
            "data-ocid": "implementation.hero.primary_button"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CTAButton,
          {
            label: "Fix a Broken Setup",
            size: "lg",
            variant: "outline",
            onClick: () => setModalOpen(true),
            "data-ocid": "implementation.hero.secondary_button"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-12 px-4 bg-accent/5 border-y border-accent/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto flex gap-5 items-start", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-6 h-6 text-accent" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-semibold text-foreground text-lg mb-2", children: "Had a bad Odoo experience? You're not alone." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground leading-relaxed max-w-3xl", children: "We've helped dozens of businesses recover from poorly done implementations — missing configurations, wrong chart of accounts, data that never got migrated properly. We don't blame the previous team; we just focus on getting you to where you should be. No drama, no judgment, just clean work." })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          tag: "What We Cover",
          title: "Full-cycle implementation, done honestly",
          subtitle: "From fresh deployments for new Odoo users to complete overhauls for businesses that need a reset — we cover all scenarios.",
          align: "center"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: HONEST_POINTS.map(({ icon: Icon, headline, body }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl p-7 shadow-card flex gap-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2", children: headline }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: body })
            ] })
          ]
        },
        headline
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          tag: "Our Process",
          title: "How we run an Odoo implementation",
          subtitle: "Six clear phases. You're involved at every step. Nothing happens without your sign-off.",
          align: "center"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5", children: PROCESS.map(({ step, label, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl p-6 shadow-card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl gradient-primary flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-primary-foreground text-xs", children: step }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: desc })
          ]
        },
        step
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          tag: "Who We've Done This For",
          title: "Industries we've implemented Odoo in",
          align: "center"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap justify-center gap-3", children: INDUSTRIES.map((industry) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "span",
        {
          className: "inline-flex items-center gap-2 px-5 py-2.5 bg-card border border-border rounded-full text-sm font-medium text-foreground shadow-card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "w-3.5 h-3.5 text-accent" }),
            industry
          ]
        },
        industry
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 px-4 bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-2xl mb-6", children: "Related Services" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: RELATED.map(({ slug, label, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: `/services/${slug}`,
          className: "bg-card border border-border rounded-2xl p-6 shadow-card hover:border-accent hover:shadow-elevated transition-smooth group",
          "data-ocid": `implementation.related.${slug}.link`,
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-primary-foreground text-3xl md:text-4xl mb-4", children: "Let's talk about your implementation" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-lg mb-8", children: "Fresh start or recovery — tell us where you are, and we'll tell you honestly what it'll take to get you live." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        CTAButton,
        {
          label: "Book a Free GAP Review",
          size: "lg",
          onClick: () => setModalOpen(true),
          "data-ocid": "implementation.cta.primary_button"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LeadModal, { open: modalOpen, onClose: () => setModalOpen(false) })
  ] });
}
export {
  Implementation
};
