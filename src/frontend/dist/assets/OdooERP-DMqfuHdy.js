import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, k as CTAButton, l as CircleCheck, L as Link, o as LeadModal } from "./index-Ch0CEJA2.js";
import { S as SectionHeader } from "./SectionHeader-QwpEM75l.js";
import { P as Package } from "./package-BT43UOYr.js";
import { U as Users } from "./users-CJklNJPt.js";
import { Z as Zap } from "./zap-BMDBbWGZ.js";
import { C as ChevronRight } from "./chevron-right-CCDCHZY3.js";
import { A as ArrowRight } from "./arrow-right-B-o1V89n.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16", key: "c24i48" }],
  ["path", { d: "M18 17V9", key: "2bz60n" }],
  ["path", { d: "M13 17V5", key: "1frdt8" }],
  ["path", { d: "M8 17v-3", key: "17ska0" }]
];
const ChartColumn = createLucideIcon("chart-column", __iconNode$2);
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
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
];
const Layers = createLucideIcon("layers", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "8", cy: "21", r: "1", key: "jimo8o" }],
  ["circle", { cx: "19", cy: "21", r: "1", key: "13723u" }],
  [
    "path",
    {
      d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
      key: "9zh506"
    }
  ]
];
const ShoppingCart = createLucideIcon("shopping-cart", __iconNode);
const MODULES = [
  {
    icon: ShoppingCart,
    label: "Sales & CRM",
    desc: "Track leads, manage pipelines, generate quotations automatically."
  },
  {
    icon: Package,
    label: "Inventory",
    desc: "Real-time stock tracking, multi-warehouse, reorder rules."
  },
  {
    icon: ChartColumn,
    label: "Accounting",
    desc: "GST-ready invoicing, bank reconciliation, financial reports."
  },
  {
    icon: Users,
    label: "HR & Payroll",
    desc: "Employee records, leave management, payroll processing."
  },
  {
    icon: Layers,
    label: "Manufacturing",
    desc: "BOMs, work orders, production planning, quality control."
  },
  {
    icon: Zap,
    label: "Project",
    desc: "Task management, time tracking, Gantt views, billing."
  }
];
const BENEFITS = [
  {
    headline: "No More Data Silos",
    body: "Every module talks to every other. A confirmed sale updates inventory, triggers a purchase order, and posts to accounting — automatically."
  },
  {
    headline: "Real-Time Visibility",
    body: "Live dashboards across sales, operations, and finance. No more waiting for end-of-month reports to understand your business."
  },
  {
    headline: "Scales As You Grow",
    body: "Start with 2 modules. Add more as you need. Odoo grows with you without costly migrations or platform changes."
  },
  {
    headline: "Trusted by 15M+ Users",
    body: "Used by companies in 150+ countries across manufacturing, trading, services, and e-commerce. Not a bet — a proven platform."
  }
];
const PROCESS = [
  {
    step: "01",
    label: "Module Selection",
    desc: "We assess your operations and recommend only the modules you actually need — no bloat."
  },
  {
    step: "02",
    label: "Configuration",
    desc: "We set up your workflows, chart of accounts, tax rules, and reports to match your business."
  },
  {
    step: "03",
    label: "Integration",
    desc: "Connect Odoo with your existing tools — payment gateways, ecommerce, logistics APIs."
  },
  {
    step: "04",
    label: "Training",
    desc: "Role-based training for your team so everyone knows exactly what to do on Day 1."
  },
  {
    step: "05",
    label: "Go Live",
    desc: "A supervised go-live with hypercare support for the first 2-4 weeks."
  }
];
const INDUSTRIES = [
  "Manufacturing & Production",
  "Trading & Distribution",
  "Professional Services",
  "E-commerce & Retail",
  "Construction & Real Estate",
  "Food & Beverage"
];
const RELATED = [
  {
    slug: "implementation",
    label: "Implementation",
    desc: "Fresh setup or fixing a broken one"
  },
  {
    slug: "integrations",
    label: "Integrations",
    desc: "Connect Odoo to your other tools"
  },
  {
    slug: "custom-dev",
    label: "Custom Dev",
    desc: "Build what standard modules can't do"
  }
];
function OdooERP() {
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "odoo_erp.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "gradient-primary py-24 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1 rounded-full", children: "ERP Platform" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-6 max-w-3xl", children: "Run Your Entire Business From One Platform" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/85 text-xl max-w-2xl leading-relaxed mb-8", children: "Sales, Inventory, Accounting, HR, Manufacturing, Project — all your operations in Odoo, all connected, all in real time." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CTAButton,
          {
            label: "Book a Free Consultation",
            size: "lg",
            onClick: () => setModalOpen(true),
            "data-ocid": "odoo_erp.hero.primary_button"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          CTAButton,
          {
            label: "See How It Works",
            size: "lg",
            variant: "outline",
            onClick: () => setModalOpen(true),
            "data-ocid": "odoo_erp.hero.secondary_button"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          tag: "What Is Odoo ERP?",
          title: "All the tools your business needs — finally talking to each other",
          subtitle: "Most businesses run on 5–10 disconnected tools. Odoo replaces them all with one integrated platform. Sales, inventory, accounting, HR, manufacturing — every department in sync.",
          align: "center"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: MODULES.map(({ icon: Icon, label, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl p-6 shadow-card hover:shadow-elevated transition-smooth",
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
          tag: "Why Odoo?",
          title: "Real benefits, not buzzwords",
          align: "center"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: BENEFITS.map(({ headline, body }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl p-7 shadow-card flex gap-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-6 h-6 text-accent shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2", children: headline }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: body })
            ] })
          ]
        },
        headline
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          tag: "How We Do It",
          title: "Our Odoo deployment process",
          subtitle: "No surprises. No scope creep. Just a clear path from 'we need Odoo' to 'Odoo is live and our team loves it'.",
          align: "center"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "hidden md:block absolute left-8 top-6 bottom-6 w-0.5 bg-border" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-6", children: PROCESS.map(({ step, label, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-6 items-start", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center shrink-0 shadow-card z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-primary-foreground text-sm", children: step }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-6 flex-1 shadow-card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: desc })
          ] })
        ] }, step)) })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          tag: "Who It's For",
          title: "Industries that run on Odoo",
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
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 px-4 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-2xl mb-6", children: "Related Services" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: RELATED.map(({ slug, label, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: `/services/${slug}`,
          className: "bg-card border border-border rounded-2xl p-6 shadow-card hover:border-accent hover:shadow-elevated transition-smooth group",
          "data-ocid": `odoo_erp.related.${slug}.link`,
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-primary-foreground text-3xl md:text-4xl mb-4", children: "Ready to see Odoo in action?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-lg mb-8", children: "Book a free demo — we'll show you exactly how Odoo would work for your business, with your data, your processes." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        CTAButton,
        {
          label: "Book a Free Demo",
          size: "lg",
          onClick: () => setModalOpen(true),
          "data-ocid": "odoo_erp.cta.primary_button"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LeadModal, { open: modalOpen, onClose: () => setModalOpen(false) })
  ] });
}
export {
  OdooERP
};
