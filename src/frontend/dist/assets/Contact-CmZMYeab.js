import { r as reactExports, j as jsxRuntimeExports, n as Mail, M as MessageCircle, l as CircleCheck, q as Label, I as Input, T as Textarea, B as Button, m as Phone, s as MapPin, o as LeadModal } from "./index-Ch0CEJA2.js";
import { S as SectionHeader } from "./SectionHeader-QwpEM75l.js";
import { C as Calendar } from "./calendar-UhBcFkiw.js";
import { C as Clock } from "./clock-Z6GPmo6y.js";
const REQUIREMENTS = [
  "Odoo ERP",
  "Automation",
  "Custom Dev",
  "Integrations",
  "Support",
  "Other"
];
const CALLBACKS = ["Call", "Email", "WhatsApp"];
const emptyForm = {
  name: "",
  phoneOrEmail: "",
  company: "",
  requirement: "",
  message: "",
  callbackPreference: "Call"
};
function Contact() {
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [form, setForm] = reactExports.useState(emptyForm);
  const [errors, setErrors] = reactExports.useState({});
  const [submitted, setSubmitted] = reactExports.useState(false);
  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.phoneOrEmail.trim())
      errs.phoneOrEmail = "Phone or email is required";
    return errs;
  }
  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  }
  function set(key, val) {
    setForm((f) => ({ ...f, [key]: val }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: void 0 }));
  }
  const contactOptions = [
    {
      icon: Calendar,
      label: "Book a Meeting",
      sublabel: "30-minute free consultation",
      desc: "We walk through your situation together — no pressure, just honest advice.",
      action: () => setModalOpen(true),
      isButton: true,
      ocid: "contact.book_meeting.card"
    },
    {
      icon: Mail,
      label: "Email Us",
      sublabel: "info@rootlevel.in",
      desc: "Prefer writing? Send us your requirements and we'll come back within 4 hours.",
      href: "mailto:info@rootlevel.in",
      isButton: false,
      ocid: "contact.email.card"
    },
    {
      icon: MessageCircle,
      label: "WhatsApp Us",
      sublabel: "+91 72111 21177",
      desc: "Quick answers, no wait time. Most queries resolved in one conversation.",
      href: "https://wa.me/917211121177?text=Hi%2C%20I%27d%20like%20to%20discuss%20my%20Odoo%20project",
      isButton: false,
      ocid: "contact.whatsapp.card"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "contact.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "gradient-primary py-20 px-4",
        "data-ocid": "contact.hero.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-4xl mx-auto text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1.5 rounded-full", children: "Contact Us" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-5", children: [
            "Let's Talk.",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent/90", children: "No Pitch, No Pressure." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-lg md:text-xl max-w-xl mx-auto leading-relaxed", children: "Whether you're exploring Odoo for the first time or fixing a broken implementation — we're happy to spend 30 minutes giving honest advice. No obligation." })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 px-4 bg-background",
        "data-ocid": "contact.options.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-5xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              tag: "Reach Out",
              title: "Pick What Works for You",
              subtitle: "We respond within 24 hours on business days — usually much faster.",
              align: "center"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6 mb-6", children: contactOptions.map(
            ({
              icon: Icon,
              label,
              sublabel,
              desc,
              action,
              href,
              isButton,
              ocid
            }) => {
              const inner = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-accent/20 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-7 h-7 text-accent" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-bold text-foreground text-xl mb-1", children: label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-accent font-semibold text-sm mb-3", children: sublabel }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: desc })
              ] });
              if (isButton) {
                return /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: action,
                    className: "group bg-card border border-border rounded-xl p-7 shadow-card hover:shadow-elevated transition-smooth hover:-translate-y-1 text-center w-full",
                    "data-ocid": ocid,
                    children: inner
                  },
                  label
                );
              }
              return /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href,
                  target: (href == null ? void 0 : href.startsWith("http")) ? "_blank" : void 0,
                  rel: (href == null ? void 0 : href.startsWith("http")) ? "noopener noreferrer" : void 0,
                  className: "group bg-card border border-border rounded-xl p-7 shadow-card hover:shadow-elevated transition-smooth hover:-translate-y-1 text-center block",
                  "data-ocid": ocid,
                  children: inner
                },
                label
              );
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-3 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-accent" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "We respond within 24 hours on business days" })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-20 px-4 bg-muted/30 border-y border-border",
        "data-ocid": "contact.form.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-2xl mx-auto", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              tag: "Send a Message",
              title: "Tell Us What You Need",
              subtitle: "We'll review your message and get back to you on your preferred contact method.",
              align: "center"
            }
          ),
          submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "bg-card border border-border rounded-2xl p-12 text-center shadow-elevated",
              "data-ocid": "contact.form.success_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-8 h-8 text-accent" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-2xl mb-3", children: "Message received!" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6 max-w-xs mx-auto", children: "Thanks for reaching out. We'll get back to you shortly via your preferred channel." }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => {
                      setSubmitted(false);
                      setForm(emptyForm);
                    },
                    className: "text-primary font-semibold text-sm hover:underline",
                    "data-ocid": "contact.form.send_another.button",
                    children: "Send another message"
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "form",
            {
              onSubmit: handleSubmit,
              noValidate: true,
              className: "bg-card border border-border rounded-2xl p-8 shadow-elevated space-y-5",
              "data-ocid": "contact.form.form",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "contact-name", className: "text-sm font-medium", children: [
                    "Your Name ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "contact-name",
                      placeholder: "Rahul Patel",
                      value: form.name,
                      onChange: (e) => set("name", e.target.value),
                      "data-ocid": "contact.form.name.input"
                    }
                  ),
                  errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-destructive text-xs",
                      "data-ocid": "contact.form.name.field_error",
                      children: errors.name
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Label,
                    {
                      htmlFor: "contact-contact",
                      className: "text-sm font-medium",
                      children: [
                        "Phone or Email ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "contact-contact",
                      placeholder: "+91 98765 43210 or you@company.com",
                      value: form.phoneOrEmail,
                      onChange: (e) => set("phoneOrEmail", e.target.value),
                      "data-ocid": "contact.form.phone_email.input"
                    }
                  ),
                  errors.phoneOrEmail && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-destructive text-xs",
                      "data-ocid": "contact.form.phone_email.field_error",
                      children: errors.phoneOrEmail
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "contact-company",
                        className: "text-sm font-medium",
                        children: "Company"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "contact-company",
                        placeholder: "Acme Pvt Ltd",
                        value: form.company,
                        onChange: (e) => set("company", e.target.value),
                        "data-ocid": "contact.form.company.input"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Label,
                      {
                        htmlFor: "contact-requirement",
                        className: "text-sm font-medium",
                        children: "I Need Help With"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "select",
                      {
                        id: "contact-requirement",
                        value: form.requirement,
                        onChange: (e) => set("requirement", e.target.value),
                        className: "w-full h-10 px-3 rounded-md border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring",
                        "data-ocid": "contact.form.requirement.select",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select…" }),
                          REQUIREMENTS.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: r, children: r }, r))
                        ]
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Label,
                    {
                      htmlFor: "contact-message",
                      className: "text-sm font-medium",
                      children: "What's going on?"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Textarea,
                    {
                      id: "contact-message",
                      placeholder: "Tell us about your business, what you're trying to solve, and any relevant context…",
                      rows: 4,
                      value: form.message,
                      onChange: (e) => set("message", e.target.value),
                      "data-ocid": "contact.form.message.textarea"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: "Preferred Callback" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", children: CALLBACKS.map((cb) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => set("callbackPreference", cb),
                      className: `flex-1 py-2.5 text-xs font-semibold rounded-lg border transition-smooth ${form.callbackPreference === cb ? "bg-primary text-primary-foreground border-primary" : "bg-background text-foreground border-border hover:border-primary/50"}`,
                      "data-ocid": `contact.form.callback.${cb.toLowerCase()}`,
                      children: cb
                    },
                    cb
                  )) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "submit",
                    className: "w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold py-6",
                    "data-ocid": "contact.form.submit_button",
                    children: "Send My Message"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "No spam. We'll only reach out about your enquiry." })
              ]
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-12 px-4 bg-background",
        "data-ocid": "contact.office_info.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-5xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 text-sm flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 text-accent shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "tel:+917211121177",
                className: "hover:text-foreground transition-smooth font-medium",
                children: "+91 72111 21177"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-4 h-4 text-accent shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "mailto:info@rootlevel.in",
                className: "hover:text-foreground transition-smooth font-medium",
                children: "info@rootlevel.in"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-accent shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Rajkot, Gujarat, India" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-accent shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Mon–Sat, 10am–7pm IST" })
          ] })
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LeadModal, { open: modalOpen, onClose: () => setModalOpen(false) })
  ] });
}
export {
  Contact
};
