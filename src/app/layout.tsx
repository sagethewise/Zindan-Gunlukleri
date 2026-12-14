import "./globals.css";
import "../components/legal.css";
import "./shared-design-system.css";
import { ReactNode } from "react";
import Script from "next/script";
import { cookies, headers } from "next/headers";
import { isLocale, messages,localizedPath,locales,universePaths,type Section } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CommunityContribution from "@/components/CommunityContribution";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { pageMetadata, serializeJsonLd, siteSchema, SITE_NAME, HOME_TITLE, BRAND_ICON } from "@/lib/seo";
import { LANGUAGE_CHOICE_COOKIE, LANGUAGE_DISMISSED_COOKIE, suggestedLanguage } from "@/lib/language-preference";

export async function generateMetadata() {
  const value = (await headers()).get("x-dd-locale") ?? "tr";
  const locale = isLocale(value) ? value : "tr";
  const path=(await headers()).get("x-dd-path")??"/";
  const sections:Section[]=["home","games","videos","about","contact"];
  const section=sections.find(s=>localizedPath(locale,s)===path);
  const realmBase=universePaths[locale];
  const realmSuffix=path===realmBase||path.startsWith(realmBase+"/")?path.slice(realmBase.length):null;
  const languages=realmSuffix!==null?Object.fromEntries(locales.map(l=>[l,universePaths[l]+realmSuffix])):section?Object.fromEntries(locales.map(l=>[l,localizedPath(l,section)])):undefined;
  return {...pageMetadata({title:section==="home"?HOME_TITLE:SITE_NAME,description:messages[locale].description,locale,path,languages}),icons:{icon:[{url:BRAND_ICON,type:"image/png",sizes:"144x144"}],apple:[{url:BRAND_ICON,sizes:"144x144",type:"image/png"}]}};
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const requestHeaders = await headers();
  const value = requestHeaders.get("x-dd-locale") ?? "tr";
  const preferences = await cookies();
  const suggestedLocale = suggestedLanguage(requestHeaders.get("accept-language"), preferences.get(LANGUAGE_CHOICE_COOKIE)?.value, preferences.get(LANGUAGE_DISMISSED_COOKIE)?.value);
  return (
    <html lang={isLocale(value) ? value : "tr"}>
      <body className="overflow-x-hidden">
        {process.env.VERCEL_ENV === "production" && <Script id="dd-gtm" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)};gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-TVDHVZ83');`}</Script>}
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(siteSchema())}} />
        <Header suggestedLocale={suggestedLocale} />
        <Analytics />
        {process.env.VERCEL_ENV === "production" && <SpeedInsights />}
        <main>{children}</main>
        <Footer />
        <CommunityContribution locale={isLocale(value) ? value : "tr"} />
      </body>
    </html>
  );
}
