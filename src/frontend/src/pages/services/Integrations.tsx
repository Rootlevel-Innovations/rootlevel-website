import { LeadModal } from "@/components/LeadModal";
import { CTAButton } from "@/components/ui/CTAButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Database,
  RefreshCcw,
  ShoppingBag,
  Truck,
  Webhook,
} from "lucide-react";
import { useState } from "react";

const INTEGRATION_CATEGORIES = [
  {
    icon: CreditCard,
    label: "Payment Gateways",
    items: ["Razorpay", "PayU", "Stripe", "CCAvenue", "PayTM"],
  },
  {
    icon: ShoppingBag,
    label: "E-Commerce",
    items: [
      "Shopify",
      "WooCommerce",
      "Amazon Seller",
      "Flipkart Seller",
      "Magento",
    ],
  },
  {
    icon: Truck,
    label: "Logistics & Shipping",
    items: ["Shiprocket", "Delhivery", "DTDC", "Bluedart", "FedEx India"],
  },
  {
    icon: Database,
    label: "CRMs & Other Tools",
    items: ["Salesforce", "HubSpot", "Tally", "Zoho CRM", "Google Workspace"],
  },
  {
    icon: Webhook,
    label: "Custom APIs",
    items: [
      "REST API integration",
      "GraphQL endpoints",
      "Webhook receivers",
      "Batch sync jobs",
      "EDI formats",
    ],
  },
];

const BENEFITS = [
  {
    icon: Database,
    headline: "Single source of truth",
    body: "All your data in one place. No more exporting from one system, formatting, and importing into another.",
  },
  {
    icon: RefreshCcw,
    headline: "Real-time sync",
    body: "When a sale happens on Shopify, Odoo updates immediately. No batch jobs running at midnight, no gaps.",
  },
  {
    icon: CheckCircle2,
    headline: "No duplicate data entry",
    body: "Your team enters data once. Everything flows to the right system automatically. Errors drop dramatically.",
  },
];

const HOW_WE_WORK = [
  {
    step: "01",
    label: "Understand the data flow",
    desc: "We map what data needs to move between which systems, in which direction, at what frequency.",
  },
  {
    step: "02",
    label: "Assess the APIs",
    desc: "We review both systems' API documentation and identify any limitations upfront.",
  },
  {
    step: "03",
    label: "Build in staging",
    desc: "All integration work is done in a staging environment first — nothing touches production during development.",
  },
  {
    step: "04",
    label: "Test with real data",
    desc: "We run full-cycle tests with actual sample data from your business before going live.",
  },
  {
    step: "05",
    label: "Monitor post-go-live",
    desc: "We watch the integration for the first 2-4 weeks to catch any edge cases that didn't show up in testing.",
  },
];

const RELATED = [
  {
    slug: "odoo-erp",
    label: "Odoo ERP Platform",
    desc: "The hub that everything integrates into",
  },
  {
    slug: "automation",
    label: "Business Automation",
    desc: "Workflows that run on top of integrations",
  },
  {
    slug: "custom-dev",
    label: "Custom Development",
    desc: "For integrations that APIs alone can't handle",
  },
];

export function Integrations() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div data-ocid="integrations.page">
      {/* Hero */}
      <section className="gradient-primary py-24 px-4">
        <div className="container max-w-5xl mx-auto">
          <span className="inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1 rounded-full">
            Integrations
          </span>
          <h1 className="font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-6 max-w-3xl">
            Connect Odoo to Everything You Already Use
          </h1>
          <p className="text-primary-foreground/85 text-xl max-w-2xl leading-relaxed mb-8">
            Payment gateways, e-commerce platforms, logistics providers,
            accounting tools, CRMs — we connect Odoo to your existing stack so
            data flows automatically, not manually.
          </p>
          <CTAButton
            label="Let's Connect Your Systems"
            size="lg"
            onClick={() => setModalOpen(true)}
            data-ocid="integrations.hero.primary_button"
          />
        </div>
      </section>

      {/* What We Integrate */}
      <section className="py-20 px-4 bg-background">
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="What We Connect"
            title="Odoo integrations we've built and delivered"
            subtitle="If it has an API, we can connect it to Odoo. Here are the systems we work with most often."
            align="center"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INTEGRATION_CATEGORIES.map(({ icon: Icon, label, items }) => (
              <div
                key={label}
                className="bg-card border border-border rounded-2xl p-6 shadow-card hover:shadow-elevated transition-smooth"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-3">
                  {label}
                </h3>
                <ul className="space-y-1.5">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            {/* Custom integration card */}
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6 shadow-card flex flex-col justify-center">
              <h3 className="font-display font-semibold text-foreground mb-2">
                Don't see your system?
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                If it has an API or supports webhooks, we can almost certainly
                integrate it with Odoo. Ask us.
              </p>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2 text-accent text-sm font-semibold hover:gap-3 transition-smooth"
                data-ocid="integrations.ask_custom.button"
              >
                Ask about your system <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="Why Integrate?"
            title="What connected systems actually mean for your team"
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BENEFITS.map(({ icon: Icon, headline, body }) => (
              <div
                key={headline}
                className="bg-card border border-border rounded-2xl p-7 shadow-card flex flex-col gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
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

      {/* How We Work */}
      <section className="py-20 px-4 bg-background">
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="How We Work"
            title="Our integration delivery process"
            subtitle="Integrations break when they're rushed. We take the time to do it properly."
            align="center"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {HOW_WE_WORK.map(({ step, label, desc }) => (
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
                data-ocid={`integrations.related.${slug}.link`}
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
            Ready to stop exporting spreadsheets?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8">
            Tell us which systems you need connected to Odoo. We'll tell you
            what's possible, how long it takes, and what it costs.
          </p>
          <CTAButton
            label="Discuss Your Integration"
            size="lg"
            onClick={() => setModalOpen(true)}
            data-ocid="integrations.cta.primary_button"
          />
        </div>
      </section>

      <LeadModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
