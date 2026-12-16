"use client";
import {legalDocuments,legalSlugs} from "@/lib/legal-documents";
import { CONTACT_EMAIL } from "@/lib/contact";
import BrandMark from "./BrandMark";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {FaInstagram,FaYoutube} from "react-icons/fa";
import {BriefcaseBusiness,Code2,MoonStar} from "lucide-react";
import {localeFromPath,localizedPath,messages,universeLabels,universePaths,type Section} from "@/lib/i18n";
const sections:Section[]=["about","games","contact"];
const creatorCopy={
 tr:{roles:["Gündüz Project Manager.","Aralarda Webmistress.","Gece WoW Forever Feral Druid."],description:"Çalışan bir kadın oyuncunun toplantılar ve dungeon koşuları arasında geliştirdiği bağımsız fan projesi."},
 en:{roles:["Project Manager by day.","Webmistress in between.","WoW Forever Feral Druid by night."],description:"An independent fan project built by a working woman between meetings, commits and dungeon runs."},
 de:{roles:["Tagsüber Projektmanagerin.","Dazwischen Webmistress.","Nachts WoW Forever Feral Druid."],description:"Ein unabhängiges Fanprojekt einer berufstätigen Gamerin, entstanden zwischen Meetings, Commits und Dungeon-Runs."}
} as const;
const usefulCopy={
 tr:{title:"Faydalı Linkler",dungeon:"Dungeon Rehberleri",raid:"Raid Rehberleri",timer:"Raid Timer",analytics:"Forever Analizleri"},
 en:{title:"Useful Links",dungeon:"Dungeon Guides",raid:"Raid Guides",timer:"Raid Timer",analytics:"Forever Analytics"},
 de:{title:"Nützliche Links",dungeon:"Dungeon-Guides",raid:"Raid-Guides",timer:"Raid Timer",analytics:"Forever-Statistiken"}
} as const;
const roleIcons=[BriefcaseBusiness,Code2,MoonStar] as const;
export default function Footer(){
  const locale=localeFromPath(usePathname()); const m=messages[locale]; const creator=creatorCopy[locale]; const useful=usefulCopy[locale];
  const wow=localizedPath(locale,"games","hub/world-of-warcraft-forever");
  const trademark={tr:"World of Warcraft, Blizzard Entertainment, Inc. şirketinin ticari markası veya tescilli ticari markasıdır. Dungeon Diaries bağımsız bir hayran sitesidir; Blizzard ile bağlantılı değildir ve Blizzard tarafından onaylanmamıştır.",en:"World of Warcraft is a trademark or registered trademark of Blizzard Entertainment, Inc. Dungeon Diaries is an independent fan site and is not affiliated with or endorsed by Blizzard.",de:"World of Warcraft ist eine Marke oder eingetragene Marke von Blizzard Entertainment, Inc. Dungeon Diaries ist eine unabhängige Fanseite und steht weder mit Blizzard in Verbindung noch wird sie von Blizzard unterstützt."}[locale];
  return <footer className="dd-footer dd-footer-compact">
    <div className="dd-footer-shell">
    <div className="dd-footer-grid">
      <div className="dd-footer-brand-column">
        <p className="dd-brand"><BrandMark className="dd-brand-icon"/>Dungeon Diaries</p>
        <p className="dd-footer-tagline">{m.tagline}</p>
        <div className="dd-footer-creator">
          <div className="dd-footer-roles">{creator.roles.map((role,i)=>{const Icon=roleIcons[i];return <p key={i}><Icon size={14} strokeWidth={1.7} aria-hidden="true"/><span>{role}</span></p>})}</div>
          <p className="dd-footer-creator-note">{creator.description}</p>
        </div>
      </div>
      <nav className="dd-footer-column" aria-label={m.explore}>
        <p className="dd-footer-heading">{m.explore}</p>
        <div className="dd-footer-links">{sections.map(s=><Link key={s} href={localizedPath(locale,s)}>{m[s]}</Link>)}<Link href={universePaths[locale]}>{universeLabels[locale][0]}</Link></div>
      </nav>
      <nav className="dd-footer-column" aria-label={useful.title}>
        <p className="dd-footer-heading">{useful.title}</p>
        <div className="dd-footer-links">
          <a href={wow+"?view=dungeon-guides#articles"}>{useful.dungeon}</a>
          <a href={wow+"?view=raid-guides#articles"}>{useful.raid}</a>
          <a href={localizedPath(locale)+"#dungeon-timer"}>{useful.timer}</a>
          <a href={wow+"?view=class-analytics#articles"}>{useful.analytics}</a>
          <a href="https://everpath.zindangunlukleri.com/" target="_blank" rel="noopener noreferrer">Everpath</a>
        </div>
      </nav>
      <nav className="dd-footer-column dd-footer-legal-column" aria-label={{tr:"Yasal Bilgiler",en:"Legal",de:"Rechtliches"}[locale]}>
        <p className="dd-footer-heading">{{tr:"Yasal Bilgiler",en:"Legal",de:"Rechtliches"}[locale]}</p>
        <div className="dd-footer-links">
          {legalSlugs.map(s=><Link key={s} href={(locale==="tr"?"":"/"+locale)+"/legal/"+s}>{legalDocuments[locale][s][0]}</Link>)}
          <button type="button" className="dd-footer-cookie-preferences" onClick={()=>window.dispatchEvent(new Event("dd-cookie-preferences"))}>{{tr:"Çerez tercihleri",en:"Cookie preferences",de:"Cookie-Einstellungen"}[locale]}</button>
        </div>
      </nav>
      <div className="dd-footer-column dd-footer-contact">
        <p className="dd-footer-heading">{m.contact}</p>
        <a className="dd-footer-email" href={"mailto:"+CONTACT_EMAIL}>{CONTACT_EMAIL}</a>
        <p className="dd-footer-follow">{m.follow}</p>
        <div className="dd-footer-social">
          <Link aria-label="Instagram" href="https://www.instagram.com/asligungorgiray/" target="_blank" rel="noopener noreferrer"><FaInstagram/></Link>
          <Link aria-label="YouTube" href="https://www.youtube.com/@gg_asli" target="_blank" rel="noopener noreferrer"><FaYoutube/></Link>
        </div>
      </div>
    </div>
    
    <div className="dd-footer-legal">
      <p>© {new Date().getFullYear()} Dungeon Diaries. {m.rights}</p>
      <p>{trademark}</p>
    </div>
    </div>
  </footer>;
}
