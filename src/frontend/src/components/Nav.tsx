import { CTAButton } from "@/components/ui/CTAButton";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const SERVICES = [
  { label: "Odoo ERP", href: "/services/odoo-erp" },
  { label: "Implementation", href: "/services/implementation" },
  { label: "Automation", href: "/services/automation" },
  { label: "Custom Development", href: "/services/custom-dev" },
  { label: "Integrations", href: "/services/integrations" },
  { label: "Training & Support", href: "/services/training-support" },
];

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Why Us", href: "/#why-rootlevel" },
  { label: "Industries", href: "/industries/crm-sales" },
  { label: "Apps", href: "/odoo-apps" },
  { label: "Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

interface NavProps {
  onBookMeeting: () => void;
}

export function Nav({ onBookMeeting }: NavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-card">
      <div className="container max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex flex-col leading-tight group"
            data-ocid="nav.logo.link"
          >
            <span className="font-display font-bold text-xl text-primary tracking-tight group-hover:text-primary/80 transition-colors duration-200">
              Rootlevel
            </span>
            <span className="text-[10px] text-muted-foreground font-body tracking-wide uppercase">
              Odoo ERP &amp; Automation
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) =>
              link.hasDropdown ? (
                <div key={link.label} className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    className="flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium text-foreground hover:text-primary hover:bg-muted transition-smooth"
                    onClick={() => setServicesOpen((v) => !v)}
                    aria-expanded={servicesOpen}
                    data-ocid="nav.services.toggle"
                  >
                    {link.label}
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 transition-transform duration-200",
                        servicesOpen && "rotate-180",
                      )}
                    />
                  </button>
                  {servicesOpen && (
                    <div className="absolute top-full left-0 mt-1 w-52 bg-card border border-border rounded-xl shadow-elevated py-2 animate-fade-in">
                      {SERVICES.map((s) => (
                        <Link
                          key={s.href}
                          to={s.href as "/"}
                          className="block px-4 py-2.5 text-sm text-foreground hover:text-primary hover:bg-muted transition-smooth"
                          onClick={() => setServicesOpen(false)}
                          data-ocid={`nav.services.${s.label.toLowerCase().replace(/\s+/g, "_")}.link`}
                        >
                          {s.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  to={link.href as "/"}
                  className="px-3 py-2 rounded-md text-sm font-medium text-foreground hover:text-primary hover:bg-muted transition-smooth"
                  data-ocid={`nav.${link.label.toLowerCase().replace(/\s+/g, "_")}.link`}
                >
                  {link.label}
                </Link>
              ),
            )}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/917211121177?text=Hi%2C%20I%27m%20interested%20in%20Odoo%20ERP%20services"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold text-foreground hover:text-primary hover:bg-muted transition-smooth"
              aria-label="Chat on WhatsApp"
              data-ocid="nav.whatsapp.link"
            >
              <MessageCircle className="w-4 h-4 text-accent" />
              <span>WhatsApp</span>
            </a>
            <CTAButton
              label="Book Meeting"
              size="sm"
              onClick={onBookMeeting}
              data-ocid="nav.book_meeting.primary_button"
            />
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-md text-foreground hover:bg-muted transition-smooth"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            data-ocid="nav.mobile_menu.toggle"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-card border-t border-border shadow-elevated animate-slide-up">
          <div className="container px-4 py-4 space-y-1">
            {NAV_LINKS.map((link) =>
              link.hasDropdown ? (
                <div key={link.label}>
                  <div className="px-3 py-2 text-sm font-semibold text-primary uppercase tracking-wide">
                    Services
                  </div>
                  {SERVICES.map((s) => (
                    <Link
                      key={s.href}
                      to={s.href as "/"}
                      className="block pl-6 pr-3 py-2 text-sm text-foreground hover:text-primary hover:bg-muted rounded-md transition-smooth"
                      onClick={() => setMobileOpen(false)}
                      data-ocid={`nav.mobile.${s.label.toLowerCase().replace(/\s+/g, "_")}.link`}
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              ) : (
                <Link
                  key={link.href}
                  to={link.href as "/"}
                  className="block px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-smooth"
                  onClick={() => setMobileOpen(false)}
                  data-ocid={`nav.mobile.${link.label.toLowerCase().replace(/\s+/g, "_")}.link`}
                >
                  {link.label}
                </Link>
              ),
            )}

            {/* Mobile CTAs */}
            <div className="pt-3 border-t border-border space-y-2">
              <a
                href="tel:+917211121177"
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-smooth"
                data-ocid="nav.mobile.phone.link"
              >
                <Phone className="w-4 h-4 text-accent" />
                +91 72111 21177
              </a>
              <a
                href="https://wa.me/917211121177"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-smooth"
                data-ocid="nav.mobile.whatsapp.link"
              >
                <MessageCircle className="w-4 h-4 text-accent" />
                WhatsApp Us
              </a>
              <CTAButton
                label="Book Free Meeting"
                size="sm"
                className="w-full justify-center"
                onClick={() => {
                  setMobileOpen(false);
                  onBookMeeting();
                }}
                data-ocid="nav.mobile.book_meeting.primary_button"
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
