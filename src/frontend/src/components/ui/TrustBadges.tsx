import { cn } from "@/lib/utils";
import { Award, CheckCircle2, Clock, Users } from "lucide-react";

const badges = [
  { icon: CheckCircle2, label: "Odoo Certified", sub: "Official Partner" },
  { icon: Clock, label: "6+ Years", sub: "In Business" },
  { icon: Award, label: "200+ Solutions", sub: "Delivered" },
  { icon: Users, label: "50+ Clients", sub: "Across India" },
];

interface TrustBadgesProps {
  className?: string;
  variant?: "light" | "dark";
}

export function TrustBadges({
  className,
  variant = "light",
}: TrustBadgesProps) {
  return (
    <div className={cn("flex flex-wrap gap-4 md:gap-6", className)}>
      {badges.map(({ icon: Icon, label, sub }) => (
        <div
          key={label}
          className={cn(
            "flex items-center gap-3 px-4 py-3 rounded-xl",
            variant === "light"
              ? "bg-primary/5 border border-primary/10"
              : "bg-primary-foreground/10 border border-primary-foreground/20",
          )}
        >
          <Icon
            className={cn(
              "w-5 h-5 shrink-0",
              variant === "light" ? "text-accent" : "text-accent",
            )}
          />
          <div>
            <div
              className={cn(
                "font-display font-bold text-sm leading-tight",
                variant === "light"
                  ? "text-foreground"
                  : "text-primary-foreground",
              )}
            >
              {label}
            </div>
            <div
              className={cn(
                "text-xs leading-tight",
                variant === "light"
                  ? "text-muted-foreground"
                  : "text-primary-foreground/70",
              )}
            >
              {sub}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
