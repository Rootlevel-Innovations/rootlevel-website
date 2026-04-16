export type ServiceKey =
  | "odoo-erp"
  | "implementation"
  | "automation"
  | "custom-dev"
  | "integrations"
  | "training-support";

export type RequirementType =
  | "Odoo ERP"
  | "Automation"
  | "Custom Dev"
  | "Integrations"
  | "Support"
  | "Other";

export type CallbackPreference = "Call" | "Email" | "WhatsApp";

export interface LeadFormData {
  name: string;
  phoneOrEmail: string;
  company: string;
  requirement: RequirementType | "";
  message: string;
  callbackPreference: CallbackPreference;
}

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export interface ServiceCardData {
  icon: string;
  title: string;
  description: string;
  href: string;
}
