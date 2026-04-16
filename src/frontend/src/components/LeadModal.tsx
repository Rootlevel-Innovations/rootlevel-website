import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type {
  CallbackPreference,
  LeadFormData,
  RequirementType,
} from "@/types";
import { CheckCircle2, X } from "lucide-react";
import { useState } from "react";

interface LeadModalProps {
  open: boolean;
  onClose: () => void;
}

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

export function LeadModal({ open, onClose }: LeadModalProps) {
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

  function handleClose() {
    setForm(emptyForm);
    setErrors({});
    setSubmitted(false);
    onClose();
  }

  function set<K extends keyof LeadFormData>(key: K, val: LeadFormData[K]) {
    setForm((f) => ({ ...f, [key]: val }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && handleClose()}>
      <DialogContent
        className="max-w-lg w-full p-0 gap-0 overflow-hidden"
        data-ocid="lead_modal.dialog"
      >
        {/* Header */}
        <div className="gradient-primary px-6 pt-6 pb-5">
          <DialogHeader>
            <DialogTitle className="text-primary-foreground font-display text-xl">
              Book a Free Consultation
            </DialogTitle>
            <DialogDescription className="text-primary-foreground/80 text-sm mt-1">
              Tell us about your business — we'll get back within a few hours.
            </DialogDescription>
          </DialogHeader>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center justify-center py-16 px-8 text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-accent" />
            </div>
            <h3 className="font-display font-bold text-xl text-foreground">
              You're all set!
            </h3>
            <p className="text-muted-foreground text-sm max-w-xs">
              Thanks for reaching out. Our team will contact you shortly on your
              preferred channel.
            </p>
            <Button
              onClick={handleClose}
              className="mt-2 bg-accent text-accent-foreground hover:bg-accent/90"
              data-ocid="lead_modal.close_button"
            >
              Close
            </Button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="px-6 py-5 space-y-4"
          >
            {/* Name */}
            <div className="space-y-1">
              <Label htmlFor="lead-name" className="text-sm font-medium">
                Your Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="lead-name"
                placeholder="Rahul Patel"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                data-ocid="lead_modal.name.input"
              />
              {errors.name && (
                <p
                  className="text-destructive text-xs"
                  data-ocid="lead_modal.name.field_error"
                >
                  {errors.name}
                </p>
              )}
            </div>

            {/* Phone/Email */}
            <div className="space-y-1">
              <Label htmlFor="lead-contact" className="text-sm font-medium">
                Phone or Email <span className="text-destructive">*</span>
              </Label>
              <Input
                id="lead-contact"
                placeholder="+91 98765 43210 or you@company.com"
                value={form.phoneOrEmail}
                onChange={(e) => set("phoneOrEmail", e.target.value)}
                data-ocid="lead_modal.phone_email.input"
              />
              {errors.phoneOrEmail && (
                <p
                  className="text-destructive text-xs"
                  data-ocid="lead_modal.phone_email.field_error"
                >
                  {errors.phoneOrEmail}
                </p>
              )}
            </div>

            {/* Company + Requirement row */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="lead-company" className="text-sm font-medium">
                  Company
                </Label>
                <Input
                  id="lead-company"
                  placeholder="Acme Pvt Ltd"
                  value={form.company}
                  onChange={(e) => set("company", e.target.value)}
                  data-ocid="lead_modal.company.input"
                />
              </div>
              <div className="space-y-1">
                <Label
                  htmlFor="lead-requirement"
                  className="text-sm font-medium"
                >
                  I Need Help With
                </Label>
                <select
                  id="lead-requirement"
                  value={form.requirement}
                  onChange={(e) =>
                    set("requirement", e.target.value as RequirementType)
                  }
                  className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                  data-ocid="lead_modal.requirement.select"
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
            <div className="space-y-1">
              <Label htmlFor="lead-message" className="text-sm font-medium">
                Brief about your requirement
              </Label>
              <Textarea
                id="lead-message"
                placeholder="We're a manufacturing company looking to automate our inventory…"
                rows={3}
                value={form.message}
                onChange={(e) => set("message", e.target.value)}
                data-ocid="lead_modal.message.textarea"
              />
            </div>

            {/* Callback preference */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Preferred Callback</Label>
              <div className="flex gap-2">
                {CALLBACKS.map((cb) => (
                  <button
                    key={cb}
                    type="button"
                    onClick={() => set("callbackPreference", cb)}
                    className={`flex-1 py-2 text-xs font-semibold rounded-lg border transition-smooth ${
                      form.callbackPreference === cb
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-background text-foreground border-border hover:border-primary/50"
                    }`}
                    data-ocid={`lead_modal.callback.${cb.toLowerCase()}`}
                  >
                    {cb}
                  </button>
                ))}
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold py-3"
              data-ocid="lead_modal.submit_button"
            >
              Send My Request
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              No spam. We'll only reach out about your enquiry.
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
