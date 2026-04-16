import { cn } from "@/lib/utils";
import type { ServiceCardData } from "@/types";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  card: ServiceCardData;
  className?: string;
  "data-ocid"?: string;
}

export function ServiceCard({
  card,
  className,
  "data-ocid": dataOcid,
}: ServiceCardProps) {
  return (
    <div
      className={cn(
        "group bg-card border border-border rounded-xl p-6 shadow-card hover:shadow-elevated transition-smooth hover:-translate-y-1 cursor-pointer",
        className,
      )}
      data-ocid={dataOcid}
    >
      <div className="text-3xl mb-4">{card.icon}</div>
      <h3 className="font-display font-semibold text-foreground text-lg mb-2 group-hover:text-primary transition-colors duration-200">
        {card.title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
        {card.description}
      </p>
      <Link
        to={card.href as "/"}
        className="inline-flex items-center gap-1 text-accent font-semibold text-sm hover:gap-2 transition-smooth"
      >
        Learn More <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
