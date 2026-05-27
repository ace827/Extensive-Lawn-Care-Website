import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { S as SiteLayout } from "./SiteLayout-BS5tAQqP.js";
import { f as financingImg } from "./financing-cta-cxU20T3k.js";
import { Check } from "lucide-react";
import "react";
function FinancingPage() {
  return /* @__PURE__ */ jsxs(SiteLayout, { children: [
    /* @__PURE__ */ jsx("section", { className: "py-24 lg:py-32 px-6 lg:px-8", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { className: "eyebrow", children: "Landscape Financing" }),
        /* @__PURE__ */ jsxs("h1", { className: "font-serif text-6xl md:text-7xl leading-[0.95] mt-4 mb-8", children: [
          "Transform Now, ",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("span", { className: "italic font-light", children: "Pay Over Time." })
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "text-lg text-brand-deep/80 leading-relaxed mb-8", children: [
          "Transforming your outdoor dreams into reality with financial support from",
          " ",
          /* @__PURE__ */ jsx("strong", { children: "HFS Financial" }),
          ". Get the yard you've always wanted with flexible payment plans tailored to your project."
        ] }),
        /* @__PURE__ */ jsx("ul", { className: "space-y-3 mb-10", children: ["Fast online application - minutes, not days", "Loans for projects of every size", "No prepayment penalties", "Apply with no impact to your credit"].map((item) => /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-3 text-brand-deep/80", children: [
          /* @__PURE__ */ jsx(Check, { size: 18, className: "text-brand-accent mt-1 shrink-0" }),
          /* @__PURE__ */ jsx("span", { children: item })
        ] }, item)) }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-4", children: [
          /* @__PURE__ */ jsx("a", { href: "https://hfsfinancial.net/", target: "_blank", rel: "noopener noreferrer", className: "btn-primary", children: "Apply with HFS" }),
          /* @__PURE__ */ jsx(Link, { to: "/quote", className: "btn-outline", children: "Request A Quote" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsx("img", { src: financingImg, alt: "Modern backyard patio with fire pit at twilight", width: 1280, height: 896, loading: "lazy", className: "w-full aspect-[4/5] object-cover" }),
        /* @__PURE__ */ jsxs("div", { className: "absolute bottom-6 right-6 bg-brand-cream px-6 py-4 shadow-lg", children: [
          /* @__PURE__ */ jsx("p", { className: "text-[10px] uppercase tracking-[0.25em] text-brand-deep/60", children: "In partnership with" }),
          /* @__PURE__ */ jsx("p", { className: "font-serif text-2xl text-brand-deep", children: "HFS Financial" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-24 px-6 lg:px-8 bg-white border-t border-brand-deep/10", children: /* @__PURE__ */ jsxs("div", { className: "max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsx("span", { className: "eyebrow", children: "How It Works" }),
        /* @__PURE__ */ jsx("h2", { className: "font-serif text-5xl mt-4", children: "Three Simple Steps" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-3 gap-12", children: [{
        n: "01",
        t: "Get Your Quote",
        b: "Submit a quote request and we'll design and price your project."
      }, {
        n: "02",
        t: "Apply Online",
        b: "Complete the HFS application in minutes - no impact to your credit."
      }, {
        n: "03",
        t: "Break Ground",
        b: "Once approved, we start the transformation on your schedule."
      }].map((s) => /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "font-serif text-5xl text-brand-accent mb-4", children: s.n }),
        /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl mb-3", children: s.t }),
        /* @__PURE__ */ jsx("p", { className: "text-brand-deep/70 leading-relaxed", children: s.b })
      ] }, s.n)) })
    ] }) })
  ] });
}
export {
  FinancingPage as component
};
