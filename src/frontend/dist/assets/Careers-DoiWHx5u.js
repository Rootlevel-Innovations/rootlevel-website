import { c as createLucideIcon, j as jsxRuntimeExports, s as MapPin } from "./index-Ch0CEJA2.js";
import { S as SectionHeader } from "./SectionHeader-QwpEM75l.js";
import { B as Badge } from "./badge-CvCDim1c.js";
import { Z as Zap } from "./zap-BMDBbWGZ.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
  ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
];
const Briefcase = createLucideIcon("briefcase", __iconNode$2);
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
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }
  ]
];
const Heart = createLucideIcon("heart", __iconNode$1);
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
const ROLES = [
  {
    title: "Odoo Developer",
    experience: "2+ years experience",
    location: "Rajkot, Gujarat",
    type: "Full Time",
    description: "You'll be writing Python modules, customising existing Odoo apps, and building new ones from scratch. You should be comfortable with Odoo's ORM, XML views, and ideally JavaScript/OWL for frontend work."
  },
  {
    title: "Business Analyst / Odoo Consultant",
    experience: "1+ years experience",
    location: "Rajkot, Gujarat",
    type: "Full Time",
    description: "You'll sit between client and developer — understanding what the business actually needs, translating it into Odoo workflows, and making sure the implementation solves real problems."
  }
];
const VALUES = [
  {
    icon: Heart,
    title: "Quality over quantity",
    body: "We'd rather do fewer projects well than rush through everything. Every client gets proper attention."
  },
  {
    icon: Zap,
    title: "No bureaucracy",
    body: "Small team, direct communication. If you spot something broken, you fix it or say something — no approval chains."
  },
  {
    icon: Briefcase,
    title: "Real projects, real impact",
    body: "The things you build actually run businesses. It's not internal tooling nobody uses — it's live ERP that teams depend on daily."
  }
];
function Careers() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "careers.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "gradient-primary py-20 px-4",
        "data-ocid": "careers.hero.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-4xl mx-auto text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1.5 rounded-full", children: "Careers at Rootlevel" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-5", children: [
            "Build Real Things with People",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", { className: "hidden md:block" }),
            "Who Care About Quality"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed", children: "We're a small, focused team in Rajkot working on Odoo implementations that actually help businesses grow. No corporate fluff — just good work, honest feedback, and real projects." })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-4 bg-background",
        "data-ocid": "careers.culture.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              tag: "Our Culture",
              title: "What Working Here Looks Like",
              subtitle: "We're not going to claim we have unlimited PTO and free lunches. Here's what we actually offer.",
              align: "center"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: VALUES.map(({ icon: Icon, title, body }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-elevated transition-smooth",
              "data-ocid": `careers.culture.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-6 h-6 text-accent" }) }),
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
        "data-ocid": "careers.roles.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-4xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              tag: "Open Positions",
              title: "We're Currently Hiring",
              subtitle: "Two roles open right now. If you're in Rajkot and want to do work that matters, read on.",
              align: "center"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-5", children: ROLES.map((role, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card border border-border rounded-2xl p-7 shadow-card hover:shadow-elevated transition-smooth",
              "data-ocid": `careers.roles.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-2xl mb-2", children: role.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs", children: role.experience }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5 text-muted-foreground text-xs", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5" }),
                        role.location
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Badge,
                        {
                          variant: "outline",
                          className: "text-xs border-accent/30 text-accent",
                          children: role.type
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "a",
                    {
                      href: `mailto:careers@rootlevel.in?subject=Application: ${encodeURIComponent(role.title)}`,
                      className: "inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-semibold text-sm rounded-lg hover:bg-primary/90 transition-smooth shrink-0",
                      "data-ocid": `careers.roles.item.${i + 1}.apply.button`,
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4" }),
                        "Apply Now"
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: role.description })
              ]
            },
            role.title
          )) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 px-4 bg-background",
        "data-ocid": "careers.open_application.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-2xl mx-auto text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-10 shadow-elevated", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-7 h-7 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-2xl mb-3", children: "Don't see a fit?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6 leading-relaxed", children: "If you're good at Odoo or business analysis and want to work on something meaningful, send us your resume anyway. We hire people, not just job specs." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: "mailto:careers@rootlevel.in?subject=Open Application",
              className: "inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground font-semibold text-sm rounded-lg hover:bg-accent/90 transition-smooth",
              "data-ocid": "careers.open_application.email.button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4" }),
                "Send Your Resume to careers@rootlevel.in"
              ]
            }
          )
        ] }) })
      }
    )
  ] });
}
export {
  Careers
};
