import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, k as CTAButton, o as LeadModal } from "./index-DufOvg7n.js";
import { S as SectionHeader } from "./SectionHeader-mc63aCh6.js";
import { B as Badge } from "./badge-DyILLG4A.js";
import { P as Package } from "./package-B2fO7GfI.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode);
const APPS = [
  {
    title: "Advance Drag & Drop Files",
    description: "Upload single or multiple files with optional virus scanning.",
    longDesc: "Drag-and-drop file uploads with ClamAV virus scanning built in. Works on any Odoo model — attachments, contacts, sale orders, and more. Available for Odoo 16, 17, and 18.",
    storeUrl: "https://apps.odoo.com/apps/modules/18.0/advance_drag_and_drop_rl",
    badge: "Live on App Store",
    available: true
  },
  {
    title: "Product Catalogue Generator",
    description: "Auto-generate professional product catalogues from Odoo data.",
    longDesc: "Pull product names, descriptions, images, and pricing from Odoo and generate a formatted PDF catalogue in one click. Great for agrochemical, manufacturing, and trading companies.",
    storeUrl: null,
    badge: "Coming Soon",
    available: false
  },
  {
    title: "Barcode Generator",
    description: "Generate and print barcodes directly inside Odoo.",
    longDesc: "Create and print barcodes for products, inventory items, or custom records from inside Odoo. Supports multiple barcode formats — EAN13, QR, Code128.",
    storeUrl: null,
    badge: "Coming Soon",
    available: false
  },
  {
    title: "User Activity & Session Control",
    description: "Monitor and control user sessions in your Odoo instance.",
    longDesc: "See who's logged in, what they're doing, and manage sessions from a central dashboard. Useful for security audits, license management, and compliance.",
    storeUrl: null,
    badge: "Coming Soon",
    available: false
  }
];
function OdooApps() {
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "odoo_apps.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "gradient-primary py-20 px-4",
        "data-ocid": "odoo_apps.hero.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-4xl mx-auto text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1.5 rounded-full", children: "Odoo Apps by Rootlevel" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-5", children: [
            "Plugins Built by Practitioners,",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hidden md:block" }),
            " for Practitioners"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed", children: "Rootlevel builds Odoo apps for our clients. The best ones, we share with the world." })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-4 bg-background",
        "data-ocid": "odoo_apps.apps.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              tag: "Our Apps",
              title: "Tools We Built Because We Needed Them",
              subtitle: "Every app here started as a real client requirement. If we found a gap in Odoo's default functionality, we built the solution — and then made it available to everyone.",
              align: "center"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: APPS.map((app, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "group bg-card border border-border rounded-2xl p-7 shadow-card hover:shadow-elevated hover:border-primary/30 transition-smooth flex flex-col",
              "data-ocid": `odoo_apps.apps.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4 mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-6 h-6 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: app.available ? "default" : "secondary",
                      className: app.available ? "bg-accent/10 text-accent border-accent/20 hover:bg-accent/20" : "",
                      children: app.badge
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-xl mb-2", children: app.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-accent font-medium text-sm mb-3", children: app.description }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed flex-1 mb-6", children: app.longDesc }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap mt-auto", children: [
                  app.storeUrl ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: app.storeUrl,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "inline-flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground font-semibold text-sm rounded-lg hover:bg-primary/90 transition-smooth",
                      "data-ocid": `odoo_apps.apps.item.${i + 1}.store_link`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-4 h-4" }),
                        "View on App Store"
                      ]
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2 px-4 py-2.5 bg-muted text-muted-foreground font-semibold text-sm rounded-lg cursor-not-allowed", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "w-4 h-4" }),
                    "Coming to App Store"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setModalOpen(true),
                      className: "inline-flex items-center gap-1 text-primary font-semibold text-sm hover:text-primary/80 transition-smooth",
                      "data-ocid": `odoo_apps.apps.item.${i + 1}.learn_more.button`,
                      children: "Ask us about this →"
                    }
                  )
                ] })
              ]
            },
            app.title
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 px-4 bg-muted/30 border-y border-border",
        "data-ocid": "odoo_apps.how_it_works.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-4xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-8 text-center", children: [
          {
            step: "01",
            title: "Built for real workflows",
            body: "Every app here was designed after seeing real frustrations in client projects — not hypothetical use cases."
          },
          {
            step: "02",
            title: "Available on Odoo App Store",
            body: "Our published apps go through Odoo's review process and are available for one-click installation."
          },
          {
            step: "03",
            title: "Custom apps on request",
            body: "Have a workflow that doesn't fit existing tools? We build custom Odoo apps tailored to your exact process."
          }
        ].map(({ step, title, body }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4 shadow-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-primary-foreground text-sm", children: step }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: body })
        ] }, step)) }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 px-4 bg-background",
        "data-ocid": "odoo_apps.cta.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-2xl mx-auto text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-3xl mb-4 leading-tight", children: "Have a custom Odoo app idea?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg mb-8 max-w-lg mx-auto", children: "If your team is doing something manually that Odoo should be doing automatically, we'd love to hear it. Let's talk." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            CTAButton,
            {
              label: "Book a Meeting",
              size: "lg",
              onClick: () => setModalOpen(true),
              "data-ocid": "odoo_apps.cta.book_meeting.primary_button"
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LeadModal, { open: modalOpen, onClose: () => setModalOpen(false) })
  ] });
}
export {
  OdooApps
};
