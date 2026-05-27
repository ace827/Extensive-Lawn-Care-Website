import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext, useRouter, Link, Outlet, HeadContent, Scripts, createFileRoute, lazyRouteComponent, createRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { Toaster } from "sonner";
const appCss = "/assets/styles-Cn5y7yGG.css";
function NotFoundComponent() {
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router = useRouter();
  return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => {
            router.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$6 = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Extensive Lawn & Landscape - Beautiful Yards Start Here" },
      { name: "description", content: "North Texas lawn maintenance and premium landscape construction. Pavers, pergolas, turf, irrigation, and full outdoor living spaces. Registered & insured." },
      { name: "author", content: "Extensive Lawn & Landscape LLC" },
      { property: "og:site_name", content: "Extensive Lawn & Landscape" },
      { property: "og:title", content: "Extensive Lawn & Landscape - Beautiful Yards Start Here" },
      { property: "og:description", content: "North Texas lawn maintenance and premium landscape construction." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Inter:wght@300;400;500;600;700&display=swap" },
      {
        rel: "stylesheet",
        href: appCss
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$6.useRouteContext();
  return /* @__PURE__ */ jsxs(QueryClientProvider, { client: queryClient, children: [
    /* @__PURE__ */ jsx(Outlet, {}),
    /* @__PURE__ */ jsx(Toaster, { position: "bottom-right" })
  ] });
}
const BASE_URL = "";
const Route$5 = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/services", changefreq: "monthly", priority: "0.9" },
          { path: "/financing", changefreq: "monthly", priority: "0.7" },
          { path: "/quote", changefreq: "monthly", priority: "0.8" },
          { path: "/contact", changefreq: "monthly", priority: "0.6" }
        ];
        const urls = entries.map(
          (e) => [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`
          ].filter(Boolean).join("\n")
        );
        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`
        ].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600"
          }
        });
      }
    }
  }
});
const $$splitComponentImporter$4 = () => import("./services-BahQktUb.js");
const Route$4 = createFileRoute("/services")({
  head: () => ({
    meta: [{
      title: "Our Services - Extensive Lawn & Landscape"
    }, {
      name: "description",
      content: "Full-service lawn maintenance and landscape construction: mowing, mulch, hedge trimming, pavers, pergolas, turf, irrigation, and outdoor living spaces."
    }, {
      property: "og:title",
      content: "Our Services - Extensive Lawn & Landscape"
    }, {
      property: "og:description",
      content: "Lawn maintenance and landscape construction in North Texas."
    }, {
      property: "og:url",
      content: "/services"
    }],
    links: [{
      rel: "canonical",
      href: "/services"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./quote--PHEj9zc.js");
const Route$3 = createFileRoute("/quote")({
  head: () => ({
    meta: [{
      title: "Request A Quote - Extensive Lawn & Landscape"
    }, {
      name: "description",
      content: "Request a free quote for lawn maintenance or landscape construction in North Texas."
    }, {
      property: "og:title",
      content: "Request A Quote - Extensive Lawn & Landscape"
    }, {
      property: "og:description",
      content: "Request a free quote for your outdoor project."
    }, {
      property: "og:url",
      content: "/quote"
    }],
    links: [{
      rel: "canonical",
      href: "/quote"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./financing-Bh9vvpRJ.js");
const Route$2 = createFileRoute("/financing")({
  head: () => ({
    meta: [{
      title: "Financing - Extensive Lawn & Landscape"
    }, {
      name: "description",
      content: "Flexible landscape financing through HFS. Transform your outdoor space now and pay over time."
    }, {
      property: "og:title",
      content: "Landscape Financing - Extensive Lawn & Landscape"
    }, {
      property: "og:description",
      content: "Flexible landscape financing through HFS."
    }, {
      property: "og:url",
      content: "/financing"
    }],
    links: [{
      rel: "canonical",
      href: "/financing"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./contact-CLFB1GgC.js");
const Route$1 = createFileRoute("/contact")({
  head: () => ({
    meta: [{
      title: "Contact Us - Extensive Lawn & Landscape"
    }, {
      name: "description",
      content: "Get in touch with Extensive Lawn & Landscape. Call 972-381-0882 or email us for a free estimate."
    }, {
      property: "og:title",
      content: "Contact Us - Extensive Lawn & Landscape"
    }, {
      property: "og:description",
      content: "Get in touch for a free estimate."
    }, {
      property: "og:url",
      content: "/contact"
    }],
    links: [{
      rel: "canonical",
      href: "/contact"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./index-Dzoo8Rrh.js");
const Route = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Extensive Lawn & Landscape - Beautiful Yards Start Here"
    }, {
      name: "description",
      content: "Premium lawn care and landscape construction in North Texas. Pavers, pergolas, irrigation, turf, and complete outdoor living spaces."
    }, {
      property: "og:title",
      content: "Extensive Lawn & Landscape - Beautiful Yards Start Here"
    }, {
      property: "og:description",
      content: "Premium lawn care and landscape construction in North Texas."
    }, {
      property: "og:url",
      content: "/"
    }],
    links: [{
      rel: "canonical",
      href: "/"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const SitemapDotxmlRoute = Route$5.update({
  id: "/sitemap.xml",
  path: "/sitemap.xml",
  getParentRoute: () => Route$6
});
const ServicesRoute = Route$4.update({
  id: "/services",
  path: "/services",
  getParentRoute: () => Route$6
});
const QuoteRoute = Route$3.update({
  id: "/quote",
  path: "/quote",
  getParentRoute: () => Route$6
});
const FinancingRoute = Route$2.update({
  id: "/financing",
  path: "/financing",
  getParentRoute: () => Route$6
});
const ContactRoute = Route$1.update({
  id: "/contact",
  path: "/contact",
  getParentRoute: () => Route$6
});
const IndexRoute = Route.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$6
});
const rootRouteChildren = {
  IndexRoute,
  ContactRoute,
  FinancingRoute,
  QuoteRoute,
  ServicesRoute,
  SitemapDotxmlRoute
};
const routeTree = Route$6._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router;
};
export {
  getRouter
};
