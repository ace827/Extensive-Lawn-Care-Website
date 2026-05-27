import { jsx, jsxs } from "react/jsx-runtime";
import { S as SiteLayout } from "./SiteLayout-BS5tAQqP.js";
import { Q as QuoteForm } from "./QuoteForm-CMrAKULW.js";
import "@tanstack/react-router";
import "react";
import "lucide-react";
import "sonner";
function QuotePage() {
  return /* @__PURE__ */ jsx(SiteLayout, { children: /* @__PURE__ */ jsx("section", { className: "py-24 lg:py-32 px-6 lg:px-8", children: /* @__PURE__ */ jsxs("div", { className: "max-w-3xl mx-auto", children: [
    /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
      /* @__PURE__ */ jsx("span", { className: "eyebrow", children: "Get Your Quote" }),
      /* @__PURE__ */ jsxs("h1", { className: "font-serif text-6xl md:text-7xl mt-4 mb-6 leading-[0.95]", children: [
        "Request A ",
        /* @__PURE__ */ jsx("span", { className: "italic font-light", children: "Quote." })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-lg text-brand-deep/70 leading-relaxed", children: "Tell us about your project. We'll reach out within one business day to schedule a walk-through and get you a transparent estimate." })
    ] }),
    /* @__PURE__ */ jsx(QuoteForm, {}),
    /* @__PURE__ */ jsxs("div", { className: "mt-16 pt-10 border-t border-brand-deep/10 text-center text-sm text-brand-deep/60", children: [
      "Prefer to talk? Call us at",
      " ",
      /* @__PURE__ */ jsx("a", { href: "tel:9723810882", className: "text-brand-accent font-semibold underline underline-offset-4", children: "972-381-0882" })
    ] })
  ] }) }) });
}
export {
  QuotePage as component
};
