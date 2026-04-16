import { LeadModal } from "@/components/LeadModal";
import { CTAButton } from "@/components/ui/CTAButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TrustBadges } from "@/components/ui/TrustBadges";
import {
  AlertTriangle,
  BarChart2,
  Calendar,
  CheckCircle2,
  DollarSign,
  FileText,
  Globe,
  Mail,
  MessageCircle,
  RefreshCw,
  Users,
} from "lucide-react";
import { useState } from "react";

const PAIN_POINTS = [
  {
    icon: AlertTriangle,
    title: "Leads slipping through the cracks",
    body: "WhatsApp messages, emails, website enquiries, and phone calls all coming from different directions — with no single place to track them. Some leads just… disappear.",
  },
  {
    icon: Users,
    title: "Your pipeline lives in people's heads",
    body: "No visual stages, no clarity on who's at what step. Deals move (or die) based on memory and informal follow-ups. Good salespeople shouldn't have to wing it.",
  },
  {
    icon: FileText,
    title: "Quotations are a manual nightmare",
    body: "Copy-pasting product details from one sheet, hunting pricing from another, formatting in Word — then doing it again when the customer asks for a revision. Hours lost every week.",
  },
];

const FEATURES = [
  {
    icon: BarChart2,
    title: "Visual Pipeline",
    body: "Drag-and-drop Kanban board. See every lead, every stage, at a glance. No guesswork.",
  },
  {
    icon: Calendar,
    title: "Activity Reminders",
    body: "Scheduled call-backs, follow-up emails, and meeting reminders — all in one place, never missed.",
  },
  {
    icon: FileText,
    title: "Instant Quotation Builder",
    body: "Create professional quotes in minutes with pre-filled product data, pricing, and terms.",
  },
  {
    icon: RefreshCw,
    title: "Quote → Order → Invoice",
    body: "One-click conversion from quotation to sale order to invoice. No re-typing, no errors.",
  },
  {
    icon: Users,
    title: "Customer Portal",
    body: "Customers can view quotes, approve orders, and track their history online. Fewer back-and-forths.",
  },
  {
    icon: BarChart2,
    title: "Sales Dashboard",
    body: "Real-time performance metrics: revenue targets, win rates, pipeline value, and team activity.",
  },
  {
    icon: Globe,
    title: "Multi-Currency Support",
    body: "Sell to clients across markets. Automatic currency conversion, no manual calculation needed.",
  },
];

export function CRMSales() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div data-ocid="crm_sales.page">
      {/* Hero */}
      <section
        className="gradient-primary py-20 px-4"
        data-ocid="crm_sales.hero.section"
      >
        <div className="container max-w-5xl mx-auto text-center">
          <span className="inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1.5 rounded-full">
            Odoo CRM & Sales · Agrochemical Industry
          </span>
          <h1 className="font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-6">
            Run Your Agrochemical Sales Business{" "}
            <br className="hidden md:block" />
            With Odoo CRM & Sales
          </h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            If you made it here, something in your daily workflow isn't working
            as smoothly as it could be. Let's fix that.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            <CTAButton
              label="Book a Meeting"
              size="lg"
              onClick={() => setModalOpen(true)}
              data-ocid="crm_sales.hero.book_meeting.primary_button"
            />
            <a
              href="mailto:info@rootlevel.in"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-semibold text-sm hover:bg-primary-foreground/10 transition-smooth"
              data-ocid="crm_sales.hero.email.link"
            >
              <Mail className="w-4 h-4" />
              Email Us
            </a>
            <a
              href="https://wa.me/917211121177?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20Odoo%20CRM%20%26%20Sales"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-semibold text-sm hover:bg-primary-foreground/10 transition-smooth"
              data-ocid="crm_sales.hero.whatsapp.link"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>
          <TrustBadges variant="dark" />
        </div>
      </section>

      {/* Pain Points */}
      <section
        className="py-20 px-4 bg-background"
        data-ocid="crm_sales.problems.section"
      >
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="Sound Familiar?"
            title="The Problems We Hear Every Week"
            subtitle="These aren't rare edge cases — they're the exact frustrations that agrochemical sales teams tell us about constantly."
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PAIN_POINTS.map(({ icon: Icon, title, body }, i) => (
              <div
                key={title}
                className="bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-elevated transition-smooth"
                data-ocid={`crm_sales.problems.item.${i + 1}`}
              >
                <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-destructive" />
                </div>
                <h3 className="font-display font-bold text-foreground text-lg mb-3">
                  {title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solution Bridge */}
      <section
        className="py-20 px-4 bg-muted/30 border-y border-border"
        data-ocid="crm_sales.solution.section"
      >
        <div className="container max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/10 px-3 py-1.5 rounded-full">
              The Fix
            </span>
            <h2 className="font-display font-bold text-foreground text-3xl md:text-4xl mb-4 leading-tight">
              Odoo CRM & Sales — Built for How Your Team Actually Sells
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
              One platform. Every lead, every quote, every order — tracked,
              automated, and visible. Your team spends time selling, not
              managing spreadsheets.
            </p>
          </div>
          <div className="bg-card border border-border rounded-2xl p-8 shadow-elevated">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Visual drag-and-drop sales pipeline",
                "Automatic activity reminders and follow-ups",
                "Instant professional quotation builder",
                "One-click quote → order → invoice conversion",
                "Customer self-service portal",
                "Real-time sales performance dashboard",
                "Multi-currency and multi-pricelist support",
                "WhatsApp & email communication log",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span className="text-foreground text-sm font-medium">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        className="py-20 px-4 bg-background"
        data-ocid="crm_sales.features.section"
      >
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="Features"
            title="What You Actually Get"
            subtitle="Not a list of buzzwords — a breakdown of the tools that will change how your sales team works."
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map(({ icon: Icon, title, body }, i) => (
              <div
                key={title}
                className="group bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-elevated hover:border-primary/30 transition-smooth"
                data-ocid={`crm_sales.features.item.${i + 1}`}
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-smooth">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-2">
                  {title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section
        className="py-16 px-4 gradient-primary"
        data-ocid="crm_sales.cta_banner.section"
      >
        <div className="container max-w-3xl mx-auto text-center">
          <h2 className="font-display font-bold text-primary-foreground text-3xl md:text-4xl mb-4 leading-tight">
            Ready to see this in action for your business?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
            A 30-minute demo costs you nothing. We'll show you exactly how Odoo
            CRM works for an agrochemical sales setup — live, with real data.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <CTAButton
              label="Book a Meeting"
              size="lg"
              onClick={() => setModalOpen(true)}
              data-ocid="crm_sales.cta_banner.book_meeting.primary_button"
            />
            <a
              href="https://wa.me/917211121177?text=Hi%2C%20I%20want%20a%20demo%20of%20Odoo%20CRM%20for%20Agrochemical%20Sales"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-semibold text-sm hover:bg-primary-foreground/10 transition-smooth"
              data-ocid="crm_sales.cta_banner.whatsapp.link"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
            <a
              href="mailto:info@rootlevel.in"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-semibold text-sm hover:bg-primary-foreground/10 transition-smooth"
              data-ocid="crm_sales.cta_banner.email.link"
            >
              <Mail className="w-4 h-4" />
              Email Us
            </a>
          </div>
          <div className="flex items-center justify-center gap-6 flex-wrap">
            <span className="flex items-center gap-2 text-primary-foreground/70 text-sm">
              <CheckCircle2 className="w-4 h-4 text-accent" />
              200+ solutions delivered
            </span>
            <span className="text-primary-foreground/40">·</span>
            <span className="flex items-center gap-2 text-primary-foreground/70 text-sm">
              <CheckCircle2 className="w-4 h-4 text-accent" />
              6+ years experience
            </span>
            <span className="text-primary-foreground/40">·</span>
            <span className="flex items-center gap-2 text-primary-foreground/70 text-sm">
              <DollarSign className="w-4 h-4 text-accent" />
              No hidden charges
            </span>
          </div>
        </div>
      </section>

      <LeadModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
