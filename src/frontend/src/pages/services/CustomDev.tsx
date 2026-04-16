import { LeadModal } from "@/components/LeadModal";
import { CTAButton } from "@/components/ui/CTAButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  FileText,
  Globe,
  LayoutDashboard,
  Puzzle,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";

const WHAT_WE_BUILD = [
  {
    icon: Puzzle,
    label: "Custom Modules",
    desc: "New Odoo modules for processes that don't exist out of the box — built in Python on Odoo's native framework.",
  },
  {
    icon: FileText,
    label: "Custom Reports",
    desc: "Fully styled PDF reports, Excel exports, and print layouts that match your exact requirements.",
  },
  {
    icon: LayoutDashboard,
    label: "Custom Dashboards",
    desc: "Role-specific dashboards with the KPIs that actually matter to each team — not the default ones.",
  },
  {
    icon: Globe,
    label: "Customer & Vendor Portals",
    desc: "External-facing portals where your customers can track orders, raise tickets, and download invoices.",
  },
  {
    icon: Code2,
    label: "API Development",
    desc: "REST APIs to connect Odoo to any external system — your own apps, third-party services, mobile apps.",
  },
  {
    icon: ShieldCheck,
    label: "Workflow Customisation",
    desc: "Custom approval flows, automated actions, status transitions — Odoo behaving exactly as your process requires.",
  },
];

const BENEFITS = [
  {
    headline: "Built on Odoo's native architecture",
    body: "We don't hack around the framework. Custom modules follow Odoo standards — they upgrade cleanly and integrate with all other modules.",
  },
  {
    headline: "Fully maintainable after delivery",
    body: "We document everything and follow coding standards. Your IT team or any Odoo developer can pick it up after we deliver.",
  },
  {
    headline: "Tested before delivery",
    body: "Every custom module goes through functional testing in a staging environment. We don't ship broken code.",
  },
  {
    headline: "Built for your needs, not our portfolio",
    body: "We don't over-engineer. If something can be done with configuration, we'll do it that way. Custom dev is only when it genuinely needs to be.",
  },
];

const PROCESS = [
  {
    step: "01",
    label: "Requirement Workshop",
    desc: "We map out exactly what needs to be built — user stories, edge cases, acceptance criteria.",
  },
  {
    step: "02",
    label: "Technical Design",
    desc: "Architecture review to ensure the solution fits cleanly into Odoo's framework.",
  },
  {
    step: "03",
    label: "Development",
    desc: "Build in sprints. You can see progress every week, not just at the end.",
  },
  {
    step: "04",
    label: "Testing",
    desc: "QA on staging — we test all scenarios before you see anything in production.",
  },
  {
    step: "05",
    label: "Delivery & Docs",
    desc: "Clean handover with code documentation so it's genuinely maintainable.",
  },
];

const RELATED = [
  {
    slug: "odoo-erp",
    label: "Odoo ERP Platform",
    desc: "The platform everything is built on",
  },
  {
    slug: "integrations",
    label: "Integrations",
    desc: "Connecting custom modules to external systems",
  },
  {
    slug: "training-support",
    label: "Training & Support",
    desc: "Learning custom modules your team built with us",
  },
];

export function CustomDev() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div data-ocid="custom_dev.page">
      {/* Hero */}
      <section className="gradient-primary py-24 px-4">
        <div className="container max-w-5xl mx-auto">
          <span className="inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1 rounded-full">
            Custom Development
          </span>
          <h1 className="font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-6 max-w-3xl">
            Need Something Odoo Doesn't Have? We Build It.
          </h1>
          <p className="text-primary-foreground/85 text-xl max-w-2xl leading-relaxed mb-8">
            Custom modules, reports, portals, and integrations — built
            specifically for your business logic. Clean code, proper
            documentation, tested before delivery.
          </p>
          <CTAButton
            label="Describe Your Requirement"
            size="lg"
            onClick={() => setModalOpen(true)}
            data-ocid="custom_dev.hero.primary_button"
          />
        </div>
      </section>

      {/* Honest note */}
      <section className="py-10 px-4 bg-primary/5 border-y border-primary/10">
        <div className="container max-w-5xl mx-auto text-center">
          <p className="text-foreground text-base leading-relaxed max-w-3xl mx-auto">
            <span className="font-semibold">
              One thing we'll always tell you:
            </span>{" "}
            if it can be done with standard Odoo configuration, we'll do it that
            way. Custom development is more expensive to build and maintain — we
            only recommend it when it's genuinely the right answer.
          </p>
        </div>
      </section>

      {/* What We Build */}
      <section className="py-20 px-4 bg-background">
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="What We Build"
            title="Custom Odoo development that actually works"
            align="center"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHAT_WE_BUILD.map(({ icon: Icon, label, desc }) => (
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
            tag="Our Standards"
            title="What good custom development looks like"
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
            tag="How We Work"
            title="Our development process"
            subtitle="No big reveals at the end. You see progress throughout, and nothing ships without your sign-off."
            align="center"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 xl:grid-cols-5">
            {PROCESS.map(({ step, label, desc }) => (
              <div
                key={step}
                className="bg-card border border-border rounded-2xl p-6 shadow-card"
              >
                <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center mb-4">
                  <span className="font-display font-bold text-primary-foreground text-xs">
                    {step}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2 text-sm">
                  {label}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-16 px-4 bg-muted/30">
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
                data-ocid={`custom_dev.related.${slug}.link`}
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
            Have a specific requirement in mind?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8">
            Tell us what you're trying to achieve. We'll tell you honestly
            whether it needs custom development or if there's a simpler way.
          </p>
          <CTAButton
            label="Discuss Your Requirement"
            size="lg"
            onClick={() => setModalOpen(true)}
            data-ocid="custom_dev.cta.primary_button"
          />
        </div>
      </section>

      <LeadModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
