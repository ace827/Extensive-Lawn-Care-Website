import { jsxs, jsx } from "react/jsx-runtime";
import { useState } from "react";
import { toast } from "sonner";
function QuoteForm() {
  const [submitting, setSubmitting] = useState(false);
  function onSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Thanks! We'll reach out within one business day.");
      e.target.reset();
    }, 600);
  }
  return /* @__PURE__ */ jsxs("form", { onSubmit, className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [
    /* @__PURE__ */ jsx("input", { required: true, name: "firstName", type: "text", placeholder: "First Name", className: "field" }),
    /* @__PURE__ */ jsx("input", { required: true, name: "lastName", type: "text", placeholder: "Last Name", className: "field" }),
    /* @__PURE__ */ jsx("input", { required: true, name: "phone", type: "tel", placeholder: "Phone", className: "field" }),
    /* @__PURE__ */ jsx("input", { required: true, name: "email", type: "email", placeholder: "Email", className: "field" }),
    /* @__PURE__ */ jsx("input", { name: "address", type: "text", placeholder: "Property Address", className: "field md:col-span-2" }),
    /* @__PURE__ */ jsxs("select", { name: "service", className: "field md:col-span-2", defaultValue: "", children: [
      /* @__PURE__ */ jsx("option", { value: "", disabled: true, children: "Select Service" }),
      /* @__PURE__ */ jsx("option", { children: "Lawn Maintenance" }),
      /* @__PURE__ */ jsx("option", { children: "Landscape Construction" }),
      /* @__PURE__ */ jsx("option", { children: "Pavers & Concrete" }),
      /* @__PURE__ */ jsx("option", { children: "Pergolas" }),
      /* @__PURE__ */ jsx("option", { children: "Turf Installation" }),
      /* @__PURE__ */ jsx("option", { children: "Irrigation System" }),
      /* @__PURE__ */ jsx("option", { children: "Outdoor Living Space" }),
      /* @__PURE__ */ jsx("option", { children: "Other" })
    ] }),
    /* @__PURE__ */ jsx("textarea", { name: "message", placeholder: "How can we help?", className: "field md:col-span-2 h-32 resize-none" }),
    /* @__PURE__ */ jsx(
      "button",
      {
        type: "submit",
        disabled: submitting,
        className: "md:col-span-2 bg-brand-deep text-brand-cream py-6 mt-4 uppercase tracking-[0.25em] text-xs font-bold hover:bg-brand-accent hover:text-brand-deep transition-all disabled:opacity-60",
        children: submitting ? "Sending..." : "Submit Request"
      }
    )
  ] });
}
export {
  QuoteForm as Q
};
