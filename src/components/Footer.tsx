"use client";
import { CONTACT_EMAIL } from "@/lib/contact";
import BrandMark from "./BrandMark";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {FaInstagram,FaYoutube} from "react-icons/fa";
import {localeFromPath,localizedPath,messages,type Section} from "@/lib/i18n";
const sections:Section[]=["about","games","videos","contact"];
export default function Footer(){
  const locale=localeFromPath(usePathname()); const m=messages[locale];
  const trademark={tr:"World of Warcraft, Blizzard Entertainment, Inc. şirketinin ticari markası veya tescilli ticari markasıdır. Dungeon Diaries bağımsız bir hayran sitesidir; Blizzard ile bağlantılı değildir ve Blizzard tarafından onaylanmamıştır.",en:"World of Warcraft is a trademark or registered trademark of Blizzard Entertainment, Inc. Dungeon Diaries is an independent fan site and is not affiliated with or endorsed by Blizzard.",de:"World of Warcraft ist eine Marke oder eingetragene Marke von Blizzard Entertainment, Inc. Dungeon Diaries ist eine unabhängige Fanseite und steht weder mit Blizzard in Verbindung noch wird sie von Blizzard unterstützt."}[locale];
  return <footer className="dd-footer">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:justify-between gap-8">
      <div><p className="dd-brand"><BrandMark className="dd-brand-icon"/>Dungeon Diaries</p><p className="mt-2">{m.tagline}</p><a className="mt-3 inline-block break-all hover:text-amber-300 underline underline-offset-4" href={"mailto:"+CONTACT_EMAIL}>{CONTACT_EMAIL}</a></div>
      <div><p className="font-semibold mb-3">{m.explore}</p><div className="flex flex-wrap gap-4">{sections.map(s=><Link key={s} href={localizedPath(locale,s)} className="hover:text-amber-300">{m[s]}</Link>)}<a href="https://everpath.zindangunlukleri.com/" className="hover:text-amber-300" target="_blank" rel="noopener noreferrer">Everpath</a></div></div>
      <div><p className="font-semibold mb-3">{m.follow}</p><div className="flex gap-4 text-xl"><Link aria-label="Instagram" href="https://www.instagram.com/zindan_gunlukleri/" target="_blank" rel="noopener noreferrer"><FaInstagram/></Link><Link aria-label="YouTube" href="https://www.youtube.com/@gg_asli" target="_blank" rel="noopener noreferrer"><FaYoutube/></Link></div></div>
    </div><div className="mt-10 text-center text-xs text-gray-400">© {new Date().getFullYear()} Dungeon Diaries. {m.rights}<p className="mt-3 mx-auto max-w-3xl leading-relaxed">{trademark}</p></div>
  </footer>;
}
