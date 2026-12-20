import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";

import logo from "@/assets/logo-principal.jpg";
import appCss from "../styles.css?url";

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

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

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
      { title: "Assados Tia Cida — Comida caseira feita com amor" },
      { name: "author", content: "Assados Tia Cida" },
    ],
    links: [
      { rel: "icon", href: logo, type: "image/jpeg" },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Nunito:wght@400;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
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
      <Outlet />
      <MetaPixel />
    </QueryClientProvider>
  );
}

const pixelId = "1173824538475461";
// A new consent choice is required because Google Ads is an additional provider.
const pixelPreferenceKey = "tia-cida:marketing:v2";
const googleAdsId = "AW-18642258297";
const googleOrderConversion = "AW-18642258297/fwfJCPHVwdAdEPmSqblF";
type GoogleConsent = "granted" | "denied";
type GoogleAdsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

function googleConsent(adStorage: GoogleConsent) {
  return {
    ad_storage: adStorage,
    analytics_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  };
}

function abrirGoogleAds() {
  const w = window as GoogleAdsWindow;
  if (w.gtag) {
    w.gtag("consent", "update", googleConsent("granted"));
    return w.gtag;
  }

  w.dataLayer = w.dataLayer || [];
  // Google requires its queue to hold arguments objects.
  w.gtag = function () {
    w.dataLayer?.push(arguments);
  };
  w.gtag("consent", "default", googleConsent("denied"));
  w.gtag("consent", "update", googleConsent("granted"));
  w.gtag("js", new Date());
  w.gtag("config", googleAdsId, {
    allow_ad_personalization_signals: false,
    allow_google_signals: false,
  });

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + googleAdsId;
  document.head.append(script);
  return w.gtag;
}
type PixelPreference = "allow" | "deny";
type PixelQueue = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: (...args: unknown[]) => void;
  loaded: boolean;
  version: string;
};
type PixelWindow = Window & { fbq?: PixelQueue; _fbq?: PixelQueue };

function abrirPixel() {
  const w = window as PixelWindow;
  if (w.fbq) return w.fbq;

  const pixel = ((...args: unknown[]) => {
    if (pixel.callMethod) pixel.callMethod(...args);
    else pixel.queue.push(args);
  }) as PixelQueue;
  pixel.queue = [];
  pixel.push = pixel;
  pixel.loaded = true;
  pixel.version = "2.0";
  w.fbq = pixel;
  w._fbq = pixel;

  pixel("set", "autoConfig", false, pixelId);
  pixel("init", pixelId);
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.append(script);
  return pixel;
}

function MetaPixel() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const [preference, setPreference] = useState<PixelPreference | null>(null);
  const [showOptions, setShowOptions] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(pixelPreferenceKey);
      if (saved === "allow" || saved === "deny") {
        setPreference(saved);
        return;
      }
    } catch {
      // The choice can still apply for the current visit when storage is unavailable.
    }
    setShowOptions(true);
  }, []);

  useEffect(() => {
    if (preference !== "allow") return;
    const pixel = abrirPixel();
    if (pathname === "/" || pathname === "/natal") abrirGoogleAds();
    pixel("consent", "grant");
    pixel("trackSingle", pixelId, "PageView");
  }, [pathname, preference]);

  useEffect(() => {
    if (preference !== "allow") return;
    const trackContact = () =>
      (window as PixelWindow).fbq?.("trackSingle", pixelId, "Contact", {
        content_name: "WhatsApp",
      });
    const trackLead = () => {
      (window as PixelWindow).fbq?.("trackSingle", pixelId, "Lead", {
        content_name: "Solicitação de ceia registrada",
      });
      // Only the successful order-registration event is measured; no order
      // contents, customer identifiers, or payment amounts are sent.
      if (window.location.pathname === "/" || window.location.pathname === "/natal") {
        (window as GoogleAdsWindow).gtag?.("event", "conversion", {
          send_to: googleOrderConversion,
        });
      }
    };
    const trackWhatsAppLink = (event: MouseEvent) => {
      const link = event.target instanceof Element && event.target.closest("a[href]");
      if (!(link instanceof HTMLAnchorElement)) return;
      const url = new URL(link.href);
      if (url.hostname === "wa.me" || /(^|\.)whatsapp\.com$/.test(url.hostname)) trackContact();
    };
    document.addEventListener("click", trackWhatsAppLink, true);
    window.addEventListener("tia-cida:whatsapp-aberto", trackContact);
    window.addEventListener("tia-cida:pedido-registrado", trackLead);
    return () => {
      document.removeEventListener("click", trackWhatsAppLink, true);
      window.removeEventListener("tia-cida:whatsapp-aberto", trackContact);
      window.removeEventListener("tia-cida:pedido-registrado", trackLead);
    };
  }, [preference]);

  function savePreference(choice: PixelPreference) {
    if (choice === "deny") {
      (window as PixelWindow).fbq?.("consent", "revoke");
      (window as GoogleAdsWindow).gtag?.("consent", "update", googleConsent("denied"));
    }
    try {
      localStorage.setItem(pixelPreferenceKey, choice);
    } catch {
      // Keep the current visit's choice in memory.
    }
    setPreference(choice);
    setShowOptions(false);
  }

  return (
    <>
      <div className="bg-ivory px-4 py-3 text-center text-xs text-cocoa max-lg:pb-24">
        <button type="button" className="underline underline-offset-2" onClick={() => setShowOptions(true)}>
          Preferências de privacidade
        </button>
      </div>
      {showOptions && (
        <aside aria-label="Preferências de privacidade" className="fixed inset-x-0 bottom-0 z-[90] border-t border-cocoa/20 bg-ivory px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-cocoa shadow-lg">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
            <p className="max-w-xl text-sm">
              Com sua autorização, usamos o Pixel da Meta e a tag do Google Ads para medir visitas e resultados dos anúncios. Você pode mudar sua escolha no rodapé.
            </p>
            <div className="flex flex-wrap gap-2 text-sm font-bold">
              <button type="button" className="rounded-full border border-cocoa/35 px-4 py-2" onClick={() => savePreference("deny")}>Recusar</button>
              <button type="button" className="rounded-full bg-wine-deep px-4 py-2 text-ivory" onClick={() => savePreference("allow")}>Aceitar</button>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
