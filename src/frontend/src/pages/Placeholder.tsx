import { SectionHeader } from "@/components/ui/SectionHeader";
import { Link } from "@tanstack/react-router";
import { Construction } from "lucide-react";

export function Placeholder() {
  return (
    <div
      className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center"
      data-ocid="placeholder.page"
    >
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-6">
        <Construction className="w-8 h-8 text-muted-foreground" />
      </div>
      <SectionHeader
        title="Coming Soon"
        subtitle="We're working on this page. In the meantime, reach out to us directly — we'd love to chat."
        align="center"
        className="mb-6"
      />
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-primary/90 transition-smooth"
        data-ocid="placeholder.home.link"
      >
        Back to Home
      </Link>
    </div>
  );
}
