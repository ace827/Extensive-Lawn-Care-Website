import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { S as SiteLayout } from "./SiteLayout-BS5tAQqP.js";
import { l as lawnImg } from "./lawn-maintenance-B1QEv6Bm.js";
import { f as financingImg } from "./financing-cta-cxU20T3k.js";
import { Phone, ArrowRight, Handshake, ShieldCheck, Sparkles } from "lucide-react";
import "react";
const heroImg = "/assets/hero-garden-DGn0khC1.jpg";
const constructionImg = "/assets/landscape-construction-DW6z5N2y.jpg";
function Home() {
  return /* @__PURE__ */ jsxs(SiteLayout, { children: [
    /* @__PURE__ */ jsxs("section", { className: "relative min-h-[88vh] flex items-center", children: [
      /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 z-0", children: [
        /* @__PURE__ */ jsx("img", { src: heroImg, alt: "Lush manicured garden with stone path at golden hour", width: 1920, height: 1280, className: "w-full h-full object-cover" }),
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-brand-cream via-brand-cream/70 to-brand-cream/10" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-24", children: /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
        /* @__PURE__ */ jsx("span", { className: "eyebrow", children: "Extensive Lawn & Landscape LLC" }),
        /* @__PURE__ */ jsxs("h1", { className: "font-serif text-6xl md:text-7xl lg:text-8xl leading-[0.95] mt-6 mb-8", children: [
          "Beautiful Yards ",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("span", { className: "italic font-light", children: "Start Here." })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-lg text-brand-deep/80 leading-relaxed mb-10 max-w-lg", children: "Specializing in scheduled lawn maintenance and premium landscape construction across North Texas. We raise the bar through quality craftsmanship and disciplined professionalism." }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-4", children: [
          /* @__PURE__ */ jsx(Link, { to: "/quote", className: "btn-primary", children: "Request A Quote" }),
          /* @__PURE__ */ jsxs("a", { href: "tel:9723810882", className: "btn-outline", children: [
            /* @__PURE__ */ jsx(Phone, { size: 14, className: "mr-2" }),
            " 972-381-0882"
          ] })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "py-24 lg:py-32 px-6 lg:px-8", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-start", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-4", children: [
        /* @__PURE__ */ jsx("span", { className: "eyebrow", children: "About Us" }),
        /* @__PURE__ */ jsxs("h2", { className: "font-serif text-5xl mt-4 leading-tight", children: [
          "Inspirational. ",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("span", { className: "italic font-light", children: "Aligned. Accountable." })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-8 space-y-6 text-brand-deep/80 leading-relaxed text-lg", children: [
        /* @__PURE__ */ jsxs("p", { children: [
          "We are ",
          /* @__PURE__ */ jsx("strong", { children: "Extensive Lawn and Landscape LLC" }),
          ". We specialize in lawn care maintenance, landscape construction, and transforming outdoor spaces - and we are growing by the day."
        ] }),
        /* @__PURE__ */ jsx("p", { children: "Our mission is to exceed our clients' expectations and to raise the bar for the industry while ensuring quality craftsmanship and professionalism. We are disciplined and results oriented." }),
        /* @__PURE__ */ jsx("p", { children: "Our core values are the backbone of our business: we are inspirational, aligned, transparent, and accountable." })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-24 px-6 lg:px-8 bg-white", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row justify-between items-end mb-16 gap-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "max-w-xl", children: [
          /* @__PURE__ */ jsx("span", { className: "eyebrow", children: "Our Services" }),
          /* @__PURE__ */ jsxs("h2", { className: "font-serif text-5xl mt-4 leading-tight", children: [
            "Mastering the Art of the ",
            /* @__PURE__ */ jsx("span", { className: "italic font-light", children: "Outdoor Space." })
          ] })
        ] }),
        /* @__PURE__ */ jsxs(Link, { to: "/services", className: "inline-flex items-center text-sm font-bold uppercase tracking-[0.25em] text-brand-deep hover:text-brand-accent", children: [
          "View All Services ",
          /* @__PURE__ */ jsx(ArrowRight, { size: 14, className: "ml-2" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-10", children: [
        /* @__PURE__ */ jsxs("article", { className: "group", children: [
          /* @__PURE__ */ jsx("div", { className: "overflow-hidden mb-6 rounded-sm", children: /* @__PURE__ */ jsx("img", { src: lawnImg, alt: "Freshly mowed striped lawn", loading: "lazy", width: 800, height: 600, className: "w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-[1.03]" }) }),
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl mb-3", children: "Lawn Maintenance" }),
          /* @__PURE__ */ jsxs("ul", { className: "space-y-1.5 text-brand-deep/70 uppercase text-[11px] tracking-[0.2em]", children: [
            /* @__PURE__ */ jsx("li", { children: "- Scheduled Mowing" }),
            /* @__PURE__ */ jsx("li", { children: "- Mulch Installation" }),
            /* @__PURE__ */ jsx("li", { children: "- Hedge Trimming" }),
            /* @__PURE__ */ jsx("li", { children: "- Leaf Clean Ups" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("article", { className: "group md:mt-12", children: [
          /* @__PURE__ */ jsx("div", { className: "overflow-hidden mb-6 rounded-sm", children: /* @__PURE__ */ jsx("img", { src: constructionImg, alt: "Luxury outdoor pergola with stone pavers", loading: "lazy", width: 800, height: 600, className: "w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-[1.03]" }) }),
          /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl mb-3", children: "Landscape Construction" }),
          /* @__PURE__ */ jsxs("ul", { className: "space-y-1.5 text-brand-deep/70 uppercase text-[11px] tracking-[0.2em] grid grid-cols-2 gap-x-4", children: [
            /* @__PURE__ */ jsx("li", { children: "- 3D Designs" }),
            /* @__PURE__ */ jsx("li", { children: "- Pavers" }),
            /* @__PURE__ */ jsx("li", { children: "- Concrete" }),
            /* @__PURE__ */ jsx("li", { children: "- Pergolas" }),
            /* @__PURE__ */ jsx("li", { children: "- Turf Installation" }),
            /* @__PURE__ */ jsx("li", { children: "- Irrigation" }),
            /* @__PURE__ */ jsx("li", { children: "- Outdoor Living" }),
            /* @__PURE__ */ jsx("li", { children: "- & Much More" })
          ] })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsx("section", { className: "py-20 px-6 lg:px-8 border-y border-brand-deep/10", children: /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto grid md:grid-cols-3 gap-12", children: [{
      icon: Handshake,
      title: "Friendly Service",
      body: "Real people, clear communication, and treatment of your property like our own."
    }, {
      icon: ShieldCheck,
      title: "Registered & Insured",
      body: "Fully licensed and insured for residential and commercial work across North Texas."
    }, {
      icon: Sparkles,
      title: "100% Satisfaction",
      body: "We don't leave until the work meets our standard - and yours."
    }].map((v) => /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-4", children: [
      /* @__PURE__ */ jsx(v.icon, { size: 28, className: "text-brand-accent" }),
      /* @__PURE__ */ jsx("h3", { className: "font-serif text-2xl", children: v.title }),
      /* @__PURE__ */ jsx("p", { className: "text-brand-deep/70 leading-relaxed", children: v.body })
    ] }, v.title)) }) }),
    /* @__PURE__ */ jsx("section", { className: "py-24 lg:py-32 px-6 lg:px-8", children: /* @__PURE__ */ jsxs("div", { className: "max-w-4xl mx-auto text-center", children: [
      /* @__PURE__ */ jsx("span", { className: "eyebrow", children: "Happy Customers" }),
      /* @__PURE__ */ jsx("blockquote", { className: "font-serif text-3xl md:text-4xl leading-snug mt-8 mb-10 italic text-brand-deep/90", children: `"This is our company's first year using Extensive Lawn and Landscape and we are very pleased with their responsiveness and service to our building's facilities. We recommend their services on account of their work ethic."` }),
      /* @__PURE__ */ jsx("div", { className: "text-sm uppercase tracking-[0.25em] text-brand-deep/60", children: "- Jocelyn Esparza" })
    ] }) }),
    /* @__PURE__ */ jsxs("section", { className: "relative py-24 px-6 lg:px-8 bg-brand-deep text-brand-cream overflow-hidden", children: [
      /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 opacity-30", children: [
        /* @__PURE__ */ jsx("img", { src: financingImg, alt: "", "aria-hidden": true, width: 1280, height: 896, className: "w-full h-full object-cover", loading: "lazy" }),
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-brand-deep via-brand-deep/90 to-brand-deep/40" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "relative max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center", children: /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("span", { className: "text-brand-accent eyebrow", children: "Financing Available" }),
        /* @__PURE__ */ jsxs("h2", { className: "font-serif text-5xl md:text-6xl mt-4 mb-6 leading-tight", children: [
          "Transform Now, ",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("span", { className: "italic font-light", children: "Pay Over Time." })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-brand-cream/80 leading-relaxed mb-10 max-w-lg", children: "We partner with HFS to provide flexible landscape financing - transforming your outdoor dreams into reality with professional financial support." }),
        /* @__PURE__ */ jsx(Link, { to: "/financing", className: "btn-accent", children: "Explore Financing" })
      ] }) })
    ] })
  ] });
}
export {
  Home as component
};
