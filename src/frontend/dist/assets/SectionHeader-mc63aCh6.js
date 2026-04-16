import { j as jsxRuntimeExports, a as cn } from "./index-DufOvg7n.js";
function SectionHeader({
  title,
  subtitle,
  align = "center",
  className,
  tag
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: cn(
        "mb-12",
        align === "center" ? "text-center" : "text-left",
        className
      ),
      children: [
        tag && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block text-accent font-semibold text-xs uppercase tracking-widest mb-3 bg-accent/10 px-3 py-1 rounded-full", children: tag }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-foreground text-3xl md:text-4xl leading-tight mb-4", children: title }),
        subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: cn(
              "text-muted-foreground text-lg leading-relaxed",
              align === "center" ? "max-w-2xl mx-auto" : "max-w-2xl"
            ),
            children: subtitle
          }
        )
      ]
    }
  );
}
export {
  SectionHeader as S
};
