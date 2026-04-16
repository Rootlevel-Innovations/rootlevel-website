import { cn } from "@/lib/utils";
import { CalendarDays } from "lucide-react";

interface CTAButtonProps {
  label?: string;
  onClick?: () => void;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  "data-ocid"?: string;
}

export function CTAButton({
  label = "Book Free Meeting",
  onClick,
  variant = "primary",
  size = "md",
  className,
  "data-ocid": dataOcid,
}: CTAButtonProps) {
  const base =
    "inline-flex items-center gap-2 font-semibold rounded-lg transition-smooth cursor-pointer border-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  const variants = {
    primary:
      "bg-accent text-accent-foreground hover:bg-accent/90 shadow-card hover:shadow-elevated",
    outline:
      "border-2 border-accent text-accent bg-transparent hover:bg-accent hover:text-accent-foreground",
    ghost: "text-accent hover:bg-accent/10",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(base, variants[variant], sizes[size], className)}
      data-ocid={dataOcid}
    >
      <CalendarDays className="w-4 h-4 shrink-0" />
      {label}
    </button>
  );
}
