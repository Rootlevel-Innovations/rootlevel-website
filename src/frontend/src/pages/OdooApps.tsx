import { LeadModal } from "@/components/LeadModal";
import { CTAButton } from "@/components/ui/CTAButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Package } from "lucide-react";
import { useState } from "react";

interface OdooApp {
  title: string;
  description: string;
  longDesc: string;
  storeUrl: string | null;
  badge: string;
  available: boolean;
}

const APPS: OdooApp[] = [
  {
    title: "Advance Drag & Drop Files",
    description:
      "Upload single or multiple files with optional virus scanning.",
    longDesc:
      "Drag-and-drop file uploads with ClamAV virus scanning built in. Works on any Odoo model — attachments, contacts, sale orders, and more. Available for Odoo 16, 17, and 18.",
    storeUrl:
      "https://apps.odoo.com/apps/modules/18.0/advance_drag_and_drop_rl",
    badge: "Live on App Store",
    available: true,
  },
  {
    title: "Product Catalogue Generator",
    description:
      "Auto-generate professional product catalogues from Odoo data.",
    longDesc:
      "Pull product names, descriptions, images, and pricing from Odoo and generate a formatted PDF catalogue in one click. Great for agrochemical, manufacturing, and trading companies.",
    storeUrl: null,
    badge: "Coming Soon",
    available: false,
  },
  {
    title: "Barcode Generator",
    description: "Generate and print barcodes directly inside Odoo.",
    longDesc:
      "Create and print barcodes for products, inventory items, or custom records from inside Odoo. Supports multiple barcode formats — EAN13, QR, Code128.",
    storeUrl: null,
    badge: "Coming Soon",
    available: false,
  },
  {
    title: "User Activity & Session Control",
    description: "Monitor and control user sessions in your Odoo instance.",
    longDesc:
      "See who's logged in, what they're doing, and manage sessions from a central dashboard. Useful for security audits, license management, and compliance.",
    storeUrl: null,
    badge: "Coming Soon",
    available: false,
  },
];

export function OdooApps() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div data-ocid="odoo_apps.page">
      {/* Hero */}
      <section
        className="gradient-primary py-20 px-4"
        data-ocid="odoo_apps.hero.section"
      >
        <div className="container max-w-4xl mx-auto text-center">
          <span className="inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1.5 rounded-full">
            Odoo Apps by Rootlevel
          </span>
          <h1 className="font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-5">
            Plugins Built by Practitioners,
            <br className="hidden md:block" /> for Practitioners
          </h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Rootlevel builds Odoo apps for our clients. The best ones, we share
            with the world.
          </p>
        </div>
      </section>

      {/* App Cards */}
      <section
        className="py-20 px-4 bg-background"
        data-ocid="odoo_apps.apps.section"
      >
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="Our Apps"
            title="Tools We Built Because We Needed Them"
            subtitle="Every app here started as a real client requirement. If we found a gap in Odoo's default functionality, we built the solution — and then made it available to everyone."
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {APPS.map((app, i) => (
              <div
                key={app.title}
                className="group bg-card border border-border rounded-2xl p-7 shadow-card hover:shadow-elevated hover:border-primary/30 transition-smooth flex flex-col"
                data-ocid={`odoo_apps.apps.item.${i + 1}`}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-smooth">
                    <Package className="w-6 h-6 text-primary" />
                  </div>
                  <Badge
                    variant={app.available ? "default" : "secondary"}
                    className={
                      app.available
                        ? "bg-accent/10 text-accent border-accent/20 hover:bg-accent/20"
                        : ""
                    }
                  >
                    {app.badge}
                  </Badge>
                </div>

                {/* Content */}
                <h3 className="font-display font-bold text-foreground text-xl mb-2">
                  {app.title}
                </h3>
                <p className="text-accent font-medium text-sm mb-3">
                  {app.description}
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-6">
                  {app.longDesc}
                </p>

                {/* Actions */}
                <div className="flex items-center gap-3 flex-wrap mt-auto">
                  {app.storeUrl ? (
                    <a
                      href={app.storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground font-semibold text-sm rounded-lg hover:bg-primary/90 transition-smooth"
                      data-ocid={`odoo_apps.apps.item.${i + 1}.store_link`}
                    >
                      <ExternalLink className="w-4 h-4" />
                      View on App Store
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2.5 bg-muted text-muted-foreground font-semibold text-sm rounded-lg cursor-not-allowed">
                      <ExternalLink className="w-4 h-4" />
                      Coming to App Store
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="inline-flex items-center gap-1 text-primary font-semibold text-sm hover:text-primary/80 transition-smooth"
                    data-ocid={`odoo_apps.apps.item.${i + 1}.learn_more.button`}
                  >
                    Ask us about this →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        className="py-16 px-4 bg-muted/30 border-y border-border"
        data-ocid="odoo_apps.how_it_works.section"
      >
        <div className="container max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              {
                step: "01",
                title: "Built for real workflows",
                body: "Every app here was designed after seeing real frustrations in client projects — not hypothetical use cases.",
              },
              {
                step: "02",
                title: "Available on Odoo App Store",
                body: "Our published apps go through Odoo's review process and are available for one-click installation.",
              },
              {
                step: "03",
                title: "Custom apps on request",
                body: "Have a workflow that doesn't fit existing tools? We build custom Odoo apps tailored to your exact process.",
              },
            ].map(({ step, title, body }) => (
              <div key={step} className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4 shadow-card">
                  <span className="font-display font-bold text-primary-foreground text-sm">
                    {step}
                  </span>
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

      {/* CTA */}
      <section
        className="py-16 px-4 bg-background"
        data-ocid="odoo_apps.cta.section"
      >
        <div className="container max-w-2xl mx-auto text-center">
          <h2 className="font-display font-bold text-foreground text-3xl mb-4 leading-tight">
            Have a custom Odoo app idea?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-lg mx-auto">
            If your team is doing something manually that Odoo should be doing
            automatically, we'd love to hear it. Let's talk.
          </p>
          <CTAButton
            label="Book a Meeting"
            size="lg"
            onClick={() => setModalOpen(true)}
            data-ocid="odoo_apps.cta.book_meeting.primary_button"
          />
        </div>
      </section>

      <LeadModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
