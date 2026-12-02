import "./globals.css";
import { ReactNode } from "react";
import { headers } from "next/headers";
import { isLocale, messages,localizedPath,locales,type Section } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";
import { pageMetadata, serializeJsonLd, siteSchema, SITE_NAME } from "@/lib/seo";

export async function generateMetadata() {
  const value = (await headers()).get("x-dd-locale") ?? "tr";
  const locale = isLocale(value) ? value : "tr";
  const path=(await headers()).get("x-dd-path")??"/";
  const sections:Section[]=["home","games","videos","about","contact"];
  const section=sections.find(s=>localizedPath(locale,s)===path);
  return pageMetadata({title:SITE_NAME,description:messages[locale].description,locale,path,languages:section?Object.fromEntries(locales.map(l=>[l,localizedPath(l,section)])):undefined});
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const value = (await headers()).get("x-dd-locale") ?? "tr";
  return (
    <html lang={isLocale(value) ? value : "tr"}>
      <body className="overflow-x-hidden">
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html:serializeJsonLd(siteSchema())}} />
        <Header />
        <Analytics />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
