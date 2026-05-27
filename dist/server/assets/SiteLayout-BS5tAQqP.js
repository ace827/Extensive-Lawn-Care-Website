import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { X, Menu } from "lucide-react";
const logo = "/assets/logo-CfqKteyH.png";
const nav = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Our Services" },
  { to: "/financing", label: "Financing" },
  { to: "/quote", label: "Request A Quote" },
  { to: "/contact", label: "Contact" }
];
function Header() {
  const [open, setOpen] = useState(false);
  return /* @__PURE__ */ jsxs("header", { className: "sticky top-0 z-50 bg-brand-cream/90 backdrop-blur-md border-b border-brand-deep/5", children: [
    /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between gap-6", children: [
      /* @__PURE__ */ jsx(Link, { to: "/", className: "flex items-center gap-3", "aria-label": "Extensive Lawn & Landscape - Home", children: /* @__PURE__ */ jsx("img", { src: logo, alt: "Extensive Lawn & Landscape", className: "h-12 sm:h-14 w-auto", width: 460, height: 340 }) }),
      /* @__PURE__ */ jsx("nav", { className: "hidden lg:flex gap-8 text-[11px] font-medium uppercase tracking-[0.2em]", children: nav.map((n) => /* @__PURE__ */ jsx(
        Link,
        {
          to: n.to,
          className: "text-brand-deep/80 hover:text-brand-accent transition-colors",
          activeProps: { className: "text-brand-accent" },
          activeOptions: { exact: n.to === "/" },
          children: n.label
        },
        n.to
      )) }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsx(
          "a",
          {
            href: "tel:9723810882",
            className: "hidden sm:block text-sm font-semibold italic underline decoration-brand-accent underline-offset-4",
            children: "972-381-0882"
          }
        ),
        /* @__PURE__ */ jsx(Link, { to: "/quote", className: "hidden md:inline-flex bg-brand-deep text-brand-cream px-5 py-3 text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-brand-accent hover:text-brand-deep transition-all", children: "Request A Quote" }),
        /* @__PURE__ */ jsx(
          "button",
          {
            "aria-label": "Toggle menu",
            onClick: () => setOpen((o) => !o),
            className: "lg:hidden p-2 -mr-2 text-brand-deep",
            children: open ? /* @__PURE__ */ jsx(X, { size: 22 }) : /* @__PURE__ */ jsx(Menu, { size: 22 })
          }
        )
      ] })
    ] }),
    open && /* @__PURE__ */ jsx("div", { className: "lg:hidden border-t border-brand-deep/5 bg-brand-cream", children: /* @__PURE__ */ jsx("nav", { className: "max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4", children: nav.map((n) => /* @__PURE__ */ jsx(
      Link,
      {
        to: n.to,
        onClick: () => setOpen(false),
        className: "text-sm font-medium uppercase tracking-[0.2em] text-brand-deep/80 hover:text-brand-accent",
        children: n.label
      },
      n.to
    )) }) })
  ] });
}
function Footer() {
  return /* @__PURE__ */ jsx("footer", { className: "bg-white border-t border-brand-deep/5 pt-20 pb-10", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-4 gap-12 mb-16", children: [
      /* @__PURE__ */ jsxs("div", { className: "md:col-span-1", children: [
        /* @__PURE__ */ jsx("img", { src: logo, alt: "Extensive Lawn & Landscape", className: "h-20 w-auto mb-6", width: 460, height: 340, loading: "lazy" }),
        /* @__PURE__ */ jsx("p", { className: "text-sm text-brand-deep/60 leading-relaxed", children: "Raising the bar for the landscaping industry through discipline, transparency, and results-oriented craftsmanship." })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "font-bold text-[11px] uppercase tracking-[0.25em] mb-6", children: "Explore" }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-3 text-sm text-brand-deep/70", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/", className: "hover:text-brand-accent", children: "Home" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/services", className: "hover:text-brand-accent", children: "Our Services" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/financing", className: "hover:text-brand-accent", children: "Financing" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/quote", className: "hover:text-brand-accent", children: "Request A Quote" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/contact", className: "hover:text-brand-accent", children: "Contact Us" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "font-bold text-[11px] uppercase tracking-[0.25em] mb-6", children: "Working Hours" }),
        /* @__PURE__ */ jsxs("ul", { className: "text-sm space-y-2 text-brand-deep/70", children: [
          /* @__PURE__ */ jsxs("li", { className: "flex justify-between gap-4", children: [
            /* @__PURE__ */ jsx("span", { children: "Mon – Fri" }),
            " ",
            /* @__PURE__ */ jsx("span", { children: "7am – 8pm" })
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex justify-between gap-4", children: [
            /* @__PURE__ */ jsx("span", { children: "Saturday" }),
            " ",
            /* @__PURE__ */ jsx("span", { children: "8am – 7pm" })
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex justify-between gap-4", children: [
            /* @__PURE__ */ jsx("span", { children: "Sunday" }),
            " ",
            /* @__PURE__ */ jsx("span", { children: "Closed" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "font-bold text-[11px] uppercase tracking-[0.25em] mb-6", children: "Contact" }),
        /* @__PURE__ */ jsxs("div", { className: "text-sm space-y-3 text-brand-deep/70", children: [
          /* @__PURE__ */ jsx("p", { children: /* @__PURE__ */ jsx("a", { href: "tel:9723810882", className: "hover:text-brand-accent", children: "972-381-0882" }) }),
          /* @__PURE__ */ jsx("p", { className: "break-all", children: /* @__PURE__ */ jsx("a", { href: "mailto:extensivelawncare2003@gmail.com", className: "hover:text-brand-accent", children: "extensivelawncare2003@gmail.com" }) }),
          /* @__PURE__ */ jsx("p", { children: "North Texas - Residential & Commercial" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "pt-8 border-t border-brand-deep/5 flex flex-col md:flex-row justify-between gap-3 text-[10px] uppercase tracking-[0.25em] text-brand-deep/40", children: [
      /* @__PURE__ */ jsxs("p", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " Extensive Lawn & Landscape LLC"
      ] }),
      /* @__PURE__ */ jsx("p", { children: "Designed by Power Studio" })
    ] })
  ] }) });
}
function SiteLayout({ children }) {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen flex flex-col bg-brand-cream text-brand-deep", children: [
    /* @__PURE__ */ jsx(Header, {}),
    /* @__PURE__ */ jsx("main", { className: "flex-1", children }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
export {
  SiteLayout as S
};
