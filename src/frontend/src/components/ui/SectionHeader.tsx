import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
  tag?: string;
}

export function SectionHeader({
  title,
  subtitle,
  align = "center",
  className,
  tag,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12",
        align === "center" ? "text-center" : "text-left",
        className,
      )}
    >
      {tag && (
        <span className="inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-3 bg-accent/10 px-3 py-1 rounded-full">
          {tag}
        </span>
      )}
      <h2 className="font-display font-bold text-foreground text-3xl md:text-4xl leading-tight mb-4">
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-muted-foreground text-lg leading-relaxed",
            align === "center" ? "max-w-2xl mx-auto" : "max-w-2xl",
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
