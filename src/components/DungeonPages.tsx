import Link from "next/link";
import {redirect} from "next/navigation";
import {localizedPath,messages,type Locale} from "@/lib/i18n";
import {designText} from "@/lib/game-hubs";
import ContactForm from "@/components/ContactForm";
import TeamSection from "@/components/TeamSection";
import BrandMark from "@/components/BrandMark";
export function DungeonVideos({locale}:{locale:Locale}):never{return redirect(localizedPath(locale,"home"));}
export function DungeonAbout({locale}:{locale:Locale}){const m=messages[locale],d=designText[locale];return <div className="dd-shell"><section className="dd-page-head"><p className="dd-kicker">Dungeon Diaries</p><h1>{m.about}</h1><p>{m.tagline}</p></section><section className="dd-about-panel"><BrandMark className="dd-about-mark"/><div><h2>{d.heroTitle}</h2><p>{d.aboutBody}</p><p>{m.intro}</p><div className="dd-actions"><Link className="dd-button secondary" href={localizedPath(locale,"contact")}>{m.contact}</Link></div></div></section><section className="dd-section"><TeamSection locale={locale}/></section></div>}
export function DungeonContact({locale}:{locale:Locale}){const m=messages[locale];return <div className="dd-shell"><section className="dd-page-head"><p className="dd-kicker">Dungeon Diaries</p><h1>{m.contact}</h1><p>{m.contactIntro}</p></section><div className="dd-contact"><ContactForm locale={locale}/></div></div>}
