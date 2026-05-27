import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { S as SiteLayout } from "./SiteLayout-BS5tAQqP.js";
import { l as lawnImg } from "./lawn-maintenance-B1QEv6Bm.js";
import "react";
import "lucide-react";
const servicesHero = "/assets/services-hero-Bq-TvCtB.jpg";
const mulchImg = "/assets/service-mulch-Cjun0vN_.jpg";
const hedgeImg = "/assets/service-hedge-q4Q-4sZR.jpg";
const paversImg = "/assets/service-pavers-BQ6tX0hV.jpg";
const pergolaImg = "/assets/service-pergola--QacgUXJ.jpg";
const irrigationImg = "/assets/service-irrigation-Ct3WxIGM.jpg";
const designImg = "/assets/service-design-C1J8txd0.jpg";
const services = [{
  title: "Scheduled Mowing",
  category: "Maintenance",
  img: lawnImg,
  body: "Weekly or bi-weekly mowing, edging, and blowing - calibrated to grass type and season."
}, {
  title: "Mulch Installation",
  category: "Maintenance",
  img: mulchImg,
  body: "Fresh mulch in beds for moisture retention, weed suppression, and a polished finish."
}, {
  title: "Hedge Trimming",
  category: "Maintenance",
  img: hedgeImg,
  body: "Precision shaping for hedges, shrubs, and ornamentals - kept clean year-round."
}, {
  title: "3D Landscape Designs",
  category: "Construction",
  img: designImg,
  body: "Photoreal 3D renderings before we break ground, so you see it before you buy it."
}, {
  title: "Pavers & Concrete",
  category: "Construction",
  img: paversImg,
  body: "Patios, walkways, and driveways built to last with proper base prep and drainage."
}, {
  title: "Pergolas & Outdoor Living",
  category: "Construction",
  img: pergolaImg,
  body: "Custom pergolas, kitchens, and lounge spaces that extend your home outdoors."
}, {
  title: "Turf Installation",
  category: "Construction",
  img: lawnImg,
  body: "Premium synthetic turf - pet-friendly, drought-proof, and putting-green smooth."
}, {
  title: "Irrigation Systems",
  category: "Construction",
  img: irrigationImg,
  body: "Smart-controller irrigation design, installation, and repair."
}];
function ServicesPage() {
  return /* @__PURE__ */ jsxs(SiteLayout, { children: [
    /* @__PURE__ */ jsxs("section", { className: "relative min-h-[55vh] flex items-end", children: [
      /* @__PURE__ */ jsx("img", { src: servicesHero, alt: "Aerial view of a designed backyard", width: 1920, height: 1024, className: "absolute inset-0 w-full h-full object-cover" }),
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-brand-deep/80 via-brand-deep/30 to-transparent" }),
      /* @__PURE__ */ jsxs("div", { className: "relative max-w-7xl mx-auto px-6 lg:px-8 w-full py-20 text-brand-cream", children: [
        /* @__PURE__ */ jsx("span", { className: "eyebrow text-brand-accent", children: "What We Do" }),
        /* @__PURE__ */ jsx("h1", { className: "font-serif text-6xl md:text-7xl leading-[0.95] mt-4 max-w-3xl", children: "Our Services" })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "py-24 px-6 lg:px-8", children: [
      /* @__PURE__ */ jsx("div", { className: "max-w-3xl mx-auto text-center mb-20", children: /* @__PURE__ */ jsx("p", { className: "text-xl text-brand-deep/80 leading-relaxed", children: "From a weekly mow to a full backyard rebuild - every project is delivered with the same discipline and craftsmanship." }) }),
      /* @__PURE__ */ jsx("div", { className: "max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8", children: services.map((s) => /* @__PURE__ */ jsxs("article", { className: "group", children: [
        /* @__PURE__ */ jsx("div", { className: "overflow-hidden mb-4 rounded-sm bg-brand-deep/5", children: /* @__PURE__ */ jsx("img", { src: s.img, alt: s.title, loading: "lazy", className: "w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105" }) }),
        /* @__PURE__ */ jsx("span", { className: "text-[10px] uppercase tracking-[0.25em] text-brand-accent font-bold", children: s.category }),
        /* @__PURE__ */ jsx("h3", { className: "font-serif text-xl mt-1.5 mb-2", children: s.title }),
        /* @__PURE__ */ jsx("p", { className: "text-brand-deep/70 leading-relaxed text-sm", children: s.body })
      ] }, s.title)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "py-24 px-6 lg:px-8 bg-brand-deep text-brand-cream", children: /* @__PURE__ */ jsxs("div", { className: "max-w-4xl mx-auto text-center", children: [
      /* @__PURE__ */ jsxs("h2", { className: "font-serif text-5xl mb-6 leading-tight", children: [
        "And much more. ",
        /* @__PURE__ */ jsx("span", { className: "italic font-light", children: "Just ask." })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-brand-cream/80 mb-10 max-w-2xl mx-auto", children: "Drainage, sod installation, tree & brush removal, seasonal cleanups, holiday lighting - if it lives outside your home, we probably do it." }),
      /* @__PURE__ */ jsx(Link, { to: "/quote", className: "btn-accent", children: "Get a Free Quote" })
    ] }) })
  ] });
}
export {
  ServicesPage as component
};
