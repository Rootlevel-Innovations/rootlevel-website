import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Heart, MapPin, Send, Zap } from "lucide-react";

interface JobRole {
  title: string;
  experience: string;
  location: string;
  type: string;
  description: string;
}

const ROLES: JobRole[] = [
  {
    title: "Odoo Developer",
    experience: "2+ years experience",
    location: "Rajkot, Gujarat",
    type: "Full Time",
    description:
      "You'll be writing Python modules, customising existing Odoo apps, and building new ones from scratch. You should be comfortable with Odoo's ORM, XML views, and ideally JavaScript/OWL for frontend work.",
  },
  {
    title: "Business Analyst / Odoo Consultant",
    experience: "1+ years experience",
    location: "Rajkot, Gujarat",
    type: "Full Time",
    description:
      "You'll sit between client and developer — understanding what the business actually needs, translating it into Odoo workflows, and making sure the implementation solves real problems.",
  },
];

const VALUES = [
  {
    icon: Heart,
    title: "Quality over quantity",
    body: "We'd rather do fewer projects well than rush through everything. Every client gets proper attention.",
  },
  {
    icon: Zap,
    title: "No bureaucracy",
    body: "Small team, direct communication. If you spot something broken, you fix it or say something — no approval chains.",
  },
  {
    icon: Briefcase,
    title: "Real projects, real impact",
    body: "The things you build actually run businesses. It's not internal tooling nobody uses — it's live ERP that teams depend on daily.",
  },
];

export function Careers() {
  return (
    <div data-ocid="careers.page">
      {/* Hero */}
      <section
        className="gradient-primary py-20 px-4"
        data-ocid="careers.hero.section"
      >
        <div className="container max-w-4xl mx-auto text-center">
          <span className="inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1.5 rounded-full">
            Careers at Rootlevel
          </span>
          <h1 className="font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-5">
            Build Real Things with People
            <br className="hidden md:block" />
            Who Care About Quality
          </h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            We're a small, focused team in Rajkot working on Odoo
            implementations that actually help businesses grow. No corporate
            fluff — just good work, honest feedback, and real projects.
          </p>
        </div>
      </section>

      {/* Culture */}
      <section
        className="py-20 px-4 bg-background"
        data-ocid="careers.culture.section"
      >
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="Our Culture"
            title="What Working Here Looks Like"
            subtitle="We're not going to claim we have unlimited PTO and free lunches. Here's what we actually offer."
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VALUES.map(({ icon: Icon, title, body }, i) => (
              <div
                key={title}
                className="bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-elevated transition-smooth"
                data-ocid={`careers.culture.item.${i + 1}`}
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6 text-accent" />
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

      {/* Open Roles */}
      <section
        className="py-20 px-4 bg-muted/30 border-y border-border"
        data-ocid="careers.roles.section"
      >
        <div className="container max-w-4xl mx-auto">
          <SectionHeader
            tag="Open Positions"
            title="We're Currently Hiring"
            subtitle="Two roles open right now. If you're in Rajkot and want to do work that matters, read on."
            align="center"
          />
          <div className="space-y-5">
            {ROLES.map((role, i) => (
              <div
                key={role.title}
                className="bg-card border border-border rounded-2xl p-7 shadow-card hover:shadow-elevated transition-smooth"
                data-ocid={`careers.roles.item.${i + 1}`}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-display font-bold text-foreground text-2xl mb-2">
                      {role.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {role.experience}
                      </Badge>
                      <span className="flex items-center gap-1.5 text-muted-foreground text-xs">
                        <MapPin className="w-3.5 h-3.5" />
                        {role.location}
                      </span>
                      <Badge
                        variant="outline"
                        className="text-xs border-accent/30 text-accent"
                      >
                        {role.type}
                      </Badge>
                    </div>
                  </div>
                  <a
                    href={`mailto:careers@rootlevel.in?subject=Application: ${encodeURIComponent(role.title)}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground font-semibold text-sm rounded-lg hover:bg-primary/90 transition-smooth shrink-0"
                    data-ocid={`careers.roles.item.${i + 1}.apply.button`}
                  >
                    <Send className="w-4 h-4" />
                    Apply Now
                  </a>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {role.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Application */}
      <section
        className="py-16 px-4 bg-background"
        data-ocid="careers.open_application.section"
      >
        <div className="container max-w-2xl mx-auto text-center">
          <div className="bg-card border border-border rounded-2xl p-10 shadow-elevated">
            <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
              <Send className="w-7 h-7 text-accent" />
            </div>
            <h2 className="font-display font-bold text-foreground text-2xl mb-3">
              Don't see a fit?
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              If you're good at Odoo or business analysis and want to work on
              something meaningful, send us your resume anyway. We hire people,
              not just job specs.
            </p>
            <a
              href="mailto:careers@rootlevel.in?subject=Open Application"
              className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground font-semibold text-sm rounded-lg hover:bg-accent/90 transition-smooth"
              data-ocid="careers.open_application.email.button"
            >
              <Send className="w-4 h-4" />
              Send Your Resume to careers@rootlevel.in
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
