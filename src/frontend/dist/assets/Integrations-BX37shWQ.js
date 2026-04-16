import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, k as CTAButton, l as CircleCheck, L as Link, o as LeadModal } from "./index-DufOvg7n.js";
import { S as SectionHeader } from "./SectionHeader-mc63aCh6.js";
import { A as ArrowRight } from "./arrow-right-C8TpmL1R.js";
import { R as RefreshCcw } from "./refresh-ccw-D7j2HcaT.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
  ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
  ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
];
const Database = createLucideIcon("database", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z", key: "hou9p0" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }]
];
const ShoppingBag = createLucideIcon("shopping-bag", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", key: "wrbu53" }],
  ["path", { d: "M15 18H9", key: "1lyqi6" }],
  [
    "path",
    {
      d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
      key: "lysw3i"
    }
  ],
  ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
  ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }]
];
const Truck = createLucideIcon("truck", __iconNode$1);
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
      d: "M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2",
      key: "q3hayz"
    }
  ],
  ["path", { d: "m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06", key: "1go1hn" }],
  ["path", { d: "m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8", key: "qlwsc0" }]
];
const Webhook = createLucideIcon("webhook", __iconNode);
const INTEGRATION_CATEGORIES = [
  {
    icon: CreditCard,
    label: "Payment Gateways",
    items: ["Razorpay", "PayU", "Stripe", "CCAvenue", "PayTM"]
  },
  {
    icon: ShoppingBag,
    label: "E-Commerce",
    items: [
      "Shopify",
      "WooCommerce",
      "Amazon Seller",
      "Flipkart Seller",
      "Magento"
    ]
  },
  {
    icon: Truck,
    label: "Logistics & Shipping",
    items: ["Shiprocket", "Delhivery", "DTDC", "Bluedart", "FedEx India"]
  },
  {
    icon: Database,
    label: "CRMs & Other Tools",
    items: ["Salesforce", "HubSpot", "Tally", "Zoho CRM", "Google Workspace"]
  },
  {
    icon: Webhook,
    label: "Custom APIs",
    items: [
      "REST API integration",
      "GraphQL endpoints",
      "Webhook receivers",
      "Batch sync jobs",
      "EDI formats"
    ]
  }
];
const BENEFITS = [
  {
    icon: Database,
    headline: "Single source of truth",
    body: "All your data in one place. No more exporting from one system, formatting, and importing into another."
  },
  {
    icon: RefreshCcw,
    headline: "Real-time sync",
    body: "When a sale happens on Shopify, Odoo updates immediately. No batch jobs running at midnight, no gaps."
  },
  {
    icon: CircleCheck,
    headline: "No duplicate data entry",
    body: "Your team enters data once. Everything flows to the right system automatically. Errors drop dramatically."
  }
];
const HOW_WE_WORK = [
  {
    step: "01",
    label: "Understand the data flow",
    desc: "We map what data needs to move between which systems, in which direction, at what frequency."
  },
  {
    step: "02",
    label: "Assess the APIs",
    desc: "We review both systems' API documentation and identify any limitations upfront."
  },
  {
    step: "03",
    label: "Build in staging",
    desc: "All integration work is done in a staging environment first — nothing touches production during development."
  },
  {
    step: "04",
    label: "Test with real data",
    desc: "We run full-cycle tests with actual sample data from your business before going live."
  },
  {
    step: "05",
    label: "Monitor post-go-live",
    desc: "We watch the integration for the first 2-4 weeks to catch any edge cases that didn't show up in testing."
  }
];
const RELATED = [
  {
    slug: "odoo-erp",
    label: "Odoo ERP Platform",
    desc: "The hub that everything integrates into"
  },
  {
    slug: "automation",
    label: "Business Automation",
    desc: "Workflows that run on top of integrations"
  },
  {
    slug: "custom-dev",
    label: "Custom Development",
    desc: "For integrations that APIs alone can't handle"
  }
];
function Integrations() {
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "integrations.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "gradient-primary py-24 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1 rounded-full", children: "Integrations" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-6 max-w-3xl", children: "Connect Odoo to Everything You Already Use" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/85 text-xl max-w-2xl leading-relaxed mb-8", children: "Payment gateways, e-commerce platforms, logistics providers, accounting tools, CRMs — we connect Odoo to your existing stack so data flows automatically, not manually." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        CTAButton,
        {
          label: "Let's Connect Your Systems",
          size: "lg",
          onClick: () => setModalOpen(true),
          "data-ocid": "integrations.hero.primary_button"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          tag: "What We Connect",
          title: "Odoo integrations we've built and delivered",
          subtitle: "If it has an API, we can connect it to Odoo. Here are the systems we work with most often.",
          align: "center"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: [
        INTEGRATION_CATEGORIES.map(({ icon: Icon, label, items }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "bg-card border border-border rounded-2xl p-6 shadow-card hover:shadow-elevated transition-smooth",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-3", children: label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5", children: items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "li",
                {
                  className: "flex items-center gap-2 text-sm text-muted-foreground",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1.5 h-1.5 rounded-full bg-accent shrink-0" }),
                    item
                  ]
                },
                item
              )) })
            ]
          },
          label
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary/5 border border-primary/20 rounded-2xl p-6 shadow-card flex flex-col justify-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2", children: "Don't see your system?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed mb-4", children: "If it has an API or supports webhooks, we can almost certainly integrate it with Odoo. Ask us." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: () => setModalOpen(true),
              className: "inline-flex items-center gap-2 text-accent text-sm font-semibold hover:gap-3 transition-smooth",
              "data-ocid": "integrations.ask_custom.button",
              children: [
                "Ask about your system ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
              ]
            }
          )
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          tag: "Why Integrate?",
          title: "What connected systems actually mean for your team",
          align: "center"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: BENEFITS.map(({ icon: Icon, headline, body }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl p-7 shadow-card flex flex-col gap-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }) }),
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
          tag: "How We Work",
          title: "Our integration delivery process",
          subtitle: "Integrations break when they're rushed. We take the time to do it properly.",
          align: "center"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5", children: HOW_WE_WORK.map(({ step, label, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl p-6 shadow-card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl gradient-primary flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-primary-foreground text-xs", children: step }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2 text-sm", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs leading-relaxed", children: desc })
          ]
        },
        step
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 px-4 bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-2xl mb-6", children: "Related Services" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: RELATED.map(({ slug, label, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: `/services/${slug}`,
          className: "bg-card border border-border rounded-2xl p-6 shadow-card hover:border-accent hover:shadow-elevated transition-smooth group",
          "data-ocid": `integrations.related.${slug}.link`,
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-primary-foreground text-3xl md:text-4xl mb-4", children: "Ready to stop exporting spreadsheets?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-lg mb-8", children: "Tell us which systems you need connected to Odoo. We'll tell you what's possible, how long it takes, and what it costs." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        CTAButton,
        {
          label: "Discuss Your Integration",
          size: "lg",
          onClick: () => setModalOpen(true),
          "data-ocid": "integrations.cta.primary_button"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LeadModal, { open: modalOpen, onClose: () => setModalOpen(false) })
  ] });
}
export {
  Integrations
};
