import RealmOverview from "./RealmOverview";
import type {Locale} from "@/lib/i18n";
export default function RealmIntro({world,locale,hub}:{world:string;locale:Locale;hub:string}){
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const info=world==="dune"?{
 heading:t("İmparatorluk ve Arrakis","The Imperium and Arrakis","Das Imperium und Arrakis"),
 intro:[t("Baharatın kontrolü, hanedanlar arasındaki güç mücadelesinin merkezindedir. Arrakis, İmparatorluğun siyasi ve ekonomik dengesinde belirleyici bir yere sahiptir.","Control of spice lies at the heart of the struggle between the great houses. Arrakis plays a decisive role in the political and economic balance of the Imperium.","Die Kontrolle über das Gewürz steht im Zentrum des Machtkampfs der Großen Häuser. Arrakis spielt eine entscheidende Rolle im politischen und wirtschaftlichen Gleichgewicht des Imperiums.")],
 facts:[
  [t("Alt tür","Genre","Genre"),t("Siyasi bilim kurgu, gezegen destanı","Political science fiction, planetary epic","Politische Science-Fiction, Planetenepos")],
  [t("Ana çatışma","Central conflict","Zentraler Konflikt"),t("Arrakis’in ve baharatın denetimi için hanedanlar, İmparator ve Fremenler arasındaki mücadele","The struggle between the great houses, the Emperor and the Fremen for control of Arrakis and its spice","Der Kampf der Großen Häuser, des Imperators und der Fremen um Arrakis und sein Gewürz")],
  [t("Güçler ve yetenekler","Powers and abilities","Kräfte und Fähigkeiten"),t("Baharatın açtığı öngörü, Bene Gesserit’in Ses’i, Mentat hesaplamaları","Visions of the future through spice, the Voice of the Bene Gesserit, Mentat computation","Vorahnung durch das Gewürz, die Stimme der Bene Gesserit, die Berechnungen der Mentaten")],
  [t("Öne çıkan dünyalar","Key worlds","Schauplätze"),"Arrakis, Caladan, Giedi Prime, Kaitain, Salusa Secundus"],
  [t("Hanedanlar ve halklar","Houses and peoples","Häuser und Völker"),t("Atreides, Harkonnen ve Corrino hanedanları, Arrakis’in yerlisi Fremenler","Houses Atreides, Harkonnen and Corrino, and the Fremen native to Arrakis","Die Häuser Atreides, Harkonnen und Corrino sowie die auf Arrakis heimischen Fremen")],
  [t("Kurumlar","Institutions","Institutionen"),t("Bene Gesserit, Uzay Loncası, CHOAM ve soylu hanedanların meclisi Landsraad","The Bene Gesserit, the Spacing Guild, CHOAM and the Landsraad, the assembly of noble houses","Bene Gesserit, Raumgilde, CHOAM und der Landsraad, die Versammlung der Adelshäuser")]]
 }:world==="star-wars"?{
 heading:t("Uzak, çok uzak bir galaksi","A galaxy far, far away","Eine weit, weit entfernte Galaxis"),
 intro:[t("Güç, Jedi ve Sith gelenekleri ile galaksinin siyasi mücadeleleri, farklı çağlarda anlatılan hikâyeleri birbirine bağlar. Bu rehber galaktik toplulukları, dünyaları ve anlatıların tarihsel sırasını keşfetmeye yardımcı olur.","The Force, the Jedi and Sith traditions, and political conflict across the galaxy connect stories set in different eras. Explore galactic factions, worlds and the order of their stories.","Die Macht, die Traditionen der Jedi und Sith sowie politische Konflikte verbinden Geschichten aus unterschiedlichen Epochen. Entdecke galaktische Gruppierungen, Welten und die Reihenfolge ihrer Geschichten.")],
 facts:[
  [t("Alt tür","Genre","Genre"),t("Uzay operası, bilim kurgu ve macera","Space opera, science fiction and adventure","Space Opera, Science-Fiction und Abenteuer")],
  [t("Ana çatışma","Central conflict","Zentraler Konflikt"),t("Jedi ile Sith’in karşıtlığı ve galaksinin yönetimi için süren savaşlar","The opposition of Jedi and Sith, and the wars over who rules the galaxy","Der Gegensatz von Jedi und Sith und die Kriege um die Herrschaft über die Galaxis")],
  [t("Güç","The Force","Die Macht"),t("Bütün canlıları birbirine bağlayan enerji. Aydınlık ve karanlık yanı vardır","An energy that connects all living things, with a light and a dark side","Eine Energie, die alles Lebendige verbindet, mit einer hellen und einer dunklen Seite")],
  [t("Öne çıkan dünyalar","Key worlds","Schauplätze"),"Tatooine, Coruscant, Naboo, Hoth, Endor, Mandalore"],
  [t("Halklar ve droidler","Peoples and droids","Völker und Droiden"),t("İnsanlar, Wookiee’ler, Twi’lek’ler, Togruta’lar, Ewok’lar ve droidler","Humans, Wookiees, Twi’leks, Togruta, Ewoks and droids","Menschen, Wookiees, Twi’leks, Togruta, Ewoks und Droiden")],
  [t("Topluluklar","Orders and factions","Orden und Gruppierungen"),t("Jedi Tarikatı, Sith, Cumhuriyet, İmparatorluk, İsyancı İttifakı ve Mandalorianlar","The Jedi Order, the Sith, the Republic, the Empire, the Rebel Alliance and the Mandalorians","Jedi-Orden, Sith, Republik, Imperium, Rebellenallianz und Mandalorianer")]]
 }:{
 heading:t("Azeroth’un tarihi ve halkları","The history and peoples of Azeroth","Die Geschichte und Völker Azeroths"),
 intro:[t("Azeroth’un tarihi, halkların, krallıkların ve büyülü güçlerin çatışmalarıyla şekillenir. Warcraft oyunları ve romanları farklı dönemlerin hikâyelerini anlatır.","Azeroth’s history is shaped by conflicts among peoples, kingdoms and magical powers. Warcraft games and novels tell stories from different eras.","Die Geschichte Azeroths wird durch Konflikte zwischen Völkern, Königreichen und magischen Mächten geprägt. Warcraft-Spiele und Romane erzählen Geschichten aus verschiedenen Epochen.")],
 facts:[[t("Tür","Genre","Genre"),t("Yüksek fantezi","High fantasy","High Fantasy")],[t("Ana dünya","Principal world","Hauptwelt"),"Azeroth"],[t("Topluluklar","Factions","Fraktionen"),t("Alliance ve Horde","Alliance and Horde","Allianz und Horde")],[t("Öne çıkan bölgeler","Key regions","Schauplätze"),"Kalimdor · Eastern Kingdoms · Northrend"]]
 };
 return <RealmOverview {...info} hub={hub} locale={locale} topics={[]} articles={[]} introOnly/>;
}
