import { LeadModal } from "@/components/LeadModal";
import { CTAButton } from "@/components/ui/CTAButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bell,
  CheckCircle2,
  GitMerge,
  MailCheck,
  RefreshCcw,
  Timer,
  Workflow,
  Zap,
} from "lucide-react";
import { useState } from "react";

const TOOLS = [
  {
    name: "Make (Integromat)",
    logo: "🔁",
    desc: "Visual workflow builder that connects 1,000+ apps. Perfect for complex multi-step automations.",
  },
  {
    name: "Zapier",
    logo: "⚡",
    desc: "The fastest way to connect popular apps. Great for quick wins and team-owned automations.",
  },
  {
    name: "n8n",
    logo: "🔧",
    desc: "Open-source automation with full control. Ideal when you want workflows hosted on your own infrastructure.",
  },
  {
    name: "Odoo Native",
    logo: "🟣",
    desc: "Automated actions, scheduled actions, and server actions — all built into Odoo, no extra tool needed.",
  },
];

const BENEFITS = [
  {
    icon: Timer,
    headline: "Hours saved every week",
    body: "Manual data entry, copy-paste between systems, reminder emails — all gone. Your team works on what actually matters.",
  },
  {
    icon: CheckCircle2,
    headline: "Fewer errors",
    body: "Automation doesn't forget fields, skip steps, or have a bad day. Data flows exactly as configured, every time.",
  },
  {
    icon: Zap,
    headline: "Faster response times",
    body: "Leads assigned in seconds. Invoices triggered on delivery. Alerts sent before problems escalate.",
  },
  {
    icon: GitMerge,
    headline: "Connect any app to any app",
    body: "Your CRM, ERP, spreadsheets, WhatsApp, email, logistics — we can connect them all into one smooth workflow.",
  },
];

const USE_CASES = [
  {
    icon: Workflow,
    label: "Lead Auto-Assignment",
    desc: "New form submission → assigned to the right sales rep in Odoo, WhatsApp notification sent.",
  },
  {
    icon: MailCheck,
    label: "Invoice Generation",
    desc: "Delivery confirmed → invoice created → sent to customer, all without touching a keyboard.",
  },
  {
    icon: Bell,
    label: "Inventory Alerts",
    desc: "Stock below reorder point → purchase order drafted → manager notified by email.",
  },
  {
    icon: RefreshCcw,
    label: "Cross-Platform Sync",
    desc: "Order on Shopify → product, customer, and payment synced to Odoo instantly.",
  },
];

const RELATED = [
  {
    slug: "odoo-erp",
    label: "Odoo ERP Platform",
    desc: "The system that automation works best with",
  },
  {
    slug: "integrations",
    label: "Integrations",
    desc: "Connecting Odoo to the tools you already use",
  },
  {
    slug: "custom-dev",
    label: "Custom Development",
    desc: "When you need automation beyond what tools offer",
  },
];

export function Automation() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div data-ocid="automation.page">
      {/* Hero */}
      <section className="gradient-primary py-24 px-4">
        <div className="container max-w-5xl mx-auto">
          <span className="inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1 rounded-full">
            Business Automation
          </span>
          <h1 className="font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-6 max-w-3xl">
            Stop Doing Manually What Automation Can Do For You
          </h1>
          <p className="text-primary-foreground/85 text-xl max-w-2xl leading-relaxed mb-8">
            We use Make, Zapier, n8n, and Odoo's native automation to eliminate
            repetitive tasks and connect your business systems — so your team
            can focus on work that actually needs them.
          </p>
          <CTAButton
            label="Tell Us What to Automate"
            size="lg"
            onClick={() => setModalOpen(true)}
            data-ocid="automation.hero.primary_button"
          />
        </div>
      </section>

      {/* Tools */}
      <section className="py-20 px-4 bg-background">
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="Tools We Use"
            title="We pick the right tool for your automation — not the one we prefer"
            subtitle="Different automations need different tools. We assess your workflow, your existing stack, and your team's comfort level before recommending anything."
            align="center"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TOOLS.map(({ name, logo, desc }) => (
              <div
                key={name}
                className="bg-card border border-border rounded-2xl p-6 shadow-card hover:shadow-elevated transition-smooth text-center"
              >
                <div className="text-4xl mb-3">{logo}</div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {name}
                </h3>
                <p className="text-muted-foreground text-xs leading-relaxed">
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
            tag="Why Automate?"
            title="What you actually get from automation"
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BENEFITS.map(({ icon: Icon, headline, body }) => (
              <div
                key={headline}
                className="bg-card border border-border rounded-2xl p-7 shadow-card flex gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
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

      {/* Use Cases */}
      <section className="py-20 px-4 bg-background">
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="Real Examples"
            title="Automations we've built for clients"
            subtitle="These aren't hypothetical — they're actual workflows we've delivered for businesses like yours."
            align="center"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {USE_CASES.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="bg-card border border-border rounded-2xl p-6 shadow-card flex gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <div>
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
                data-ocid={`automation.related.${slug}.link`}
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
            What would you automate first?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8">
            Book a 30-minute call. Tell us about a task your team does manually
            every day — we'll tell you if it can be automated and how long it'd
            take.
          </p>
          <CTAButton
            label="Book an Automation Audit"
            size="lg"
            onClick={() => setModalOpen(true)}
            data-ocid="automation.cta.primary_button"
          />
        </div>
      </section>

      <LeadModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
