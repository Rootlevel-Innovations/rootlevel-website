import { LeadModal } from "@/components/LeadModal";
import { CTAButton } from "@/components/ui/CTAButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Headphones,
  LifeBuoy,
  MessageCircle,
  Shield,
  Users,
  Zap,
} from "lucide-react";
import { useState } from "react";

const TRAINING_TYPES = [
  {
    icon: Users,
    label: "User Training",
    desc: "Role-based sessions for your day-to-day users — sales team, warehouse staff, finance team. Practical, hands-on, using your actual data.",
  },
  {
    icon: Shield,
    label: "Admin Training",
    desc: "For your internal Odoo administrator. Configuration, user management, basic troubleshooting, access controls.",
  },
  {
    icon: MessageCircle,
    label: "Module-Specific Deep Dives",
    desc: "When your team needs to master a specific module — inventory, accounting, manufacturing — we go deep, at your pace.",
  },
];

const SUPPORT_TIERS = [
  {
    name: "Basic",
    icon: LifeBuoy,
    price: "Email / Ticket",
    features: [
      "Email and ticket support",
      "Response within 24 business hours",
      "Bug fixes and configuration help",
      "Monthly status report",
    ],
    ideal: "Small teams, stable setups",
    highlight: false,
  },
  {
    name: "Standard",
    icon: Headphones,
    price: "Dedicated Support Hours",
    features: [
      "Everything in Basic",
      "Dedicated support hours per month",
      "Response within 4 business hours",
      "Proactive health checks",
      "Minor enhancements included",
    ],
    ideal: "Growing teams with regular changes",
    highlight: true,
  },
  {
    name: "Enterprise",
    icon: Zap,
    price: "Dedicated Consultant",
    features: [
      "Everything in Standard",
      "Named consultant for your account",
      "Priority response (same day / next day)",
      "Quarterly business reviews",
      "Access to custom dev pool",
    ],
    ideal: "Large deployments, complex operations",
    highlight: false,
  },
];

const BENEFITS = [
  {
    headline: "Confident users make fewer errors",
    body: "Trained users don't guess. They know exactly what to click, what to check, and when to escalate — which means fewer mistakes in your data.",
  },
  {
    headline: "Fast issue resolution",
    body: "When something breaks, your team knows who to call. We respond within our committed SLA, every time.",
  },
  {
    headline: "We improve as your needs change",
    body: "Business processes change. Odoo needs to keep up. Ongoing support means we make adjustments as your business evolves.",
  },
];

const RELATED = [
  {
    slug: "implementation",
    label: "Implementation",
    desc: "Training is part of every go-live",
  },
  {
    slug: "custom-dev",
    label: "Custom Development",
    desc: "When your team needs new capabilities",
  },
  {
    slug: "odoo-erp",
    label: "Odoo ERP Platform",
    desc: "Understanding the platform you're training on",
  },
];

export function TrainingSupport() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedTier, setSelectedTier] = useState<string>("Standard");

  return (
    <div data-ocid="training_support.page">
      {/* Hero */}
      <section className="gradient-primary py-24 px-4">
        <div className="container max-w-5xl mx-auto">
          <span className="inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1 rounded-full">
            Training & Support
          </span>
          <h1 className="font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-6 max-w-3xl">
            We Don't Leave After Go-Live
          </h1>
          <p className="text-primary-foreground/85 text-xl max-w-2xl leading-relaxed mb-8">
            User training, admin training, helpdesk, and ongoing support — so
            your team stays confident and your Odoo keeps running smoothly, long
            after we deliver the project.
          </p>
          <div className="flex flex-wrap gap-3">
            <CTAButton
              label="Get a Support Plan"
              size="lg"
              onClick={() => setModalOpen(true)}
              data-ocid="training_support.hero.primary_button"
            />
            <CTAButton
              label="Book a Training Session"
              size="lg"
              variant="outline"
              onClick={() => setModalOpen(true)}
              data-ocid="training_support.hero.secondary_button"
            />
          </div>
        </div>
      </section>

      {/* Training */}
      <section className="py-20 px-4 bg-background">
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="Training"
            title="Training that actually sticks"
            subtitle="Generic video tutorials don't work for ERP. We train your team in your Odoo environment, on your data, doing your actual workflows."
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRAINING_TYPES.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="bg-card border border-border rounded-2xl p-7 shadow-card hover:shadow-elevated transition-smooth"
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

      {/* Support Tiers */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="Support Plans"
            title="Ongoing support that matches your needs"
            subtitle="Three tiers — pick what fits your team size and how actively you use Odoo."
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SUPPORT_TIERS.map(
              ({ name, icon: Icon, price, features, ideal, highlight }) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setSelectedTier(name)}
                  onKeyDown={(e) => e.key === "Enter" && setSelectedTier(name)}
                  className={`bg-card rounded-2xl p-7 shadow-card cursor-pointer transition-smooth border-2 text-left w-full ${
                    selectedTier === name
                      ? "border-accent shadow-elevated"
                      : highlight
                        ? "border-primary/30"
                        : "border-border"
                  }`}
                  data-ocid={`training_support.tier.${name.toLowerCase()}.card`}
                >
                  {highlight && (
                    <span className="inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-3 bg-accent/10 px-3 py-1 rounded-full">
                      Most Popular
                    </span>
                  )}
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-display font-bold text-foreground text-xl mb-1">
                    {name}
                  </h3>
                  <p className="text-accent text-sm font-semibold mb-4">
                    {price}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <p className="text-xs text-muted-foreground border-t border-border pt-4">
                    <span className="font-semibold text-foreground">
                      Ideal for:
                    </span>{" "}
                    {ideal}
                  </p>
                </button>
              ),
            )}
          </div>
          <div className="text-center mt-8">
            <p className="text-muted-foreground text-sm mb-4">
              All plans are customised to your actual usage. Pricing based on
              scope of Odoo and team size.
            </p>
            <CTAButton
              label="Get a Support Quote"
              size="md"
              onClick={() => setModalOpen(true)}
              data-ocid="training_support.support_quote.primary_button"
            />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4 bg-background">
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="Why It Matters"
            title="What ongoing support actually does for your business"
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BENEFITS.map(({ headline, body }) => (
              <div
                key={headline}
                className="bg-card border border-border rounded-2xl p-7 shadow-card flex flex-col gap-3"
              >
                <Clock className="w-6 h-6 text-accent" />
                <h3 className="font-display font-semibold text-foreground">
                  {headline}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {body}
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
                data-ocid={`training_support.related.${slug}.link`}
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
            Your team shouldn't be guessing in Odoo
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8">
            Whether you need a one-off training session or an ongoing support
            partner — we're here. Tell us what you need.
          </p>
          <CTAButton
            label="Book a Training or Support Call"
            size="lg"
            onClick={() => setModalOpen(true)}
            data-ocid="training_support.cta.primary_button"
          />
        </div>
      </section>

      <LeadModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
