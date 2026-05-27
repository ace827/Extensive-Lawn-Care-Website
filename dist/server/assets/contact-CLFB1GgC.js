import { jsx, jsxs } from "react/jsx-runtime";
import { S as SiteLayout } from "./SiteLayout-BS5tAQqP.js";
import { Q as QuoteForm } from "./QuoteForm-CMrAKULW.js";
import { Phone, Mail, Clock, MapPin } from "lucide-react";
import "@tanstack/react-router";
import "react";
import "sonner";
function ContactPage() {
  return /* @__PURE__ */ jsx(SiteLayout, { children: /* @__PURE__ */ jsx("section", { className: "py-24 lg:py-32 px-6 lg:px-8", children: /* @__PURE__ */ jsxs("div", { className: "max-w-7xl mx-auto grid lg:grid-cols-2 gap-20", children: [
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("span", { className: "eyebrow", children: "Contact Us" }),
      /* @__PURE__ */ jsxs("h1", { className: "font-serif text-6xl md:text-7xl mt-4 mb-8 leading-[0.95]", children: [
        "Let's ",
        /* @__PURE__ */ jsx("span", { className: "italic font-light", children: "Talk." })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "text-lg text-brand-deep/80 leading-relaxed mb-12 max-w-md", children: "Reach us by phone, email, or send a message and we'll get back to you within one business day." }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
        /* @__PURE__ */ jsx(ContactRow, { icon: Phone, label: "Phone", children: /* @__PURE__ */ jsx("a", { href: "tel:9723810882", className: "hover:text-brand-accent", children: "972-381-0882" }) }),
        /* @__PURE__ */ jsx(ContactRow, { icon: Mail, label: "Email", children: /* @__PURE__ */ jsx("a", { href: "mailto:extensivelawncare2003@gmail.com", className: "hover:text-brand-accent break-all", children: "extensivelawncare2003@gmail.com" }) }),
        /* @__PURE__ */ jsx(ContactRow, { icon: Clock, label: "Working Hours", children: /* @__PURE__ */ jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsx("p", { children: "Mon – Fri: 7am – 8pm" }),
          /* @__PURE__ */ jsx("p", { children: "Saturday: 8am – 7pm" }),
          /* @__PURE__ */ jsx("p", { children: "Sunday: Closed" })
        ] }) }),
        /* @__PURE__ */ jsx(ContactRow, { icon: MapPin, label: "Service Area", children: /* @__PURE__ */ jsx("p", { children: "North Texas - Residential & Commercial" }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "bg-white p-8 lg:p-12 border border-brand-deep/10", children: [
      /* @__PURE__ */ jsx("h2", { className: "font-serif text-3xl mb-8", children: "Send a Message" }),
      /* @__PURE__ */ jsx(QuoteForm, {})
    ] })
  ] }) }) });
}
function ContactRow({
  icon: Icon,
  label,
  children
}) {
  return /* @__PURE__ */ jsxs("div", { className: "flex gap-5", children: [
    /* @__PURE__ */ jsx("div", { className: "shrink-0 w-12 h-12 rounded-full bg-brand-deep text-brand-cream flex items-center justify-center", children: /* @__PURE__ */ jsx(Icon, { size: 18 }) }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("p", { className: "text-[10px] uppercase tracking-[0.25em] text-brand-deep/60 font-bold mb-1", children: label }),
      /* @__PURE__ */ jsx("div", { className: "text-brand-deep text-lg", children })
    ] })
  ] });
}
export {
  ContactPage as component
};
