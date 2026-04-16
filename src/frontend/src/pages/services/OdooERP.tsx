import { LeadModal } from "@/components/LeadModal";
import { CTAButton } from "@/components/ui/CTAButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Layers,
  Package,
  ShoppingCart,
  Users,
  Zap,
} from "lucide-react";
import { useState } from "react";

const MODULES = [
  {
    icon: ShoppingCart,
    label: "Sales & CRM",
    desc: "Track leads, manage pipelines, generate quotations automatically.",
  },
  {
    icon: Package,
    label: "Inventory",
    desc: "Real-time stock tracking, multi-warehouse, reorder rules.",
  },
  {
    icon: BarChart3,
    label: "Accounting",
    desc: "GST-ready invoicing, bank reconciliation, financial reports.",
  },
  {
    icon: Users,
    label: "HR & Payroll",
    desc: "Employee records, leave management, payroll processing.",
  },
  {
    icon: Layers,
    label: "Manufacturing",
    desc: "BOMs, work orders, production planning, quality control.",
  },
  {
    icon: Zap,
    label: "Project",
    desc: "Task management, time tracking, Gantt views, billing.",
  },
];

const BENEFITS = [
  {
    headline: "No More Data Silos",
    body: "Every module talks to every other. A confirmed sale updates inventory, triggers a purchase order, and posts to accounting — automatically.",
  },
  {
    headline: "Real-Time Visibility",
    body: "Live dashboards across sales, operations, and finance. No more waiting for end-of-month reports to understand your business.",
  },
  {
    headline: "Scales As You Grow",
    body: "Start with 2 modules. Add more as you need. Odoo grows with you without costly migrations or platform changes.",
  },
  {
    headline: "Trusted by 15M+ Users",
    body: "Used by companies in 150+ countries across manufacturing, trading, services, and e-commerce. Not a bet — a proven platform.",
  },
];

const PROCESS = [
  {
    step: "01",
    label: "Module Selection",
    desc: "We assess your operations and recommend only the modules you actually need — no bloat.",
  },
  {
    step: "02",
    label: "Configuration",
    desc: "We set up your workflows, chart of accounts, tax rules, and reports to match your business.",
  },
  {
    step: "03",
    label: "Integration",
    desc: "Connect Odoo with your existing tools — payment gateways, ecommerce, logistics APIs.",
  },
  {
    step: "04",
    label: "Training",
    desc: "Role-based training for your team so everyone knows exactly what to do on Day 1.",
  },
  {
    step: "05",
    label: "Go Live",
    desc: "A supervised go-live with hypercare support for the first 2-4 weeks.",
  },
];

const INDUSTRIES = [
  "Manufacturing & Production",
  "Trading & Distribution",
  "Professional Services",
  "E-commerce & Retail",
  "Construction & Real Estate",
  "Food & Beverage",
];

const RELATED = [
  {
    slug: "implementation",
    label: "Implementation",
    desc: "Fresh setup or fixing a broken one",
  },
  {
    slug: "integrations",
    label: "Integrations",
    desc: "Connect Odoo to your other tools",
  },
  {
    slug: "custom-dev",
    label: "Custom Dev",
    desc: "Build what standard modules can't do",
  },
];

export function OdooERP() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div data-ocid="odoo_erp.page">
      {/* Hero */}
      <section className="gradient-primary py-24 px-4">
        <div className="container max-w-5xl mx-auto">
          <span className="inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1 rounded-full">
            ERP Platform
          </span>
          <h1 className="font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-6 max-w-3xl">
            Run Your Entire Business From One Platform
          </h1>
          <p className="text-primary-foreground/85 text-xl max-w-2xl leading-relaxed mb-8">
            Sales, Inventory, Accounting, HR, Manufacturing, Project — all your
            operations in Odoo, all connected, all in real time.
          </p>
          <div className="flex flex-wrap gap-3">
            <CTAButton
              label="Book a Free Consultation"
              size="lg"
              onClick={() => setModalOpen(true)}
              data-ocid="odoo_erp.hero.primary_button"
            />
            <CTAButton
              label="See How It Works"
              size="lg"
              variant="outline"
              onClick={() => setModalOpen(true)}
              data-ocid="odoo_erp.hero.secondary_button"
            />
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 px-4 bg-background">
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="What Is Odoo ERP?"
            title="All the tools your business needs — finally talking to each other"
            subtitle="Most businesses run on 5–10 disconnected tools. Odoo replaces them all with one integrated platform. Sales, inventory, accounting, HR, manufacturing — every department in sync."
            align="center"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {MODULES.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="bg-card border border-border rounded-2xl p-6 shadow-card hover:shadow-elevated transition-smooth"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {label}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="Why Odoo?"
            title="Real benefits, not buzzwords"
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BENEFITS.map(({ headline, body }) => (
              <div
                key={headline}
                className="bg-card border border-border rounded-2xl p-7 shadow-card flex gap-4"
              >
                <CheckCircle2 className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-semibold text-foreground mb-2">
                    {headline}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-4 bg-background">
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="How We Do It"
            title="Our Odoo deployment process"
            subtitle="No surprises. No scope creep. Just a clear path from 'we need Odoo' to 'Odoo is live and our team loves it'."
            align="center"
          />
          <div className="relative">
            <div className="hidden md:block absolute left-8 top-6 bottom-6 w-0.5 bg-border" />
            <div className="space-y-6">
              {PROCESS.map(({ step, label, desc }) => (
                <div key={step} className="flex gap-6 items-start">
                  <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center shrink-0 shadow-card z-10">
                    <span className="font-display font-bold text-primary-foreground text-sm">
                      {step}
                    </span>
                  </div>
                  <div className="bg-card border border-border rounded-2xl p-6 flex-1 shadow-card">
                    <h3 className="font-display font-semibold text-foreground mb-1">
                      {label}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="Who It's For"
            title="Industries that run on Odoo"
            align="center"
          />
          <div className="flex flex-wrap justify-center gap-3">
            {INDUSTRIES.map((industry) => (
              <span
                key={industry}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-card border border-border rounded-full text-sm font-medium text-foreground shadow-card"
              >
                <ChevronRight className="w-3.5 h-3.5 text-accent" />
                {industry}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="py-16 px-4 bg-background">
        <div className="container max-w-5xl mx-auto">
          <h2 className="font-display font-bold text-foreground text-2xl mb-6">
            Related Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {RELATED.map(({ slug, label, desc }) => (
              <Link
                key={slug}
                to={`/services/${slug}` as "/"}
                className="bg-card border border-border rounded-2xl p-6 shadow-card hover:border-accent hover:shadow-elevated transition-smooth group"
                data-ocid={`odoo_erp.related.${slug}.link`}
              >
                <h3 className="font-display font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">
                  {label}
                </h3>
                <p className="text-muted-foreground text-xs mb-3">{desc}</p>
                <span className="inline-flex items-center gap-1 text-accent text-xs font-semibold">
                  Learn more <ArrowRight className="w-3 h-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-4 gradient-primary">
        <div className="container max-w-3xl mx-auto text-center">
          <h2 className="font-display font-bold text-primary-foreground text-3xl md:text-4xl mb-4">
            Ready to see Odoo in action?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8">
            Book a free demo — we'll show you exactly how Odoo would work for
            your business, with your data, your processes.
          </p>
          <CTAButton
            label="Book a Free Demo"
            size="lg"
            onClick={() => setModalOpen(true)}
            data-ocid="odoo_erp.cta.primary_button"
          />
        </div>
      </section>

      <LeadModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
