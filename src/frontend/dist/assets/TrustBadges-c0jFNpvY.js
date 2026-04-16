import { c as createLucideIcon, j as jsxRuntimeExports, l as CircleCheck, a as cn } from "./index-DufOvg7n.js";
import { C as Clock } from "./clock-B6yS1lVc.js";
import { U as Users } from "./users-BgRCfmTd.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
  ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
];
const DollarSign = createLucideIcon("dollar-sign", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode);
const badges = [
  { icon: CircleCheck, label: "Odoo Certified", sub: "Official Partner" },
  { icon: Clock, label: "6+ Years", sub: "In Business" },
  { icon: Award, label: "200+ Solutions", sub: "Delivered" },
  { icon: Users, label: "50+ Clients", sub: "Across India" }
];
function TrustBadges({
  className,
  variant = "light"
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: cn("flex flex-wrap gap-4 md:gap-6", className), children: badges.map(({ icon: Icon, label, sub }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "flex items-center gap-3 px-4 py-3 rounded-xl",
        variant === "light" ? "bg-primary/5 border border-primary/10" : "bg-primary-foreground/10 border border-primary-foreground/20"
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Icon,
          {
            className: cn(
              "w-5 h-5 shrink-0",
              variant === "light" ? "text-accent" : "text-accent"
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "font-display font-bold text-sm leading-tight",
                variant === "light" ? "text-foreground" : "text-primary-foreground"
              ),
              children: label
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: cn(
                "text-xs leading-tight",
                variant === "light" ? "text-muted-foreground" : "text-primary-foreground/70"
              ),
              children: sub
            }
          )
        ] })
      ]
    },
    label
  )) });
}
export {
  Award as A,
  DollarSign as D,
  RefreshCw as R,
  TrustBadges as T
};
