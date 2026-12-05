"use client";
import { CONTACT_EMAIL } from "@/lib/contact";
import BrandMark from "./BrandMark";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {FaInstagram,FaYoutube} from "react-icons/fa";
import {BriefcaseBusiness,Code2,MoonStar,Heart} from "lucide-react";
import {localeFromPath,localizedPath,messages,type Section} from "@/lib/i18n";
const sections:Section[]=["about","games","videos","contact"];
const creatorCopy={
 tr:{roles:["Gündüz Project Manager.","Aralarda Webmistress.","Gece WoW Forever Feral Druid."],description:"Toplantılar, kod satırları ve dungeon koşuları arasında, çalışan bir kadın oyuncunun tutkuyla geliştirdiği bağımsız bir hayran projesi.",signoff:"Azeroth tutkusuyla."},
 en:{roles:["Project Manager by day.","Webmistress in between.","WoW Forever Feral Druid by night."],description:"An independent fan project, built by a working woman between meetings, commits and dungeon runs.",signoff:"Made with passion for Azeroth."},
 de:{roles:["Tagsüber Projektmanagerin.","Dazwischen Webmistress.","Nachts WoW Forever Feral Druid."],description:"Ein unabhängiges Fanprojekt, das eine berufstätige Gamerin zwischen Meetings, Commits und Dungeon-Runs mit Leidenschaft entwickelt.",signoff:"Mit Leidenschaft für Azeroth gemacht."}
} as const;
const roleIcons=[BriefcaseBusiness,Code2,MoonStar] as const;
export default function Footer(){
  const locale=localeFromPath(usePathname()); const m=messages[locale]; const creator=creatorCopy[locale];
  const trademark={tr:"World of Warcraft, Blizzard Entertainment, Inc. şirketinin ticari markası veya tescilli ticari markasıdır. Dungeon Diaries bağımsız bir hayran sitesidir; Blizzard ile bağlantılı değildir ve Blizzard tarafından onaylanmamıştır.",en:"World of Warcraft is a trademark or registered trademark of Blizzard Entertainment, Inc. Dungeon Diaries is an independent fan site and is not affiliated with or endorsed by Blizzard.",de:"World of Warcraft ist eine Marke oder eingetragene Marke von Blizzard Entertainment, Inc. Dungeon Diaries ist eine unabhängige Fanseite und steht weder mit Blizzard in Verbindung noch wird sie von Blizzard unterstützt."}[locale];
  return <footer className="dd-footer">
    <div className="max-w-6xl mx-auto dd-footer-grid">
      <div className="dd-footer-brand-column"><p className="dd-brand"><BrandMark className="dd-brand-icon"/>Dungeon Diaries</p><p className="mt-2">{m.tagline}</p><div className="dd-footer-creator"><div className="dd-footer-roles">{creator.roles.map((role,i)=>{const Icon=roleIcons[i];return <p key={i}><Icon size={15} strokeWidth={1.7} aria-hidden="true"/><span>{role}</span></p>})}</div><p className="dd-footer-creator-note">{creator.description}</p><p className="dd-footer-creator-signoff"><Heart size={12} aria-hidden="true"/>{creator.signoff}</p></div><a className="mt-3 inline-block break-all hover:text-amber-300 underline underline-offset-4" href={"mailto:"+CONTACT_EMAIL}>{CONTACT_EMAIL}</a></div>
      <div><p className="font-semibold mb-3">{m.explore}</p><div className="flex flex-wrap gap-4">{sections.map(s=><Link key={s} href={localizedPath(locale,s)} className="hover:text-amber-300">{m[s]}</Link>)}<a href="https://everpath.zindangunlukleri.com/" className="hover:text-amber-300" target="_blank" rel="noopener noreferrer">Everpath</a></div></div>
      <div><p className="font-semibold mb-3">{m.follow}</p><div className="flex gap-4 text-xl"><Link aria-label="Instagram" href="https://www.instagram.com/zindan_gunlukleri/" target="_blank" rel="noopener noreferrer"><FaInstagram/></Link><Link aria-label="YouTube" href="https://www.youtube.com/@gg_asli" target="_blank" rel="noopener noreferrer"><FaYoutube/></Link></div></div>
    </div><div className="mt-10 text-center text-xs text-gray-400">© {new Date().getFullYear()} Dungeon Diaries. {m.rights}<p className="mt-3 mx-auto max-w-3xl leading-relaxed">{trademark}</p></div>
  </footer>;
}
