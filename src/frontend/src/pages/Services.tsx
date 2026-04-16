import { useParams } from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const OdooERP = lazy(() =>
  import("@/pages/services/OdooERP").then((m) => ({ default: m.OdooERP })),
);
const Implementation = lazy(() =>
  import("@/pages/services/Implementation").then((m) => ({
    default: m.Implementation,
  })),
);
const Automation = lazy(() =>
  import("@/pages/services/Automation").then((m) => ({
    default: m.Automation,
  })),
);
const CustomDev = lazy(() =>
  import("@/pages/services/CustomDev").then((m) => ({ default: m.CustomDev })),
);
const Integrations = lazy(() =>
  import("@/pages/services/Integrations").then((m) => ({
    default: m.Integrations,
  })),
);
const TrainingSupport = lazy(() =>
  import("@/pages/services/TrainingSupport").then((m) => ({
    default: m.TrainingSupport,
  })),
);

function Spinner() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin" />
    </div>
  );
}

const PAGE_MAP: Record<string, React.ComponentType> = {
  "odoo-erp": OdooERP,
  implementation: Implementation,
  automation: Automation,
  "custom-dev": CustomDev,
  integrations: Integrations,
  "training-support": TrainingSupport,
};

export function Services() {
  const params = useParams({ strict: false }) as { _splat?: string };
  const slug =
    params._splat ?? window.location.pathname.split("/").pop() ?? "odoo-erp";
  const Page = PAGE_MAP[slug] ?? OdooERP;

  return (
    <Suspense fallback={<Spinner />}>
      <Page />
    </Suspense>
  );
}
