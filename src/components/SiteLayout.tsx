import "@/app/globals.css";
import "./legal.css";
import "@/app/shared-design-system.css";
import type {ReactNode} from "react";
import AnalyticsConsent from "@/components/AnalyticsConsent";
import EditorialAnalytics from "@/components/EditorialAnalytics";
import type {Locale} from "@/lib/i18n";
import GameHints from "@/components/GameHints";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CommunityContribution from "@/components/CommunityContribution";
import {Analytics} from "@vercel/analytics/react";
import {SpeedInsights} from "@vercel/speed-insights/next";
import {serializeJsonLd,siteSchema} from "@/lib/seo";

/** One root layout per language. The locale comes from the route, never from
 * request headers or cookies, so pages can be prerendered and cached. */
export default function SiteLayout({locale,children}:{locale:Locale;children:ReactNode}) {
  return (
    <html lang={locale}>
      <body className="overflow-x-hidden">
        <AnalyticsConsent locale={locale} enabled={process.env.VERCEL_ENV === "production"} />
        <EditorialAnalytics />
        <GameHints />
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(siteSchema())}} />
        <Header />
        <Analytics />
        {process.env.VERCEL_ENV === "production" && <SpeedInsights />}
        <main>{children}</main>
        <Footer />
        <CommunityContribution locale={locale} />
      </body>
    </html>
  );
}
