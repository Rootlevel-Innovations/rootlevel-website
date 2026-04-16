import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, k as CTAButton, n as Mail, M as MessageCircle, l as CircleCheck, o as LeadModal } from "./index-DufOvg7n.js";
import { S as SectionHeader } from "./SectionHeader-mc63aCh6.js";
import { T as TrustBadges, R as RefreshCw, D as DollarSign } from "./TrustBadges-c0jFNpvY.js";
import { T as TriangleAlert } from "./triangle-alert-B2AOtLAl.js";
import { U as Users } from "./users-BgRCfmTd.js";
import { F as FileText } from "./file-text-U-gkf82i.js";
import { C as Calendar } from "./calendar-BB2v5EhS.js";
import { G as Globe } from "./globe-CI2dtoRQ.js";
import "./clock-B6yS1lVc.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["line", { x1: "18", x2: "18", y1: "20", y2: "10", key: "1xfpm4" }],
  ["line", { x1: "12", x2: "12", y1: "20", y2: "4", key: "be30l9" }],
  ["line", { x1: "6", x2: "6", y1: "20", y2: "14", key: "1r4le6" }]
];
const ChartNoAxesColumn = createLucideIcon("chart-no-axes-column", __iconNode);
const PAIN_POINTS = [
  {
    icon: TriangleAlert,
    title: "Leads slipping through the cracks",
    body: "WhatsApp messages, emails, website enquiries, and phone calls all coming from different directions — with no single place to track them. Some leads just… disappear."
  },
  {
    icon: Users,
    title: "Your pipeline lives in people's heads",
    body: "No visual stages, no clarity on who's at what step. Deals move (or die) based on memory and informal follow-ups. Good salespeople shouldn't have to wing it."
  },
  {
    icon: FileText,
    title: "Quotations are a manual nightmare",
    body: "Copy-pasting product details from one sheet, hunting pricing from another, formatting in Word — then doing it again when the customer asks for a revision. Hours lost every week."
  }
];
const FEATURES = [
  {
    icon: ChartNoAxesColumn,
    title: "Visual Pipeline",
    body: "Drag-and-drop Kanban board. See every lead, every stage, at a glance. No guesswork."
  },
  {
    icon: Calendar,
    title: "Activity Reminders",
    body: "Scheduled call-backs, follow-up emails, and meeting reminders — all in one place, never missed."
  },
  {
    icon: FileText,
    title: "Instant Quotation Builder",
    body: "Create professional quotes in minutes with pre-filled product data, pricing, and terms."
  },
  {
    icon: RefreshCw,
    title: "Quote → Order → Invoice",
    body: "One-click conversion from quotation to sale order to invoice. No re-typing, no errors."
  },
  {
    icon: Users,
    title: "Customer Portal",
    body: "Customers can view quotes, approve orders, and track their history online. Fewer back-and-forths."
  },
  {
    icon: ChartNoAxesColumn,
    title: "Sales Dashboard",
    body: "Real-time performance metrics: revenue targets, win rates, pipeline value, and team activity."
  },
  {
    icon: Globe,
    title: "Multi-Currency Support",
    body: "Sell to clients across markets. Automatic currency conversion, no manual calculation needed."
  }
];
function CRMSales() {
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "crm_sales.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "gradient-primary py-20 px-4",
        "data-ocid": "crm_sales.hero.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1.5 rounded-full", children: "Odoo CRM & Sales · Agrochemical Industry" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-6", children: [
            "Run Your Agrochemical Sales Business",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hidden md:block" }),
            "With Odoo CRM & Sales"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed", children: "If you made it here, something in your daily workflow isn't working as smoothly as it could be. Let's fix that." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-center gap-3 mb-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              CTAButton,
              {
                label: "Book a Meeting",
                size: "lg",
                onClick: () => setModalOpen(true),
                "data-ocid": "crm_sales.hero.book_meeting.primary_button"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "mailto:info@rootlevel.in",
                className: "inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-semibold text-sm hover:bg-primary-foreground/10 transition-smooth",
                "data-ocid": "crm_sales.hero.email.link",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-4 h-4" }),
                  "Email Us"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "https://wa.me/917211121177?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20Odoo%20CRM%20%26%20Sales",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-semibold text-sm hover:bg-primary-foreground/10 transition-smooth",
                "data-ocid": "crm_sales.hero.whatsapp.link",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
                  "WhatsApp Us"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TrustBadges, { variant: "dark" })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-4 bg-background",
        "data-ocid": "crm_sales.problems.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              tag: "Sound Familiar?",
              title: "The Problems We Hear Every Week",
              subtitle: "These aren't rare edge cases — they're the exact frustrations that agrochemical sales teams tell us about constantly.",
              align: "center"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: PAIN_POINTS.map(({ icon: Icon, title, body }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-elevated transition-smooth",
              "data-ocid": `crm_sales.problems.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-6 h-6 text-destructive" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-lg mb-3", children: title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: body })
              ]
            },
            title
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-4 bg-muted/30 border-y border-border",
        "data-ocid": "crm_sales.solution.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-4xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/10 px-3 py-1.5 rounded-full", children: "The Fix" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-3xl md:text-4xl mb-4 leading-tight", children: "Odoo CRM & Sales — Built for How Your Team Actually Sells" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed", children: "One platform. Every lead, every quote, every order — tracked, automated, and visible. Your team spends time selling, not managing spreadsheets." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-2xl p-8 shadow-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [
            "Visual drag-and-drop sales pipeline",
            "Automatic activity reminders and follow-ups",
            "Instant professional quotation builder",
            "One-click quote → order → invoice conversion",
            "Customer self-service portal",
            "Real-time sales performance dashboard",
            "Multi-currency and multi-pricelist support",
            "WhatsApp & email communication log"
          ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-accent shrink-0 mt-0.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground text-sm font-medium", children: item })
          ] }, item)) }) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-4 bg-background",
        "data-ocid": "crm_sales.features.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              tag: "Features",
              title: "What You Actually Get",
              subtitle: "Not a list of buzzwords — a breakdown of the tools that will change how your sales team works.",
              align: "center"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5", children: FEATURES.map(({ icon: Icon, title, body }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "group bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-elevated hover:border-primary/30 transition-smooth",
              "data-ocid": `crm_sales.features.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2", children: title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: body })
              ]
            },
            title
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 px-4 gradient-primary",
        "data-ocid": "crm_sales.cta_banner.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-3xl mx-auto text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-primary-foreground text-3xl md:text-4xl mb-4 leading-tight", children: "Ready to see this in action for your business?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto", children: "A 30-minute demo costs you nothing. We'll show you exactly how Odoo CRM works for an agrochemical sales setup — live, with real data." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-center gap-4 mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              CTAButton,
              {
                label: "Book a Meeting",
                size: "lg",
                onClick: () => setModalOpen(true),
                "data-ocid": "crm_sales.cta_banner.book_meeting.primary_button"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "https://wa.me/917211121177?text=Hi%2C%20I%20want%20a%20demo%20of%20Odoo%20CRM%20for%20Agrochemical%20Sales",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-semibold text-sm hover:bg-primary-foreground/10 transition-smooth",
                "data-ocid": "crm_sales.cta_banner.whatsapp.link",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
                  "WhatsApp Us"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "mailto:info@rootlevel.in",
                className: "inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-semibold text-sm hover:bg-primary-foreground/10 transition-smooth",
                "data-ocid": "crm_sales.cta_banner.email.link",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-4 h-4" }),
                  "Email Us"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-6 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 text-primary-foreground/70 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-accent" }),
              "200+ solutions delivered"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground/40", children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 text-primary-foreground/70 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-accent" }),
              "6+ years experience"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground/40", children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-2 text-primary-foreground/70 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DollarSign, { className: "w-4 h-4 text-accent" }),
              "No hidden charges"
            ] })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LeadModal, { open: modalOpen, onClose: () => setModalOpen(false) })
  ] });
}
export {
  CRMSales
};
