import { LeadModal } from "@/components/LeadModal";
import { CTAButton } from "@/components/ui/CTAButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Shield,
  ThumbsUp,
} from "lucide-react";
import { useState } from "react";

const HONEST_POINTS = [
  {
    icon: Clock,
    headline: "Realistic timelines — upfront",
    body: "We tell you exactly how long it'll take before we start. If something comes up that changes the scope, you'll know before we spend a rupee more.",
  },
  {
    icon: Shield,
    headline: "No hidden fees",
    body: "Fixed-price projects where possible. Time-and-material only when the scope genuinely requires it. You always know what you're paying.",
  },
  {
    icon: ThumbsUp,
    headline: "Phased rollout available",
    body: "You don't have to switch everything at once. We can go live module-by-module to reduce risk and let your team adapt.",
  },
  {
    icon: CheckCircle2,
    headline: "Post-live support included",
    body: "The first 30 days after go-live are the hardest. Our support is included in every project — no upsell required.",
  },
];

const PROCESS = [
  {
    step: "01",
    label: "GAP Analysis",
    desc: "We document your current processes, pain points, and what needs to change. This is where we catch problems before they become expensive.",
  },
  {
    step: "02",
    label: "Requirements",
    desc: "A detailed scope document you sign off on. No surprises later.",
  },
  {
    step: "03",
    label: "Configuration",
    desc: "We build your Odoo environment in a staging system first — fully configured for your business before anyone goes near production.",
  },
  {
    step: "04",
    label: "Testing",
    desc: "UAT with your team. We fix, you approve. No shortcuts.",
  },
  {
    step: "05",
    label: "Training",
    desc: "Role-based sessions — sales team, warehouse staff, finance team, admins all get relevant training.",
  },
  {
    step: "06",
    label: "Go Live",
    desc: "Supervised launch with Rootlevel team on standby. We stay close for 4 weeks post-launch.",
  },
];

const INDUSTRIES = [
  "Manufacturing & Production",
  "Trading & Distribution",
  "Professional Services",
  "E-commerce & Retail",
  "Logistics & Supply Chain",
  "Healthcare & Pharma",
];

const RELATED = [
  {
    slug: "odoo-erp",
    label: "Odoo ERP Platform",
    desc: "All modules, fully connected",
  },
  {
    slug: "training-support",
    label: "Training & Support",
    desc: "Post-live confidence and ongoing help",
  },
  {
    slug: "custom-dev",
    label: "Custom Development",
    desc: "When standard modules aren't enough",
  },
];

export function Implementation() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div data-ocid="implementation.page">
      {/* Hero */}
      <section className="gradient-primary py-24 px-4">
        <div className="container max-w-5xl mx-auto">
          <span className="inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1 rounded-full">
            Implementation
          </span>
          <h1 className="font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-6 max-w-3xl">
            New to Odoo? Or Starting Over? We Do It Right.
          </h1>
          <p className="text-primary-foreground/85 text-xl max-w-2xl leading-relaxed mb-8">
            Whether you're implementing Odoo for the first time or fixing a
            previous attempt that didn't go well — we've seen it all, and we
            know how to make it work.
          </p>
          <div className="flex flex-wrap gap-3">
            <CTAButton
              label="Start Your Implementation"
              size="lg"
              onClick={() => setModalOpen(true)}
              data-ocid="implementation.hero.primary_button"
            />
            <CTAButton
              label="Fix a Broken Setup"
              size="lg"
              variant="outline"
              onClick={() => setModalOpen(true)}
              data-ocid="implementation.hero.secondary_button"
            />
          </div>
        </div>
      </section>

      {/* Honest note about fixing bad setups */}
      <section className="py-12 px-4 bg-accent/5 border-y border-accent/20">
        <div className="container max-w-5xl mx-auto flex gap-5 items-start">
          <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6 text-accent" />
          </div>
          <div>
            <h2 className="font-display font-semibold text-foreground text-lg mb-2">
              Had a bad Odoo experience? You're not alone.
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-3xl">
              We've helped dozens of businesses recover from poorly done
              implementations — missing configurations, wrong chart of accounts,
              data that never got migrated properly. We don't blame the previous
              team; we just focus on getting you to where you should be. No
              drama, no judgment, just clean work.
            </p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 px-4 bg-background">
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="What We Cover"
            title="Full-cycle implementation, done honestly"
            subtitle="From fresh deployments for new Odoo users to complete overhauls for businesses that need a reset — we cover all scenarios."
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HONEST_POINTS.map(({ icon: Icon, headline, body }) => (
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

      {/* Process */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="Our Process"
            title="How we run an Odoo implementation"
            subtitle="Six clear phases. You're involved at every step. Nothing happens without your sign-off."
            align="center"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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

      {/* Industries */}
      <section className="py-20 px-4 bg-background">
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="Who We've Done This For"
            title="Industries we've implemented Odoo in"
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
                data-ocid={`implementation.related.${slug}.link`}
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
            Let's talk about your implementation
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8">
            Fresh start or recovery — tell us where you are, and we'll tell you
            honestly what it'll take to get you live.
          </p>
          <CTAButton
            label="Book a Free GAP Review"
            size="lg"
            onClick={() => setModalOpen(true)}
            data-ocid="implementation.cta.primary_button"
          />
        </div>
      </section>

      <LeadModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
