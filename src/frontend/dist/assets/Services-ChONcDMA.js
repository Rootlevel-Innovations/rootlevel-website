const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OdooERP-DMqfuHdy.js","assets/index-Ch0CEJA2.js","assets/index-DSRjAJwz.css","assets/SectionHeader-QwpEM75l.js","assets/package-BT43UOYr.js","assets/users-CJklNJPt.js","assets/zap-BMDBbWGZ.js","assets/chevron-right-CCDCHZY3.js","assets/arrow-right-B-o1V89n.js","assets/Implementation-DC_t-qGz.js","assets/triangle-alert-BkNWeybh.js","assets/clock-Z6GPmo6y.js","assets/shield-C_rQ1LpP.js","assets/Automation-D0vfPL5U.js","assets/refresh-ccw-lV--R1cJ.js","assets/CustomDev-m30cBxHm.js","assets/file-text-ktbQTQgr.js","assets/globe-DygD63o7.js","assets/Integrations-Cub3Fb3g.js","assets/TrainingSupport-C5sFDIuY.js"])))=>i.map(i=>d[i]);
import { p as useParams, j as jsxRuntimeExports, r as reactExports, _ as __vitePreload } from "./index-Ch0CEJA2.js";
const OdooERP = reactExports.lazy(
  () => __vitePreload(() => import("./OdooERP-DMqfuHdy.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8]) : void 0).then((m) => ({ default: m.OdooERP }))
);
const Implementation = reactExports.lazy(
  () => __vitePreload(() => import("./Implementation-DC_t-qGz.js"), true ? __vite__mapDeps([9,1,2,3,10,11,12,7,8]) : void 0).then((m) => ({
    default: m.Implementation
  }))
);
const Automation = reactExports.lazy(
  () => __vitePreload(() => import("./Automation-D0vfPL5U.js"), true ? __vite__mapDeps([13,1,2,3,6,14,8]) : void 0).then((m) => ({
    default: m.Automation
  }))
);
const CustomDev = reactExports.lazy(
  () => __vitePreload(() => import("./CustomDev-m30cBxHm.js"), true ? __vite__mapDeps([15,1,2,3,16,17,8]) : void 0).then((m) => ({ default: m.CustomDev }))
);
const Integrations = reactExports.lazy(
  () => __vitePreload(() => import("./Integrations-Cub3Fb3g.js"), true ? __vite__mapDeps([18,1,2,3,8,14]) : void 0).then((m) => ({
    default: m.Integrations
  }))
);
const TrainingSupport = reactExports.lazy(
  () => __vitePreload(() => import("./TrainingSupport-C5sFDIuY.js"), true ? __vite__mapDeps([19,1,2,3,5,12,6,11,8]) : void 0).then((m) => ({
    default: m.TrainingSupport
  }))
);
function Spinner() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center min-h-[60vh]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin" }) });
}
const PAGE_MAP = {
  "odoo-erp": OdooERP,
  implementation: Implementation,
  automation: Automation,
  "custom-dev": CustomDev,
  integrations: Integrations,
  "training-support": TrainingSupport
};
function Services() {
  const params = useParams({ strict: false });
  const slug = params._splat ?? window.location.pathname.split("/").pop() ?? "odoo-erp";
  const Page = PAGE_MAP[slug] ?? OdooERP;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(reactExports.Suspense, { fallback: /* @__PURE__ */ jsxRuntimeExports.jsx(Spinner, {}), children: /* @__PURE__ */ jsxRuntimeExports.jsx(Page, {}) });
}
export {
  Services
};
