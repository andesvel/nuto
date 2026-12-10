import * as React from "react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
  useRouteLoaderData,
} from "react-router";
import { rootAuthLoader } from "@clerk/react-router/ssr.server";
import { ClerkProvider } from "@clerk/react-router";
import { shadcn } from "@clerk/themes";
import { esES } from "@clerk/localizations";

import { Toaster } from "@/components/ui/sonner";
import { THEME_BOOT_SCRIPT } from "@/utils/theme";
import { ErrorPage, type ErrorKind } from "@/components/error-page";

import type { Route } from "./+types/root";
// Self-hosted Inter (variable, with optical sizing): no render-blocking
// request to Google Fonts, and the font ships from our own origin.
import "@fontsource-variable/inter/opsz.css";
import "@fontsource-variable/inter/opsz-italic.css";
import "./app.css";
// The upright latin subset is what every page renders first; preloading it
// lets the text paint in Inter instead of swapping from the fallback font.
import interLatinUrl from "@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2?url";
import { LanguageBanner } from "@/components/language-banner";
import { useNonce } from "./nonce";
import { InAppEscape } from "@/components/in-app-escape";
import { detectInAppBrowser } from "@/utils/in-app-escape";
import { siteEscapeRedirect } from "./lib/site-escape.server";
import {
  DEFAULT_LOCALE,
  isLocale,
  LOCALE_TAGS,
  preferredLocale,
  resolveLocale,
  useT,
} from "@/app/i18n";

// Also the title of the error page, which no route's own meta reaches
export function meta({ error }: Route.MetaArgs): Route.MetaDescriptors {
  return [
    { title: isRouteErrorResponse(error) ? `${error.status} · Nuto` : "Nuto" },
  ];
}

export const links: Route.LinksFunction = () => [
  {
    rel: "preload",
    href: interLatinUrl,
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  },
];

export async function loader(args: Route.LoaderArgs) {
  const escape = siteEscapeRedirect(args.request);
  if (escape) return escape;
  return rootAuthLoader(args, ({ request }) => ({
    locale: resolveLocale(request),
    // What the visitor would rather read, for the language banner
    preferredLocale: preferredLocale(request),
    // Instagram, TikTok... on iOS/Android: the page offers to leave it
    inAppBrowser: detectInAppBrowser(request.headers.get("user-agent") ?? ""),
  }));
}

export function Layout({ children }: { children: React.ReactNode }) {
  const nonce = useNonce();
  const data = useRouteLoaderData("root") as { locale?: unknown } | undefined;
  const locale = isLocale(data?.locale) ? data.locale : DEFAULT_LOCALE;
  return (
    <html lang={LOCALE_TAGS[locale]} suppressHydrationWarning={true}>
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, viewport-fit=cover"
        />
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" href="/favicon.png" />
        <link rel="apple-touch-icon" href="/nuto-180.png" />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: light)"
          content="#ffffff"
        />
        <meta
          name="theme-color"
          media="(prefers-color-scheme: dark)"
          content="#171717"
        />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <Meta />
        <script
          nonce={nonce}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }}
        />
        <Links />
      </head>
      <body>
        {children}
        <Toaster />
        <ScrollRestoration nonce={nonce} />
        <Scripts nonce={nonce} />
      </body>
    </html>
  );
}

export default function App({ loaderData }: Route.ComponentProps) {
  return (
    <ClerkProvider
      localization={loaderData.locale === "es" ? esES : undefined}
      loaderData={loaderData}
      afterSignOutUrl="/"
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
      signInForceRedirectUrl="/dashboard"
      signUpForceRedirectUrl="/dashboard"
      signInFallbackRedirectUrl="/dashboard"
      signUpFallbackRedirectUrl="/dashboard"
      appearance={{ baseTheme: shadcn }}
    >
      <InAppEscape />
      <LanguageBanner />
      <Outlet />
    </ClerkProvider>
  );
}

const RECOVERY_KEY = "nuto:error-reload";
const RECOVERABLE_ERROR =
  /turbo-stream|dynamically imported module|Importing a module script failed|error loading dynamically/i;

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const t = useT();
  const { pathname } = useLocation();
  const status = isRouteErrorResponse(error) ? error.status : undefined;
  // Short-link pages (/p/:slug) explain what happened to the link itself
  const kind: ErrorKind =
    status === 410
      ? "linkExpired"
      : status === 404
        ? pathname.startsWith("/p/")
          ? "linkNotFound"
          : "pageNotFound"
        : "unexpected";

  // Name and message of an unexpected error, collapsed under the page so a
  // screenshot from a phone (where there's no console) says what broke.
  // Server errors arrive already sanitized in production; the stack is only
  // shown in development.
  let technical: string | undefined;
  if (error && !isRouteErrorResponse(error)) {
    technical =
      error instanceof Error ? `${error.name}: ${error.message}` : String(error);
    if (import.meta.env.DEV && error instanceof Error && error.stack) {
      technical = error.stack;
    }
  }

  React.useEffect(() => {
    if (technical) console.error(error);
  }, [error, technical]);

  // A client-side navigation whose data or code didn't arrive as expected
  // (a proxy or bot check answering with HTML, a deploy replacing chunks)
  // usually works as a full page load. Try that once, then show the page.
  React.useEffect(() => {
    if (!(error instanceof Error) || !RECOVERABLE_ERROR.test(error.message)) return;
    try {
      const last = Number(sessionStorage.getItem(RECOVERY_KEY) ?? 0);
      if (Date.now() - last < 30_000) return;
      sessionStorage.setItem(RECOVERY_KEY, String(Date.now()));
    } catch {
      return;
    }
    window.location.reload();
  }, [error]);

  return (
    <ErrorPage kind={kind} status={status}>
      {technical && (
        <details
          open={import.meta.env.DEV}
          className="mt-4 text-xs text-muted-foreground"
        >
          <summary className="cursor-pointer">{t.errorPage.technical}</summary>
          <pre className="mt-2 max-h-60 overflow-auto whitespace-pre-wrap break-words font-mono">
            {technical}
          </pre>
        </details>
      )}
    </ErrorPage>
  );
}
