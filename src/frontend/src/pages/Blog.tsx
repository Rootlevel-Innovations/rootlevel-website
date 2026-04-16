import { LeadModal } from "@/components/LeadModal";
import { CTAButton } from "@/components/ui/CTAButton";
import { Badge } from "@/components/ui/badge";
import { Clock, MessageCircle } from "lucide-react";
import { useState } from "react";

interface BlogPost {
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  tag: string;
}

const POSTS: BlogPost[] = [
  {
    title: "How We Fixed an Odoo Implementation That Went Wrong",
    category: "Odoo Implementation",
    tag: "How To",
    readTime: "5 min read",
    excerpt:
      "A manufacturing company came to us 8 months into a failed Odoo rollout. Here's exactly what was broken, what we did, and what you can learn from it.",
  },
  {
    title: "Make vs Zapier vs n8n: Which Automation Tool is Right for You?",
    category: "Automation",
    tag: "Knowledge Base",
    readTime: "4 min read",
    excerpt:
      "Three great tools, very different strengths. We've used all three in real projects. Here's our honest breakdown to help you pick the right one for your workflow.",
  },
  {
    title: "The Real Cost of Odoo Implementation (And What Nobody Tells You)",
    category: "Pricing & Value",
    tag: "Why Pay More?",
    readTime: "6 min read",
    excerpt:
      "Most agencies quote the setup cost. But there's the migration cost, training cost, and the cost of getting it wrong. Let's break down the full picture — honestly.",
  },
  {
    title: "Advance Drag & Drop Files Module for Odoo 16",
    category: "Odoo Apps",
    tag: "Odoo Apps",
    readTime: "3 min read",
    excerpt:
      "How we built our Advance Drag & Drop Files app, what problem it solves, and how you can use it with ClamAV virus scanning on your Odoo instance.",
  },
  {
    title: "Agrochemical Sales Automation with Odoo CRM",
    category: "Industry Use Cases",
    tag: "How To",
    readTime: "5 min read",
    excerpt:
      "Agrochemical companies deal with seasonal demand, complex pricing, and hundreds of distributors. Here's how Odoo CRM handles all of that — step by step.",
  },
  {
    title: "Odoo vs ERPNext: An Honest Comparison for Small Businesses",
    category: "ERP Selection",
    tag: "Knowledge Base",
    readTime: "7 min read",
    excerpt:
      "We've implemented both. They're not the same product, and the 'cheaper' one isn't always the right answer. Read our no-fluff comparison before you commit.",
  },
];

const CATEGORIES = [
  "All",
  "How To",
  "Odoo Apps",
  "Knowledge Base",
  "Why Pay More?",
];

const TAG_COLORS: Record<string, string> = {
  "How To": "bg-accent/10 text-accent border-accent/20",
  "Odoo Apps": "bg-primary/10 text-primary border-primary/20",
  "Knowledge Base": "bg-secondary/20 text-secondary-foreground border-border",
  "Why Pay More?": "bg-destructive/10 text-destructive border-destructive/20",
};

export function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);

  const filtered =
    activeCategory === "All"
      ? POSTS
      : POSTS.filter((p) => p.tag === activeCategory);

  return (
    <div data-ocid="blog.page">
      {/* Hero */}
      <section
        className="gradient-primary py-20 px-4"
        data-ocid="blog.hero.section"
      >
        <div className="container max-w-4xl mx-auto text-center">
          <span className="inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1.5 rounded-full">
            Blog & Knowledge Base
          </span>
          <h1 className="font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-5">
            Insights from the Field
            <br />
            <span className="text-accent/90">Not the Textbook</span>
          </h1>
          <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto leading-relaxed">
            We write about what we've actually done in client projects — not
            marketing copy about features. Practical, honest, and occasionally
            opinionated.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section
        className="py-8 px-4 bg-card border-b border-border sticky top-0 z-10"
        data-ocid="blog.filters.section"
      >
        <div className="container max-w-5xl mx-auto">
          <div className="flex items-center gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-smooth border ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
                }`}
                data-ocid={`blog.filter.${cat.toLowerCase().replace(/[^a-z0-9]+/g, "_")}.tab`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section
        className="py-16 px-4 bg-background"
        data-ocid="blog.posts.section"
      >
        <div className="container max-w-5xl mx-auto">
          {filtered.length === 0 ? (
            <div
              className="text-center py-20 text-muted-foreground"
              data-ocid="blog.posts.empty_state"
            >
              <p className="text-lg font-medium mb-2">
                No posts in this category yet.
              </p>
              <p className="text-sm">Check back soon — we're writing!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post, i) => (
                <button
                  key={post.title}
                  type="button"
                  className="group bg-card border border-border rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-smooth hover:-translate-y-0.5 flex flex-col text-left w-full"
                  data-ocid={`blog.posts.item.${i + 1}`}
                  onClick={() =>
                    window.scrollTo({ top: 0, behavior: "smooth" })
                  }
                  aria-label={`Read: ${post.title} — coming soon`}
                >
                  {/* Color accent strip */}
                  <div className="h-1.5 gradient-primary w-full" />
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between mb-4">
                      <Badge
                        variant="outline"
                        className={`text-xs ${TAG_COLORS[post.tag] ?? ""}`}
                      >
                        {post.tag}
                      </Badge>
                      <span className="flex items-center gap-1 text-muted-foreground text-xs">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime}
                      </span>
                    </div>
                    <h2 className="font-display font-bold text-foreground text-lg leading-snug mb-3 group-hover:text-primary transition-smooth">
                      {post.title}
                    </h2>
                    <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-4">
                      {post.excerpt}
                    </p>
                    <span className="text-xs font-medium text-accent uppercase tracking-wider">
                      {post.category}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section
        className="py-16 px-4 bg-muted/30 border-t border-border"
        data-ocid="blog.cta_banner.section"
      >
        <div className="container max-w-3xl mx-auto text-center">
          <h2 className="font-display font-bold text-foreground text-2xl md:text-3xl mb-3 leading-tight">
            Have a question we haven't answered?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
            Ask us directly. No sales pitch — just a straight answer from
            someone who's actually done it.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/917211121177?text=Hi%2C%20I%20have%20a%20question%20about%20Odoo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-accent-foreground font-semibold text-sm rounded-lg hover:bg-accent/90 transition-smooth shadow-card"
              data-ocid="blog.cta_banner.whatsapp.link"
            >
              <MessageCircle className="w-4 h-4" />
              Ask on WhatsApp
            </a>
            <CTAButton
              label="Book a Free Call"
              size="lg"
              onClick={() => setModalOpen(true)}
              data-ocid="blog.cta_banner.book_meeting.primary_button"
            />
          </div>
        </div>
      </section>

      <LeadModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
