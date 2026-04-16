import { Link } from "@tanstack/react-router";
import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const SERVICES_LINKS = [
  { label: "Odoo ERP", href: "/services/odoo-erp" },
  { label: "Implementation", href: "/services/implementation" },
  { label: "Automation", href: "/services/automation" },
  { label: "Custom Development", href: "/services/custom-dev" },
  { label: "Integrations", href: "/services/integrations" },
  { label: "Training & Support", href: "/services/training-support" },
];

const COMPANY_LINKS = [
  { label: "Why Us", href: "/#why-us" },
  { label: "Industries", href: "/industries/crm-sales" },
  { label: "Odoo Apps", href: "/odoo-apps" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "rootlevel.in";

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container max-w-7xl mx-auto px-4 md:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-3">
              <div className="font-display font-bold text-2xl tracking-tight">
                Rootlevel
              </div>
              <div className="text-xs text-primary-foreground/60 uppercase tracking-widest mt-0.5">
                Odoo ERP &amp; Automation
              </div>
            </div>
            <p className="text-sm text-primary-foreground/75 leading-relaxed max-w-[220px]">
              We help businesses grow by building systems that actually work —
              from Odoo ERP to end-to-end automation.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-primary-foreground/10 hover:bg-accent flex items-center justify-center transition-smooth"
                aria-label="Facebook"
                data-ocid="footer.facebook.link"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-primary-foreground/10 hover:bg-accent flex items-center justify-center transition-smooth"
                aria-label="Instagram"
                data-ocid="footer.instagram.link"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-primary-foreground/10 hover:bg-accent flex items-center justify-center transition-smooth"
                aria-label="LinkedIn"
                data-ocid="footer.linkedin.link"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-widest mb-4 text-primary-foreground/60">
              Services
            </h4>
            <ul className="space-y-2.5">
              {SERVICES_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href as "/"}
                    className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200"
                    data-ocid={`footer.services.${l.label
                      .toLowerCase()
                      .replace(/\s+/g, "_")
                      .replace(/[^a-z0-9_]/g, "")}.link`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-widest mb-4 text-primary-foreground/60">
              Company
            </h4>
            <ul className="space-y-2.5">
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    to={l.href as "/"}
                    className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200"
                    data-ocid={`footer.company.${l.label
                      .toLowerCase()
                      .replace(/\s+/g, "_")
                      .replace(/[^a-z0-9_]/g, "")}.link`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-widest mb-4 text-primary-foreground/60">
              Get In Touch
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+917211121177"
                  className="flex items-start gap-2.5 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200"
                  data-ocid="footer.phone.link"
                >
                  <Phone className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
                  +91 72111 21177
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@rootlevel.in"
                  className="flex items-start gap-2.5 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200"
                  data-ocid="footer.email.link"
                >
                  <Mail className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
                  info@rootlevel.in
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2.5 text-sm text-primary-foreground/80">
                  <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
                  <span>Rajkot, Gujarat, India</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-primary-foreground/15 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-primary-foreground/50">
            © {year} Rootlevel. All rights reserved.
          </p>
          <p className="text-xs text-primary-foreground/50">
            Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary-foreground transition-colors duration-200 underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
