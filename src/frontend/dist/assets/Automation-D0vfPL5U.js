import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, k as CTAButton, l as CircleCheck, L as Link, o as LeadModal } from "./index-Ch0CEJA2.js";
import { S as SectionHeader } from "./SectionHeader-QwpEM75l.js";
import { Z as Zap } from "./zap-BMDBbWGZ.js";
import { R as RefreshCcw } from "./refresh-ccw-lV--R1cJ.js";
import { A as ArrowRight } from "./arrow-right-B-o1V89n.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
];
const Bell = createLucideIcon("bell", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "18", cy: "18", r: "3", key: "1xkwt0" }],
  ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
  ["path", { d: "M6 21V9a9 9 0 0 0 9 9", key: "7kw0sc" }]
];
const GitMerge = createLucideIcon("git-merge", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8", key: "12jkf8" }],
  ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }],
  ["path", { d: "m16 19 2 2 4-4", key: "1b14m6" }]
];
const MailCheck = createLucideIcon("mail-check", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
  ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
  ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }]
];
const Timer = createLucideIcon("timer", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2", key: "by2w9f" }],
  ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4", key: "xkn7yn" }],
  ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2", key: "1cgmvn" }]
];
const Workflow = createLucideIcon("workflow", __iconNode);
const TOOLS = [
  {
    name: "Make (Integromat)",
    logo: "🔁",
    desc: "Visual workflow builder that connects 1,000+ apps. Perfect for complex multi-step automations."
  },
  {
    name: "Zapier",
    logo: "⚡",
    desc: "The fastest way to connect popular apps. Great for quick wins and team-owned automations."
  },
  {
    name: "n8n",
    logo: "🔧",
    desc: "Open-source automation with full control. Ideal when you want workflows hosted on your own infrastructure."
  },
  {
    name: "Odoo Native",
    logo: "🟣",
    desc: "Automated actions, scheduled actions, and server actions — all built into Odoo, no extra tool needed."
  }
];
const BENEFITS = [
  {
    icon: Timer,
    headline: "Hours saved every week",
    body: "Manual data entry, copy-paste between systems, reminder emails — all gone. Your team works on what actually matters."
  },
  {
    icon: CircleCheck,
    headline: "Fewer errors",
    body: "Automation doesn't forget fields, skip steps, or have a bad day. Data flows exactly as configured, every time."
  },
  {
    icon: Zap,
    headline: "Faster response times",
    body: "Leads assigned in seconds. Invoices triggered on delivery. Alerts sent before problems escalate."
  },
  {
    icon: GitMerge,
    headline: "Connect any app to any app",
    body: "Your CRM, ERP, spreadsheets, WhatsApp, email, logistics — we can connect them all into one smooth workflow."
  }
];
const USE_CASES = [
  {
    icon: Workflow,
    label: "Lead Auto-Assignment",
    desc: "New form submission → assigned to the right sales rep in Odoo, WhatsApp notification sent."
  },
  {
    icon: MailCheck,
    label: "Invoice Generation",
    desc: "Delivery confirmed → invoice created → sent to customer, all without touching a keyboard."
  },
  {
    icon: Bell,
    label: "Inventory Alerts",
    desc: "Stock below reorder point → purchase order drafted → manager notified by email."
  },
  {
    icon: RefreshCcw,
    label: "Cross-Platform Sync",
    desc: "Order on Shopify → product, customer, and payment synced to Odoo instantly."
  }
];
const RELATED = [
  {
    slug: "odoo-erp",
    label: "Odoo ERP Platform",
    desc: "The system that automation works best with"
  },
  {
    slug: "integrations",
    label: "Integrations",
    desc: "Connecting Odoo to the tools you already use"
  },
  {
    slug: "custom-dev",
    label: "Custom Development",
    desc: "When you need automation beyond what tools offer"
  }
];
function Automation() {
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "automation.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "gradient-primary py-24 px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1 rounded-full", children: "Business Automation" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-6 max-w-3xl", children: "Stop Doing Manually What Automation Can Do For You" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/85 text-xl max-w-2xl leading-relaxed mb-8", children: "We use Make, Zapier, n8n, and Odoo's native automation to eliminate repetitive tasks and connect your business systems — so your team can focus on work that actually needs them." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        CTAButton,
        {
          label: "Tell Us What to Automate",
          size: "lg",
          onClick: () => setModalOpen(true),
          "data-ocid": "automation.hero.primary_button"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          tag: "Tools We Use",
          title: "We pick the right tool for your automation — not the one we prefer",
          subtitle: "Different automations need different tools. We assess your workflow, your existing stack, and your team's comfort level before recommending anything.",
          align: "center"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: TOOLS.map(({ name, logo, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl p-6 shadow-card hover:shadow-elevated transition-smooth text-center",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-4xl mb-3", children: logo }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2", children: name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs leading-relaxed", children: desc })
          ]
        },
        name
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          tag: "Why Automate?",
          title: "What you actually get from automation",
          align: "center"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: BENEFITS.map(({ icon: Icon, headline, body }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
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
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          tag: "Real Examples",
          title: "Automations we've built for clients",
          subtitle: "These aren't hypothetical — they're actual workflows we've delivered for businesses like yours.",
          align: "center"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-5", children: USE_CASES.map(({ icon: Icon, label, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "bg-card border border-border rounded-2xl p-6 shadow-card flex gap-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-accent" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-1", children: label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: desc })
            ] })
          ]
        },
        label
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-16 px-4 bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-2xl mb-6", children: "Related Services" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: RELATED.map(({ slug, label, desc }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: `/services/${slug}`,
          className: "bg-card border border-border rounded-2xl p-6 shadow-card hover:border-accent hover:shadow-elevated transition-smooth group",
          "data-ocid": `automation.related.${slug}.link`,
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-primary-foreground text-3xl md:text-4xl mb-4", children: "What would you automate first?" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-lg mb-8", children: "Book a 30-minute call. Tell us about a task your team does manually every day — we'll tell you if it can be automated and how long it'd take." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        CTAButton,
        {
          label: "Book an Automation Audit",
          size: "lg",
          onClick: () => setModalOpen(true),
          "data-ocid": "automation.cta.primary_button"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LeadModal, { open: modalOpen, onClose: () => setModalOpen(false) })
  ] });
}
export {
  Automation
};
