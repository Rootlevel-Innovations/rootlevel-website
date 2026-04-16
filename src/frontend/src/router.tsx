import { Layout } from "@/components/Layout";
import {
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

// Lazy pages
const Home = lazy(() =>
  import("@/pages/Home").then((m) => ({ default: m.Home })),
);
const Services = lazy(() =>
  import("@/pages/Services").then((m) => ({ default: m.Services })),
);
const Contact = lazy(() =>
  import("@/pages/Contact").then((m) => ({ default: m.Contact })),
);
const CRMSales = lazy(() =>
  import("@/pages/CRMSales").then((m) => ({ default: m.CRMSales })),
);
const OdooApps = lazy(() =>
  import("@/pages/OdooApps").then((m) => ({ default: m.OdooApps })),
);
const Blog = lazy(() =>
  import("@/pages/Blog").then((m) => ({ default: m.Blog })),
);
const Careers = lazy(() =>
  import("@/pages/Careers").then((m) => ({ default: m.Careers })),
);

function Spinner() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin" />
    </div>
  );
}

function withSuspense(Component: React.ComponentType) {
  return function SuspenseWrapper() {
    return (
      <Suspense fallback={<Spinner />}>
        <Component />
      </Suspense>
    );
  };
}

// Root route
const rootRoute = createRootRoute({
  component: Layout,
});

// Routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: withSuspense(Home),
});

const servicesRedirectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services",
  beforeLoad: () => {
    throw redirect({ to: "/services/odoo-erp" });
  },
});

const odooErpRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/odoo-erp",
  component: withSuspense(Services),
});

const implementationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/implementation",
  component: withSuspense(Services),
});

const automationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/automation",
  component: withSuspense(Services),
});

const customDevRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/custom-dev",
  component: withSuspense(Services),
});

const integrationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/integrations",
  component: withSuspense(Services),
});

const trainingSupportRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/training-support",
  component: withSuspense(Services),
});

const industriesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/industries/crm-sales",
  component: withSuspense(CRMSales),
});

const odooAppsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/odoo-apps",
  component: withSuspense(OdooApps),
});

const blogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog",
  component: withSuspense(Blog),
});

const careersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/careers",
  component: withSuspense(Careers),
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: withSuspense(Contact),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  servicesRedirectRoute,
  odooErpRoute,
  implementationRoute,
  automationRoute,
  customDevRoute,
  integrationsRoute,
  trainingSupportRoute,
  industriesRoute,
  odooAppsRoute,
  blogRoute,
  careersRoute,
  contactRoute,
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
