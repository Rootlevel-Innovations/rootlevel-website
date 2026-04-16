import { LeadModal } from "@/components/LeadModal";
import { CTAButton } from "@/components/ui/CTAButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { TrustBadges } from "@/components/ui/TrustBadges";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { ServiceCardData } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronRight,
  Clock,
  DollarSign,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { useState } from "react";

const SERVICES: ServiceCardData[] = [
  {
    icon: "⚙️",
    title: "Odoo ERP",
    description:
      "The complete business platform. Sales, inventory, accounting, HR — all connected and configured for how you actually work.",
    href: "/services/odoo-erp",
  },
  {
    icon: "🚀",
    title: "Odoo Implementation",
    description:
      "From scratch or migration. We set up Odoo the right way, the first time. Milestone-driven. No messy handovers.",
    href: "/services/implementation",
  },
  {
    icon: "🤖",
    title: "Automation (Make/Zapier/n8n)",
    description:
      "Stop doing manually what software can do for you. We design automations that save real hours every week.",
    href: "/services/automation",
  },
  {
    icon: "💻",
    title: "Custom Development",
    description:
      "Need something Odoo doesn't have out of the box? We build it — clean code, proper docs, upgrade-safe.",
    href: "/services/custom-dev",
  },
  {
    icon: "🔗",
    title: "Integrations",
    description:
      "Connect Odoo with your existing tools — eCommerce, CRM, accounting, Shiprocket, and more.",
    href: "/services/integrations",
  },
  {
    icon: "🛟",
    title: "Training & Support",
    description:
      "Your team trained, your questions answered, your system kept running. We don't disappear after go-live.",
    href: "/services/training-support",
  },
];

const PROCESS = [
  {
    step: "01",
    title: "GAP Analysis",
    body: "We audit your current workflow and identify exactly where Odoo can help — and where it can't.",
  },
  {
    step: "02",
    title: "Requirements Gathering",
    body: "We sit down with your team to understand how you actually work. Not just what the software says.",
  },
  {
    step: "03",
    title: "Implementation & Testing",
    body: "We build, configure, and test until it works exactly as needed. Regular demos so you're never in the dark.",
  },
  {
    step: "04",
    title: "Training",
    body: "Your team gets hands-on training before going live. No one left behind — even the non-tech folks.",
  },
  {
    step: "05",
    title: "Go Live",
    body: "Launch day is calm because we've prepared thoroughly. Post-launch hypercare included for 30 days.",
  },
];

const WHY_US = [
  {
    icon: Award,
    title: "Certified Odoo Experts",
    body: "6+ years of deep Odoo platform knowledge. We know what works and what's just sales fluff.",
  },
  {
    icon: DollarSign,
    title: "Honest Pricing",
    body: "No hidden fees, no bloated quotes. You get a clear scope and fixed price before we start anything.",
  },
  {
    icon: Zap,
    title: "Agile Delivery",
    body: "We work in sprints. You see real progress every week — not a big reveal six months later.",
  },
  {
    icon: RefreshCw,
    title: "Long-term Support",
    body: "We don't disappear after go-live. Dedicated support, fast response times, monthly health checks.",
  },
];

const FAQ = [
  {
    question: "What does Odoo implementation actually cost?",
    answer:
      "Depends on your module needs and business size. We give you an honest estimate after a free GAP analysis — no strings attached. Most implementations for MSMEs fall between ₹1.5L to ₹8L depending on scope.",
  },
  {
    question: "How long does Odoo implementation take?",
    answer:
      "Typically 4–12 weeks depending on scope. We'll give you a realistic timeline, not a sales estimate. Small focused implementations can go live in as little as 3 weeks.",
  },
  {
    question: "What if we've had a bad experience with Odoo before?",
    answer:
      "We hear this often. Our process starts with understanding what went wrong last time, so we don't repeat it. Most of our clients come to us after a failed implementation elsewhere.",
  },
];

const STATS = [
  { value: "200+", label: "Solutions Delivered", icon: TrendingUp },
  { value: "6+", label: "Years Experience", icon: Clock },
  { value: "15M+", label: "Odoo Users Globally", icon: Globe },
  { value: "50+", label: "MSMEs Served", icon: Users },
];

const INDUSTRIES = [
  { name: "Manufacturing", icon: "🏭" },
  { name: "Trading & Distribution", icon: "📦" },
  { name: "Agrochemical", icon: "🌱" },
  { name: "Education", icon: "🎓" },
  { name: "E-commerce", icon: "🛒" },
  { name: "Services", icon: "💼" },
];

const TESTIMONIALS = [
  {
    name: "Karan Mehta",
    role: "Director, Mehta Exports",
    stars: 5,
    text: "We had a half-broken Odoo setup before Rootlevel. In 6 weeks they turned it into something our team actually uses. Inventory tracking alone saved us 3 hours a day.",
  },
  {
    name: "Priya Sharma",
    role: "COO, Sharma Polymers",
    stars: 5,
    text: "Honest people. They told us we didn't need the expensive module we were sold previously. That saved us ₹2L and they still delivered a better system.",
  },
  {
    name: "Rohan Desai",
    role: "Founder, Desai Logistics",
    stars: 5,
    text: "The automation they built for our invoicing and payment reminders practically pays for itself every month. Clear communication throughout.",
  },
];

export function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div data-ocid="home.page">
      {/* ─── HERO ─── */}
      <section
        className="relative overflow-hidden"
        id="hero"
        data-ocid="home.hero.section"
      >
        {/* Background grid pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            backgroundImage: `linear-gradient(oklch(0.98 0 0) 1px, transparent 1px),
              linear-gradient(90deg, oklch(0.98 0 0) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
        <div className="gradient-primary relative z-10 py-24 md:py-32 px-4">
          <div className="container max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
              {/* Left copy */}
              <div className="animate-slide-up">
                <span className="inline-flex items-center gap-1.5 text-accent font-semibold text-xs uppercase tracking-widest mb-6 bg-accent/20 px-4 py-2 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
                  Odoo ERP Specialists · Rajkot, India
                </span>
                <h1 className="font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-[3.5rem] leading-[1.1] mb-6 tracking-tight">
                  We Fix Broken Odoo.
                  <br />
                  <span className="text-accent">We Build What Works.</span>
                </h1>
                <p className="text-primary-foreground/80 text-lg md:text-xl leading-relaxed max-w-lg mb-8">
                  Rootlevel has spent the last 6+ years helping MSMEs get real
                  value from Odoo — not just the promise of it. No hype, no
                  shortcuts, just clean implementation and honest work.
                </p>
                <div className="flex flex-wrap gap-3 mb-10">
                  <CTAButton
                    label="Book Free Consultation"
                    size="lg"
                    onClick={() => setModalOpen(true)}
                    data-ocid="home.hero.book_consultation.primary_button"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById("process")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="inline-flex items-center gap-2 px-6 py-4 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-semibold text-sm hover:bg-primary-foreground/10 transition-smooth"
                    data-ocid="home.hero.see_process.link"
                  >
                    See How We Work
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <TrustBadges variant="dark" />
              </div>

              {/* Right proof cards */}
              <div className="hidden lg:flex flex-col gap-4 animate-fade-in">
                <div className="bg-primary-foreground/10 backdrop-blur border border-primary-foreground/20 rounded-2xl p-6 hover:bg-primary-foreground/15 transition-smooth">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-5 h-5 text-accent-foreground" />
                    </div>
                    <div>
                      <div className="font-display font-semibold text-primary-foreground text-sm">
                        Fixed a broken Odoo implementation
                      </div>
                      <div className="text-primary-foreground/60 text-xs">
                        Mehta Exports · Completed in 3 weeks
                      </div>
                    </div>
                  </div>
                  <p className="text-primary-foreground/75 text-sm leading-relaxed">
                    Migrated 5 years of data, rebuilt 3 broken workflows,
                    trained 12 staff. System now runs without daily
                    firefighting.
                  </p>
                  <div className="flex gap-1 mt-3">
                    {["s1", "s2", "s3", "s4", "s5"].map((k) => (
                      <Star
                        key={k}
                        className="w-3.5 h-3.5 fill-accent text-accent"
                      />
                    ))}
                  </div>
                </div>
                <div className="bg-primary-foreground/10 backdrop-blur border border-primary-foreground/20 rounded-2xl p-6 hover:bg-primary-foreground/15 transition-smooth">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center shrink-0">
                      <Zap className="w-5 h-5 text-accent-foreground" />
                    </div>
                    <div>
                      <div className="font-display font-semibold text-primary-foreground text-sm">
                        Automated invoice & payment reminders
                      </div>
                      <div className="text-primary-foreground/60 text-xs">
                        Desai Logistics · Done in 1 week
                      </div>
                    </div>
                  </div>
                  <p className="text-primary-foreground/75 text-sm leading-relaxed">
                    Saved 14+ hours/month on manual follow-ups. Payment
                    collection improved by 23% in the first quarter.
                  </p>
                  <div className="flex gap-1 mt-3">
                    {["s1", "s2", "s3", "s4", "s5"].map((k) => (
                      <Star
                        key={k}
                        className="w-3.5 h-3.5 fill-accent text-accent"
                      />
                    ))}
                  </div>
                </div>
                {/* Quick contact in hero */}
                <div className="bg-primary-foreground/5 border border-primary-foreground/15 rounded-xl px-5 py-3.5 flex items-center justify-between">
                  <span className="text-primary-foreground/70 text-xs font-medium">
                    Questions? Reach us directly:
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href="tel:+917211121177"
                      className="flex items-center gap-1.5 text-primary-foreground/80 hover:text-primary-foreground transition-smooth text-xs font-semibold"
                      data-ocid="home.hero.phone.link"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      +91 72111 21177
                    </a>
                    <span className="text-primary-foreground/30">|</span>
                    <a
                      href="https://wa.me/917211121177?text=Hi%2C%20I%27d%20like%20to%20discuss%20my%20Odoo%20project"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-primary-foreground/80 hover:text-primary-foreground transition-smooth text-xs font-semibold"
                      data-ocid="home.hero.whatsapp.link"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section
        className="py-20 px-4 bg-background"
        id="services"
        data-ocid="home.services.section"
      >
        <div className="container max-w-7xl mx-auto">
          <SectionHeader
            tag="What We Do"
            title="Everything Your Business Needs to Run on Odoo"
            subtitle="From first implementation to ongoing support — we cover the full Odoo lifecycle for growing businesses."
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((card, i) => (
              <ServiceCard
                key={card.href}
                card={card}
                data-ocid={`home.services.item.${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ─── PROCESS ─── */}
      <section
        className="py-20 px-4 bg-muted/30 border-y border-border"
        id="process"
        data-ocid="home.process.section"
      >
        <div className="container max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4">
              <span className="inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-3 bg-accent/10 px-3 py-1 rounded-full">
                How We Work
              </span>
              <h2 className="font-display font-bold text-foreground text-3xl md:text-4xl leading-tight mb-4">
                Our Process — No Surprises,{" "}
                <span className="text-primary">Just Progress</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Five clear steps. Every implementation follows this. No scope
                creep, no communication blackouts.
              </p>
              <div className="bg-card border border-border rounded-xl p-5 shadow-card mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                  <span className="font-display font-semibold text-foreground text-sm">
                    Proven across 200+ implementations
                  </span>
                </div>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  We've refined this process across manufacturing, trading,
                  services, and e-commerce businesses.
                </p>
              </div>
              <CTAButton
                label="Start Your Free GAP Analysis"
                size="md"
                onClick={() => setModalOpen(true)}
                data-ocid="home.process.start_gap.primary_button"
              />
            </div>

            <div className="lg:col-span-8">
              <div className="space-y-4">
                {PROCESS.map(({ step, title, body }, i) => (
                  <div
                    key={step}
                    className="group flex gap-5 bg-card border border-border rounded-xl p-5 shadow-card hover:shadow-elevated hover:border-primary/20 transition-smooth"
                    data-ocid={`home.process.item.${i + 1}`}
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shadow-card">
                      <span className="font-display font-bold text-primary-foreground text-sm">
                        {step}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-semibold text-foreground mb-1.5 group-hover:text-primary transition-colors duration-200">
                        {title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {body}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground/40 shrink-0 self-center group-hover:text-primary/50 transition-colors duration-200" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── WHY ROOTLEVEL ─── */}
      <section
        className="py-20 px-4 bg-background"
        id="why-rootlevel"
        data-ocid="home.why_us.section"
      >
        <div className="container max-w-7xl mx-auto">
          <SectionHeader
            tag="Why Rootlevel"
            title="Why Businesses Choose Rootlevel"
            subtitle="Most Odoo partners oversell and underdeliver. Here's what makes working with us different."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {WHY_US.map(({ icon: Icon, title, body }, i) => (
              <div
                key={title}
                className="bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-elevated transition-smooth group"
                data-ocid={`home.why_us.item.${i + 1}`}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/8 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors duration-200">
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

          {/* FAQ Accordion */}
          <div className="max-w-3xl mx-auto">
            <h3 className="font-display font-bold text-foreground text-xl mb-6 text-center">
              Frequently Asked Questions
            </h3>
            <Accordion
              type="single"
              collapsible
              className="space-y-3"
              data-ocid="home.faq.section"
            >
              {FAQ.map(({ question, answer }, i) => (
                <AccordionItem
                  key={question}
                  value={`faq-${i}`}
                  className="bg-card border border-border rounded-xl px-6 shadow-card data-[state=open]:border-primary/20 data-[state=open]:shadow-elevated transition-smooth"
                  data-ocid={`home.faq.item.${i + 1}`}
                >
                  <AccordionTrigger className="font-display font-semibold text-foreground text-left hover:no-underline py-5 hover:text-primary transition-colors duration-200">
                    {question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                    {answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <section
        className="py-14 px-4 gradient-primary"
        data-ocid="home.stats.section"
      >
        <div className="container max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map(({ value, label, icon: Icon }, i) => (
              <div
                key={label}
                className="text-center"
                data-ocid={`home.stats.item.${i + 1}`}
              >
                <div className="flex justify-center mb-2">
                  <Icon className="w-5 h-5 text-accent" />
                </div>
                <div className="font-display font-bold text-primary-foreground text-4xl mb-1">
                  {value}
                </div>
                <div className="text-primary-foreground/70 text-sm font-medium">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── INDUSTRIES ─── */}
      <section
        className="py-16 px-4 bg-muted/30 border-y border-border"
        id="industries"
        data-ocid="home.industries.section"
      >
        <div className="container max-w-5xl mx-auto text-center">
          <SectionHeader
            tag="Industries"
            title="We've Worked Across These Industries"
            subtitle="Each industry has unique workflows. We've seen most of them."
            align="center"
          />
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {INDUSTRIES.map(({ name, icon }) => (
              <div
                key={name}
                className="flex items-center gap-2 bg-card border border-border rounded-full px-5 py-2.5 shadow-card hover:shadow-elevated hover:border-primary/30 hover:-translate-y-0.5 transition-smooth cursor-default"
              >
                <span className="text-base">{icon}</span>
                <span className="text-sm font-medium text-foreground">
                  {name}
                </span>
              </div>
            ))}
          </div>
          <Link
            to="/industries/crm-sales"
            className="inline-flex items-center gap-2 text-accent font-semibold text-sm hover:underline transition-smooth"
            data-ocid="home.industries.explore.link"
          >
            See industry-specific solutions
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section
        className="py-20 px-4 bg-background"
        data-ocid="home.testimonials.section"
      >
        <div className="container max-w-6xl mx-auto">
          <SectionHeader
            tag="Client Stories"
            title="What Our Clients Say"
            subtitle="Don't take our word for it. Here's what a few of our clients shared after their projects wrapped up."
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(({ name, role, stars, text }, i) => (
              <div
                key={name}
                className="bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-elevated transition-smooth flex flex-col"
                data-ocid={`home.testimonials.item.${i + 1}`}
              >
                <div className="flex gap-1 mb-4">
                  {["r1", "r2", "r3", "r4", "r5"].slice(0, stars).map((k) => (
                    <Star key={k} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1 italic">
                  "{text}"
                </p>
                <div className="border-t border-border pt-4">
                  <div className="font-display font-semibold text-foreground text-sm">
                    {name}
                  </div>
                  <div className="text-muted-foreground text-xs mt-0.5">
                    {role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FINAL CTA BANNER ─── */}
      <section
        className="py-20 px-4 gradient-primary relative overflow-hidden"
        data-ocid="home.cta_banner.section"
      >
        {/* Decorative circles */}
        <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-accent/10 pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-primary-foreground/5 pointer-events-none" />
        <div className="container max-w-3xl mx-auto text-center relative z-10">
          <span className="inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-4 py-1.5 rounded-full">
            Ready to start?
          </span>
          <h2 className="font-display font-bold text-primary-foreground text-3xl md:text-4xl xl:text-5xl mb-5 leading-tight">
            Ready to stop struggling
            <br />
            and start scaling?
          </h2>
          <p className="text-primary-foreground/80 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
            Book a free 30-minute consultation. No pitch, no pressure — just an
            honest look at what Odoo can do for your business.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <CTAButton
              label="Book Free Consultation"
              size="lg"
              onClick={() => setModalOpen(true)}
              data-ocid="home.cta_banner.book_consultation.primary_button"
            />
            <a
              href="mailto:info@rootlevel.in"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-semibold text-sm hover:bg-primary-foreground/10 transition-smooth"
              data-ocid="home.cta_banner.email.link"
            >
              <Mail className="w-4 h-4" />
              Email us
            </a>
            <a
              href="https://wa.me/917211121177?text=Hi%2C%20I%20want%20to%20know%20more%20about%20Odoo%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-lg border-2 border-primary-foreground/30 text-primary-foreground font-semibold text-sm hover:bg-primary-foreground/10 transition-smooth"
              data-ocid="home.cta_banner.whatsapp.link"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp us
            </a>
          </div>
          <p className="text-primary-foreground/50 text-xs mt-8">
            Or call us directly:{" "}
            <a
              href="tel:+917211121177"
              className="text-primary-foreground/80 hover:text-primary-foreground transition-smooth font-semibold"
              data-ocid="home.cta_banner.phone.link"
            >
              +91 72111 21177
            </a>{" "}
            · Rajkot, Gujarat, India
          </p>
        </div>
      </section>

      <LeadModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
