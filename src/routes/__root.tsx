import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Krawp — Smarter Farming for Better Crop Decisions" },
      {
        name: "description",
        content:
          "Krawp helps farmers understand crop health and make better farming decisions from their phone. AI-powered crop scanning, farm assistant, weather insights, and agricultural intelligence for farmers in Nigeria and across Africa.",
      },
      { name: "author", content: "Krawp" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "googlebot", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "keywords", content: "farming app, crop health, agricultural technology, AI farming, farmer app Nigeria, crop scanning, farm assistant, agricultural intelligence, digital agriculture, precision farming" },
      { property: "og:title", content: "Krawp — Smarter Farming for Better Crop Decisions" },
      {
        property: "og:description",
        content:
          "Krawp helps farmers understand crop health and make better farming decisions from their phone. AI-powered crop scanning, farm assistant, weather insights, and agricultural intelligence.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://krawp.com" },
      { property: "og:image", content: "https://krawp.com/thumbnail.png" },
      { property: "og:site_name", content: "Krawp" },
      { property: "og:locale", content: "en_NG" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Krawp — Smarter Farming for Better Crop Decisions" },
      { name: "twitter:description", content: "AI-powered farming app helping farmers understand crop health and make better decisions." },
      { name: "twitter:image", content: "https://krawp.com/thumbnail.png" },
      { name: "theme-color", content: "#1a3a2a" },
      { name: "application-name", content: "Krawp" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&family=Instrument+Serif:ital@0;1&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "canonical", href: "https://krawp.com" },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Krawp",
    applicationCategory: "AgriculturalApplication",
    operatingSystem: "Android, iOS",
    description:
      "AI-powered farming app that helps farmers understand crop health, identify problems, and make better farming decisions.",
    url: "https://krawp.com",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "NGN",
    },
    creator: {
      "@type": "Organization",
      name: "Krawp",
      url: "https://krawp.com",
      logo: "https://krawp.com/thumbnail.png",
      sameAs: [],
      contactPoint: {
        "@type": "ContactPoint",
        email: "hello@krawp.com",
        contactType: "customer service",
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "100",
    },
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Krawp",
    url: "https://krawp.com",
    description:
      "Smarter farming for better crop decisions. AI-powered crop scanning, farm assistant, and agricultural intelligence.",
    publisher: {
      "@type": "Organization",
      name: "Krawp",
      logo: "https://krawp.com/thumbnail.png",
    },
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Krawp",
    url: "https://krawp.com",
    logo: "https://krawp.com/thumbnail.png",
    description:
      "Krawp is building technology that helps farmers understand their farms, make better decisions, and access practical agricultural intelligence.",
    contactPoint: {
      "@type": "ContactPoint",
      email: "hello@krawp.com",
      contactType: "customer service",
    },
    sameAs: [],
  };

  return (
    <html lang="en">
      <head>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important;transition:none!important}`}</style>
        </noscript>
        <HeadContent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
