import { r as reactExports, j as jsxRuntimeExports, M as MessageCircle, k as CTAButton, o as LeadModal } from "./index-Ch0CEJA2.js";
import { B as Badge } from "./badge-CvCDim1c.js";
import { C as Clock } from "./clock-Z6GPmo6y.js";
const POSTS = [
  {
    title: "How We Fixed an Odoo Implementation That Went Wrong",
    category: "Odoo Implementation",
    tag: "How To",
    readTime: "5 min read",
    excerpt: "A manufacturing company came to us 8 months into a failed Odoo rollout. Here's exactly what was broken, what we did, and what you can learn from it."
  },
  {
    title: "Make vs Zapier vs n8n: Which Automation Tool is Right for You?",
    category: "Automation",
    tag: "Knowledge Base",
    readTime: "4 min read",
    excerpt: "Three great tools, very different strengths. We've used all three in real projects. Here's our honest breakdown to help you pick the right one for your workflow."
  },
  {
    title: "The Real Cost of Odoo Implementation (And What Nobody Tells You)",
    category: "Pricing & Value",
    tag: "Why Pay More?",
    readTime: "6 min read",
    excerpt: "Most agencies quote the setup cost. But there's the migration cost, training cost, and the cost of getting it wrong. Let's break down the full picture — honestly."
  },
  {
    title: "Advance Drag & Drop Files Module for Odoo 16",
    category: "Odoo Apps",
    tag: "Odoo Apps",
    readTime: "3 min read",
    excerpt: "How we built our Advance Drag & Drop Files app, what problem it solves, and how you can use it with ClamAV virus scanning on your Odoo instance."
  },
  {
    title: "Agrochemical Sales Automation with Odoo CRM",
    category: "Industry Use Cases",
    tag: "How To",
    readTime: "5 min read",
    excerpt: "Agrochemical companies deal with seasonal demand, complex pricing, and hundreds of distributors. Here's how Odoo CRM handles all of that — step by step."
  },
  {
    title: "Odoo vs ERPNext: An Honest Comparison for Small Businesses",
    category: "ERP Selection",
    tag: "Knowledge Base",
    readTime: "7 min read",
    excerpt: "We've implemented both. They're not the same product, and the 'cheaper' one isn't always the right answer. Read our no-fluff comparison before you commit."
  }
];
const CATEGORIES = [
  "All",
  "How To",
  "Odoo Apps",
  "Knowledge Base",
  "Why Pay More?"
];
const TAG_COLORS = {
  "How To": "bg-accent/10 text-accent border-accent/20",
  "Odoo Apps": "bg-primary/10 text-primary border-primary/20",
  "Knowledge Base": "bg-secondary/20 text-secondary-foreground border-border",
  "Why Pay More?": "bg-destructive/10 text-destructive border-destructive/20"
};
function Blog() {
  const [activeCategory, setActiveCategory] = reactExports.useState("All");
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const filtered = activeCategory === "All" ? POSTS : POSTS.filter((p) => p.tag === activeCategory);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "blog.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "gradient-primary py-20 px-4",
        "data-ocid": "blog.hero.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-4xl mx-auto text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-4 bg-accent/20 px-3 py-1.5 rounded-full", children: "Blog & Knowledge Base" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display font-bold text-primary-foreground text-4xl md:text-5xl xl:text-6xl leading-tight mb-5", children: [
            "Insights from the Field",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent/90", children: "Not the Textbook" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/80 text-lg max-w-xl mx-auto leading-relaxed", children: "We write about what we've actually done in client projects — not marketing copy about features. Practical, honest, and occasionally opinionated." })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-8 px-4 bg-card border-b border-border sticky top-0 z-10",
        "data-ocid": "blog.filters.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-5xl mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 flex-wrap", children: CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setActiveCategory(cat),
            className: `px-4 py-2 rounded-full text-sm font-semibold transition-smooth border ${activeCategory === cat ? "bg-primary text-primary-foreground border-primary" : "bg-background text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"}`,
            "data-ocid": `blog.filter.${cat.toLowerCase().replace(/[^a-z0-9]+/g, "_")}.tab`,
            children: cat
          },
          cat
        )) }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 px-4 bg-background",
        "data-ocid": "blog.posts.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container max-w-5xl mx-auto", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "text-center py-20 text-muted-foreground",
            "data-ocid": "blog.posts.empty_state",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-medium mb-2", children: "No posts in this category yet." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", children: "Check back soon — we're writing!" })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: filtered.map((post, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "group bg-card border border-border rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-smooth hover:-translate-y-0.5 flex flex-col text-left w-full",
            "data-ocid": `blog.posts.item.${i + 1}`,
            onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
            "aria-label": `Read: ${post.title} — coming soon`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 gradient-primary w-full" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 flex flex-col flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: `text-xs ${TAG_COLORS[post.tag] ?? ""}`,
                      children: post.tag
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-muted-foreground text-xs", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
                    post.readTime
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-lg leading-snug mb-3 group-hover:text-primary transition-smooth", children: post.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed flex-1 mb-4", children: post.excerpt }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-accent uppercase tracking-wider", children: post.category })
              ] })
            ]
          },
          post.title
        )) }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "py-16 px-4 bg-muted/30 border-t border-border",
        "data-ocid": "blog.cta_banner.section",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container max-w-3xl mx-auto text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-2xl md:text-3xl mb-3 leading-tight", children: "Have a question we haven't answered?" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg mb-8 max-w-xl mx-auto", children: "Ask us directly. No sales pitch — just a straight answer from someone who's actually done it." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap justify-center gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: "https://wa.me/917211121177?text=Hi%2C%20I%20have%20a%20question%20about%20Odoo",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "inline-flex items-center gap-2 px-6 py-3.5 bg-accent text-accent-foreground font-semibold text-sm rounded-lg hover:bg-accent/90 transition-smooth shadow-card",
                "data-ocid": "blog.cta_banner.whatsapp.link",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" }),
                  "Ask on WhatsApp"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              CTAButton,
              {
                label: "Book a Free Call",
                size: "lg",
                onClick: () => setModalOpen(true),
                "data-ocid": "blog.cta_banner.book_meeting.primary_button"
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(LeadModal, { open: modalOpen, onClose: () => setModalOpen(false) })
  ] });
}
export {
  Blog
};
