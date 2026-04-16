import { LeadModal } from "@/components/LeadModal";
import { CTAButton } from "@/components/ui/CTAButton";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type {
  CallbackPreference,
  LeadFormData,
  RequirementType,
} from "@/types";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useState } from "react";

const REQUIREMENTS: RequirementType[] = [
  "Odoo ERP",
  "Automation",
  "Custom Dev",
  "Integrations",
  "Support",
  "Other",
];

const CALLBACKS: CallbackPreference[] = ["Call", "Email", "WhatsApp"];

const emptyForm: LeadFormData = {
  name: "",
  phoneOrEmail: "",
  company: "",
  requirement: "",
  message: "",
  callbackPreference: "Call",
};

export function Contact() {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState<LeadFormData>(emptyForm);
  const [errors, setErrors] = useState<
    Partial<Record<keyof LeadFormData, string>>
  >({});
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const errs: Partial<Record<keyof LeadFormData, string>> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.phoneOrEmail.trim())
      errs.phoneOrEmail = "Phone or email is required";
    return errs;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  }

  function set<K extends keyof LeadFormData>(key: K, val: LeadFormData[K]) {
    setForm((f) => ({ ...f, [key]: val }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  const contactOptions = [
    {
      icon: Calendar,
      label: "Book a Meeting",
      sublabel: "30-minute free consultation",
      desc: "We walk through your situation together — no pressure, just honest advice.",
      action: () => setModalOpen(true),
      isButton: true,
      ocid: "contact.book_meeting.card",
    },
    {
      icon: Mail,
      label: "Email Us",
      sublabel: "info@rootlevel.in",
      desc: "Prefer writing? Send us your requirements and we'll come back within 4 hours.",
      href: "mailto:info@rootlevel.in",
      isButton: false,
      ocid: "contact.email.card",
    },
    {
      icon: MessageCircle,
      label: "WhatsApp Us",
      sublabel: "+91 72111 21177",
      desc: "Quick answers, no wait time. Most queries resolved in one conversation.",
      href: "https://wa.me/917211121177?text=Hi%2C%20I%27d%20like%20to%20discuss%20my%20Odoo%20project",
      isButton: false,
      ocid: "contact.whatsapp.card",
    },
  ];

  return (
    <div data-ocid="contact.page">
      {/* Hero */}
      <section
        className="gradient-primary py-20 px-4"
        data-ocid="contact.hero.section"
      >
        <div className="container max-w-4xl mx-auto text-center">
          <span className="inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1.5 rounded-full">
            Contact Us
          </span>
          <h1 className="font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-5">
            Let's Talk.
            <br />
            <span className="text-accent/90">No Pitch, No Pressure.</span>
          </h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
            Whether you're exploring Odoo for the first time or fixing a broken
            implementation — we're happy to spend 30 minutes giving honest
            advice. No obligation.
          </p>
        </div>
      </section>

      {/* Contact Options */}
      <section
        className="py-16 px-4 bg-background"
        data-ocid="contact.options.section"
      >
        <div className="container max-w-5xl mx-auto">
          <SectionHeader
            tag="Reach Out"
            title="Pick What Works for You"
            subtitle="We respond within 24 hours on business days — usually much faster."
            align="center"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {contactOptions.map(
              ({
                icon: Icon,
                label,
                sublabel,
                desc,
                action,
                href,
                isButton,
                ocid,
              }) => {
                const inner = (
                  <>
                    <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-accent/20 transition-smooth">
                      <Icon className="w-7 h-7 text-accent" />
                    </div>
                    <div className="font-display font-bold text-foreground text-xl mb-1">
                      {label}
                    </div>
                    <div className="text-accent font-semibold text-sm mb-3">
                      {sublabel}
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {desc}
                    </p>
                  </>
                );
                if (isButton) {
                  return (
                    <button
                      key={label}
                      type="button"
                      onClick={action}
                      className="group bg-card border border-border rounded-xl p-7 shadow-card hover:shadow-elevated transition-smooth hover:-translate-y-1 text-center w-full"
                      data-ocid={ocid}
                    >
                      {inner}
                    </button>
                  );
                }
                return (
                  <a
                    key={label}
                    href={href}
                    target={href?.startsWith("http") ? "_blank" : undefined}
                    rel={
                      href?.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="group bg-card border border-border rounded-xl p-7 shadow-card hover:shadow-elevated transition-smooth hover:-translate-y-1 text-center block"
                    data-ocid={ocid}
                  >
                    {inner}
                  </a>
                );
              },
            )}
          </div>

          <div className="flex items-center justify-center gap-3 text-sm text-muted-foreground">
            <Clock className="w-4 h-4 text-accent" />
            <span>We respond within 24 hours on business days</span>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section
        className="py-20 px-4 bg-muted/30 border-y border-border"
        data-ocid="contact.form.section"
      >
        <div className="container max-w-2xl mx-auto">
          <SectionHeader
            tag="Send a Message"
            title="Tell Us What You Need"
            subtitle="We'll review your message and get back to you on your preferred contact method."
            align="center"
          />

          {submitted ? (
            <div
              className="bg-card border border-border rounded-2xl p-12 text-center shadow-elevated"
              data-ocid="contact.form.success_state"
            >
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5">
                <CheckCircle2 className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-display font-bold text-foreground text-2xl mb-3">
                Message received!
              </h3>
              <p className="text-muted-foreground mb-6 max-w-xs mx-auto">
                Thanks for reaching out. We'll get back to you shortly via your
                preferred channel.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm(emptyForm);
                }}
                className="text-primary font-semibold text-sm hover:underline"
                data-ocid="contact.form.send_another.button"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-card border border-border rounded-2xl p-8 shadow-elevated space-y-5"
              data-ocid="contact.form.form"
            >
              {/* Name */}
              <div className="space-y-1.5">
                <Label htmlFor="contact-name" className="text-sm font-medium">
                  Your Name <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="contact-name"
                  placeholder="Rahul Patel"
                  value={form.name}
                  onChange={(e) => set("name", e.target.value)}
                  data-ocid="contact.form.name.input"
                />
                {errors.name && (
                  <p
                    className="text-destructive text-xs"
                    data-ocid="contact.form.name.field_error"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Phone / Email */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="contact-contact"
                  className="text-sm font-medium"
                >
                  Phone or Email <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="contact-contact"
                  placeholder="+91 98765 43210 or you@company.com"
                  value={form.phoneOrEmail}
                  onChange={(e) => set("phoneOrEmail", e.target.value)}
                  data-ocid="contact.form.phone_email.input"
                />
                {errors.phoneOrEmail && (
                  <p
                    className="text-destructive text-xs"
                    data-ocid="contact.form.phone_email.field_error"
                  >
                    {errors.phoneOrEmail}
                  </p>
                )}
              </div>

              {/* Company + Requirement */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label
                    htmlFor="contact-company"
                    className="text-sm font-medium"
                  >
                    Company
                  </Label>
                  <Input
                    id="contact-company"
                    placeholder="Acme Pvt Ltd"
                    value={form.company}
                    onChange={(e) => set("company", e.target.value)}
                    data-ocid="contact.form.company.input"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label
                    htmlFor="contact-requirement"
                    className="text-sm font-medium"
                  >
                    I Need Help With
                  </Label>
                  <select
                    id="contact-requirement"
                    value={form.requirement}
                    onChange={(e) =>
                      set("requirement", e.target.value as RequirementType)
                    }
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                    data-ocid="contact.form.requirement.select"
                  >
                    <option value="">Select…</option>
                    {REQUIREMENTS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <Label
                  htmlFor="contact-message"
                  className="text-sm font-medium"
                >
                  What's going on?
                </Label>
                <Textarea
                  id="contact-message"
                  placeholder="Tell us about your business, what you're trying to solve, and any relevant context…"
                  rows={4}
                  value={form.message}
                  onChange={(e) => set("message", e.target.value)}
                  data-ocid="contact.form.message.textarea"
                />
              </div>

              {/* Callback preference */}
              <div className="space-y-2">
                <Label className="text-sm font-medium">
                  Preferred Callback
                </Label>
                <div className="flex gap-2">
                  {CALLBACKS.map((cb) => (
                    <button
                      key={cb}
                      type="button"
                      onClick={() => set("callbackPreference", cb)}
                      className={`flex-1 py-2.5 text-xs font-semibold rounded-lg border transition-smooth ${
                        form.callbackPreference === cb
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background text-foreground border-border hover:border-primary/50"
                      }`}
                      data-ocid={`contact.form.callback.${cb.toLowerCase()}`}
                    >
                      {cb}
                    </button>
                  ))}
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold py-6"
                data-ocid="contact.form.submit_button"
              >
                Send My Message
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                No spam. We'll only reach out about your enquiry.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* Office Info */}
      <section
        className="py-12 px-4 bg-background"
        data-ocid="contact.office_info.section"
      >
        <div className="container max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 text-sm flex-wrap">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="w-4 h-4 text-accent shrink-0" />
              <a
                href="tel:+917211121177"
                className="hover:text-foreground transition-smooth font-medium"
              >
                +91 72111 21177
              </a>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail className="w-4 h-4 text-accent shrink-0" />
              <a
                href="mailto:info@rootlevel.in"
                className="hover:text-foreground transition-smooth font-medium"
              >
                info@rootlevel.in
              </a>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4 text-accent shrink-0" />
              <span>Rajkot, Gujarat, India</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="w-4 h-4 text-accent shrink-0" />
              <span>Mon–Sat, 10am–7pm IST</span>
            </div>
          </div>
        </div>
      </section>

      <LeadModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
