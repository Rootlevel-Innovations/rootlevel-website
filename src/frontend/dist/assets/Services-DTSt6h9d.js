const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/OdooERP-B10dugx-.js","assets/index-DufOvg7n.js","assets/index-B2IktdSP.css","assets/SectionHeader-mc63aCh6.js","assets/package-B2fO7GfI.js","assets/users-BgRCfmTd.js","assets/zap-1DW74WJA.js","assets/chevron-right-CA4aMEoC.js","assets/arrow-right-C8TpmL1R.js","assets/Implementation-DxQpjVQe.js","assets/triangle-alert-B2AOtLAl.js","assets/clock-B6yS1lVc.js","assets/shield-DbdxMnY6.js","assets/Automation-Cq0zWCOT.js","assets/refresh-ccw-D7j2HcaT.js","assets/CustomDev-D4gQvk-G.js","assets/file-text-U-gkf82i.js","assets/globe-CI2dtoRQ.js","assets/Integrations-BX37shWQ.js","assets/TrainingSupport-BNMFmZM6.js"])))=>i.map(i=>d[i]);
import { p as useParams, j as jsxRuntimeExports, r as reactExports, _ as __vitePreload } from "./index-DufOvg7n.js";
const OdooERP = reactExports.lazy(
  () => __vitePreload(() => import("./OdooERP-B10dugx-.js"), true ? __vite__mapDeps([0,1,2,3,4,5,6,7,8]) : void 0).then((m) => ({ default: m.OdooERP }))
);
const Implementation = reactExports.lazy(
  () => __vitePreload(() => import("./Implementation-DxQpjVQe.js"), true ? __vite__mapDeps([9,1,2,3,10,11,12,7,8]) : void 0).then((m) => ({
    default: m.Implementation
  }))
);
const Automation = reactExports.lazy(
  () => __vitePreload(() => import("./Automation-Cq0zWCOT.js"), true ? __vite__mapDeps([13,1,2,3,6,14,8]) : void 0).then((m) => ({
    default: m.Automation
  }))
);
const CustomDev = reactExports.lazy(
  () => __vitePreload(() => import("./CustomDev-D4gQvk-G.js"), true ? __vite__mapDeps([15,1,2,3,16,17,8]) : void 0).then((m) => ({ default: m.CustomDev }))
);
const Integrations = reactExports.lazy(
  () => __vitePreload(() => import("./Integrations-BX37shWQ.js"), true ? __vite__mapDeps([18,1,2,3,8,14]) : void 0).then((m) => ({
    default: m.Integrations
  }))
);
const TrainingSupport = reactExports.lazy(
  () => __vitePreload(() => import("./TrainingSupport-BNMFmZM6.js"), true ? __vite__mapDeps([19,1,2,3,5,12,6,11,8]) : void 0).then((m) => ({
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
