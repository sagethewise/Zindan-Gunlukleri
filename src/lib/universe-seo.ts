import type {Locale} from "./i18n";

const pick=(locale:Locale,tr:string,en:string,de:string)=>({tr,en,de})[locale];
type Seo={title:string;description:string};

/** Pages readers look for most get their own wording. */
const featured:Record<string,Record<Locale,Seo>>={
 "dune/spice":{
  tr:{title:"Dune’daki baharat (melanj) nedir, ne işe yarar?",description:"Melanj ömrü uzatır, gözleri maviye boyar ve uzay yolculuğunu mümkün kılar. Nasıl oluşur, nasıl toplanır, neden bu kadar değerli? Kitap ve film farklarıyla."},
  en:{title:"What is the spice in Dune? Melange explained",description:"Melange prolongs life, turns eyes blue and makes space travel possible. How it forms, how it is harvested, why it is so valuable, and book versus film."},
  de:{title:"Was ist das Gewürz in Dune? Melange erklärt",description:"Melange verlängert das Leben, färbt die Augen blau und macht Raumfahrt möglich. Wie das Gewürz entsteht, geerntet wird und warum es so wertvoll ist."}},
 "dune/stilgar":{
  tr:{title:"Stilgar kimdir? Dune’daki rolü, oyuncusu ve sonu",description:"Stilgar, Dune’da Sietch Tabr’ın naibi ve Fremenlerin deneyimli lideri. Filmde Javier Bardem oynuyor. Paul’le bağı ve Part Three’deki sonu, gizlenmiş spoiler’larla."},
  en:{title:"Who is Stilgar in Dune? Role, actor and fate",description:"Stilgar is the Naib of Sietch Tabr and a veteran Fremen leader, played by Javier Bardem. His bond with Paul and his fate in Part Three, with spoilers hidden."},
  de:{title:"Stilgar in Dune: Rolle, Schauspieler und Schicksal",description:"Stilgar ist der Naib von Sietch Tabr und ein erfahrener Anführer der Fremen, gespielt von Javier Bardem. Sein Band zu Paul und sein Schicksal in Teil 3, Spoiler verdeckt."},
 },
 "dune/vladimir-harkonnen":{
  tr:{title:"Baron Harkonnen kimdir? Nasıl uçuyor ve kim oynuyor?",description:"Dune’un kötüsü Baron Harkonnen: neden havada durduğu, Atreides ile düşmanlığı, yeğenleri ve oyuncuları. Kitap farkları ve sonu gizli spoiler kutularında."},
  en:{title:"Who is Baron Harkonnen in Dune? Why he floats, actors",description:"Baron Harkonnen, the villain of Dune: how he floats, why he hates the Atreides, his nephews and actors. Book differences and his fate are behind spoilers."},
  de:{title:"Baron Harkonnen in Dune: Warum er schwebt, Schauspieler",description:"Baron Harkonnen, der Schurke in Dune: warum er schwebt, seine Fehde mit den Atreides, Neffen und Schauspieler. Buchunterschiede und Ende als Spoiler verdeckt."},
 },
 "dune/leto-atreides":{
  tr:{title:"Dük Leto Atreides kimdir? Paul’ün babası ve oyuncusu",description:"Dük Leto neden Jessica ile evlenmedi, tuzağı bildiği hâlde neden Arrakis’e gitti? Oyuncuları, kitap ve film farkları. Sonu gizli spoiler kutusunda."},
  en:{title:"Who is Duke Leto Atreides in Dune? Role and actors",description:"Why Duke Leto never married Jessica and went to Arrakis despite the trap, who plays him and how book and film differ. His fate is behind a spoiler."},
  de:{title:"Herzog Leto Atreides in Dune: Rolle und Schauspieler",description:"Warum Herzog Leto Jessica nie heiratete und trotz der Falle nach Arrakis ging, wer ihn spielt und was Buch und Film trennt. Sein Ende ist verdeckt."},
 },
 "dune/feyd-rautha":{
  tr:{title:"Feyd-Rautha kimdir? Dune’daki rolü ve oyuncuları",description:"Baron Harkonnen’in varisi Feyd-Rautha: Austin Butler ve Sting, Rabban’dan farkı, Bene Gesserit planı ve siyah beyaz Giedi Prime. Spoiler’lar gizli."},
  en:{title:"Who is Feyd-Rautha in Dune? Role, actors and family",description:"Feyd-Rautha, heir to Baron Harkonnen: played by Austin Butler and Sting, how he differs from Rabban, the Bene Gesserit plan and more. Spoilers hidden."},
  de:{title:"Feyd-Rautha in Dune: Rolle, Schauspieler und Familie",description:"Feyd-Rautha, Erbe von Baron Harkonnen: gespielt von Austin Butler und Sting, der Unterschied zu Rabban und der Plan der Bene Gesserit. Spoiler verdeckt."},
 },
 "black-clover/character-mereoleona":{
  tr:{title:"Mereoleona Vermillion kimdir? Gücü ve büyüsü",description:"Black Clover’ın Taçsız Dişi Aslanı Mereoleona: ateş büyüsü, Mana Zone, ailesi, ilk göründüğü arklar ve seslendirenler. Hikâyesi gizli spoiler kutusunda."},
  en:{title:"Mereoleona Vermillion in Black Clover: Magic and power",description:"Mereoleona, the Uncrowned Lioness of Black Clover: fire magic, Mana Zone, family, anime appearances and voice actors. Her story is behind spoilers."},
  de:{title:"Mereoleona Vermillion in Black Clover: Magie und Stärke",description:"Mereoleona, die ungekrönte Löwin aus Black Clover: Feuermagie, Mana Zone, Familie, Auftritte im Anime und Stimmen. Ihre Geschichte ist verdeckt."},
 },
 "black-clover/character-lucifero":{
  tr:{title:"Lucifero kimdir? Black Clover’ın Şeytan Kralı",description:"Black Clover’da Lucifero: yerçekimi büyüsü, Dante ile bağı, animede hangi bölümlerde göründüğü ve gücü. Savaşın sonu gizli spoiler kutusunda."},
  en:{title:"Who is Lucifero in Black Clover? King of Devils",description:"Lucifero in Black Clover: gravity magic, his link to Dante, the episodes he appears in and how strong he is. The outcome of the battle is behind spoilers."},
  de:{title:"Lucifero in Black Clover: Der König der Teufel",description:"Lucifero in Black Clover: Schwerkraftmagie, seine Verbindung zu Dante, seine Folgen im Anime und seine Stärke. Der Ausgang des Kampfes ist verdeckt."},
 },
 "black-clover/character-yuno":{
  tr:{title:"Yuno kimdir? Black Clover’daki büyüsü ve gücü",description:"Asta’nın rakibi Yuno: rüzgâr büyüsü, dört yapraklı grimoire, Sylph, Altın Şafak ve seslendirenler. Ailesi ve ikinci grimoire’ı gizli spoiler kutusunda."},
  en:{title:"Who is Yuno in Black Clover? Magic, spirit and rank",description:"Yuno, Asta’s rival: wind magic, the four-leaf grimoire, Sylph, the Golden Dawn and voice actors. His family and second grimoire are behind spoilers."},
  de:{title:"Yuno in Black Clover: Magie, Geist und Rang",description:"Yuno, Astas Rivale: Windmagie, vierblättriges Grimoire, Sylph, Goldene Morgendämmerung und Stimmen. Familie und zweites Grimoire sind verdeckt."},
 },
 "black-clover/character-yami":{
  tr:{title:"Yami Sukehiro kimdir? Karanlık büyüsü ve gücü",description:"Kara Boğalar’ın kaptanı Yami: karanlık büyüsü, Boyut Kesiği, ki tekniği, göründüğü bölümler ve seslendirenler. Geçmişi gizli spoiler kutusunda."},
  en:{title:"Yami Sukehiro in Black Clover: Dark Magic and ki",description:"Yami, captain of the Black Bulls: Dark Magic, Dimension Slash, what ki is, his episodes and voice actors. His past and fate are behind spoilers."},
  de:{title:"Yami Sukehiro in Black Clover: Magie, Ki und Rolle",description:"Yami, Hauptmann der Schwarzen Stiere: Dunkelmagie, Dimensionsschnitt, Ki, seine Folgen im Anime und Stimmen. Seine Vergangenheit ist verdeckt."},
 },
 "black-clover/character-jack":{
  tr:{title:"Jack the Ripper kimdir? Black Clover’ın kesme büyücüsü",description:"Yeşil Peygamberdevesi kaptanı Jack: kesme büyüsü nasıl uyum sağlar, Yami ile rekabeti, göründüğü bölümler ve seslendirenler. Sonu spoiler kutusunda."},
  en:{title:"Jack the Ripper in Black Clover: Slash Magic explained",description:"Jack, captain of the Green Praying Mantises: how his Slash Magic adapts, his rivalry with Yami, his episodes and voice actors. His fate is hidden."},
  de:{title:"Jack the Ripper in Black Clover: Magie und Rolle",description:"Jack, Hauptmann der Grünen Gottesanbeterinnen: wie sich seine Schnittmagie anpasst, die Rivalität mit Yami und seine Folgen. Sein Ende ist verdeckt."},
 },
 "black-clover/character-cadi-kralicesi":{
  tr:{title:"Cadı Kraliçesi kimdir? Black Clover’da kan büyüsü",description:"Cadılar Ormanı’nın hükümdarı Cadı Kraliçesi: kan büyüsü, Kara Boğalar’ın ona neden gittiği ve göründüğü bölümler. Hikâyesi gizli spoiler kutusunda."},
  en:{title:"The Witch Queen in Black Clover: Blood Magic and role",description:"The Witch Queen, ruler of the Forest of Witches: what her Blood Magic can do, why the Black Bulls seek her out and her episodes. Spoilers hidden."},
  de:{title:"Hexenkönigin in Black Clover: Blutmagie und Rolle",description:"Die Hexenkönigin herrscht über den Hexenwald: was ihre Blutmagie kann, warum die Schwarzen Stiere sie aufsuchen und ihre Folgen. Spoiler verdeckt."},
 },
 "black-clover/character-mimosa":{
  tr:{title:"Mimosa Vermillion kimdir? Büyüsü ve ailesi",description:"Altın Şafak’ın şifacısı Mimosa: bitki büyüsü, Noelle ile akrabalığı, göründüğü bölümler ve seslendirenler. Hikâyesi gizli spoiler kutusunda."},
  en:{title:"Mimosa Vermillion in Black Clover: Magic and family",description:"Mimosa, healer of the Golden Dawn: her Plant Magic, how she is related to Noelle, her episodes and voice actors. Her story is behind spoilers."},
  de:{title:"Mimosa Vermillion in Black Clover: Magie und Familie",description:"Mimosa, Heilerin der Goldenen Morgendämmerung: Pflanzenmagie, Verwandtschaft mit Noelle, ihre Folgen und Stimmen. Ihre Geschichte ist verdeckt."},
 },
 "black-clover/character-luck":{
  tr:{title:"Luck Voltia kimdir? Black Clover’daki şimşek büyüsü",description:"Kara Boğalar’ın Neşeli Savaş Delisi Luck: şimşek büyüsü, Magna ile dostluğu, göründüğü bölümler ve seslendirenler. Geçmişi spoiler kutusunda."},
  en:{title:"Luck Voltia in Black Clover: Lightning Magic and role",description:"Luck, the Cheery Berserker of the Black Bulls: Lightning Magic, his friendship with Magna, his episodes and voice actors. His past is hidden."},
  de:{title:"Luck Voltia in Black Clover: Blitzmagie und Rolle",description:"Luck, der fröhliche Berserker der Schwarzen Stiere: Blitzmagie, Freundschaft mit Magna, seine Folgen und Stimmen. Seine Vergangenheit ist verdeckt."},
 },
 "frieren/character-serie":{
  tr:{title:"Serie kimdir? Frieren’deki en güçlü elf büyücü",description:"Frieren’de Serie: Flamme’nin ustası, Birinci Sınıf Büyücülere verdiği ödül, gücü, göründüğü bölümler ve seslendirenler. Sınav sonucu gizli."},
  en:{title:"Who is Serie in Frieren? Power, role and episodes",description:"Serie in Frieren: Flamme’s master, the spell she grants First-Class Mages, how strong she is, her episodes and voice actors. Exam results are hidden."},
  de:{title:"Serie in Frieren: Wer ist die Elfe und wie stark?",description:"Serie in Frieren: Flammes Lehrmeisterin, die Belohnung für Magier erster Klasse, ihre Stärke, ihre Folgen und Stimmen. Spoiler sind verdeckt."},
 },
 "frieren/character-edel":{
  tr:{title:"Edel kimdir? Frieren’deki zihin büyücüsü",description:"Frieren’de Edel: zihin büyüsü nasıl işler, sınavdaki ekibi, göründüğü bölümler ve üçüncü sezondaki yeri. Hikâyesi gizli spoiler kutusunda."},
  en:{title:"Who is Edel in Frieren? Mental magic explained",description:"Edel in Frieren: how her mental magic works, her exam team, her episodes and what to expect in season three. Her story is behind spoilers."},
  de:{title:"Edel in Frieren: Geistesmagie, Folgen und Rolle",description:"Edel in Frieren: wie ihre Geistesmagie wirkt, ihr Team in der Prüfung, ihre Folgen und ihr Platz in Staffel 3. Ihre Geschichte ist verdeckt."},
 },
 "frieren/character-heiter":{
  tr:{title:"Heiter kimdir? Frieren’deki rahip ve Fern",description:"Kahraman Partisi’nin rahibi Heiter: lakabı nereden gelir, Fern ile bağı, göründüğü bölümler ve seslendirenler. Sonu gizli spoiler kutusunda."},
  en:{title:"Who is Heiter in Frieren? The priest who raised Fern",description:"Heiter, priest of the Hero Party in Frieren: why he is called Corrupt Priest, his bond with Fern, his episodes and voice actors. Spoilers hidden."},
  de:{title:"Heiter in Frieren: Der Priester und Ferns Ziehvater",description:"Heiter, Priester der Heldengruppe in Frieren: woher sein Spitzname kommt, was ihn mit Fern verbindet, seine Folgen und Stimmen. Spoiler verdeckt."},
 },
 "delicious-in-dungeon/character-yaad":{
  tr:{title:"Yaad kimdir? Delicious in Dungeon’da Altın Krallık",description:"Delicious in Dungeon’da Yaad: Altın Krallık nasıl bir yer, Laios’tan ne ister, hangi bölümlerde var ve kim seslendiriyor? Sonu spoiler kutusunda."},
  en:{title:"Who is Yaad in Delicious in Dungeon? Golden Kingdom",description:"Yaad in Delicious in Dungeon: what the Golden Kingdom is like, what he wants from Laios, his episodes and voice actors. The ending is hidden."},
  de:{title:"Yaad in Delicious in Dungeon: Das Goldene Königreich",description:"Yaad in Delicious in Dungeon: wie das Goldene Königreich aussieht, was er von Laios will, seine Folgen und Stimmen. Das Ende ist verdeckt."},
 },
 "delicious-in-dungeon/character-namari":{
  tr:{title:"Namari kimdir? Laios’un ekibinden neden ayrıldı?",description:"Delicious in Dungeon’ın cüce savaşçısı Namari: ekipten neden ayrıldı, Tansu kim, hangi bölümlerde var ve kim seslendiriyor? Spoiler’lar gizli."},
  en:{title:"Namari in Delicious in Dungeon: Why did she leave?",description:"Namari, the dwarf warrior of Delicious in Dungeon: why she left Laios’s party, who Tansu is, her episodes and voice actors. Spoilers are hidden."},
  de:{title:"Namari in Delicious in Dungeon: Warum ging sie?",description:"Namari, die Zwergenkriegerin aus Delicious in Dungeon: warum sie Laios’ Gruppe verließ, wer Tansu ist, ihre Folgen und Stimmen. Spoiler verdeckt."},
 },
 "harry-potter/character-draco":{
  tr:{title:"Draco Malfoy kimdir? Oyuncuları, asası ve rolü",description:"Harry Potter’ın rakibi Draco Malfoy: Tom Felton ve Lox Pratt, asası, Harry ile neden anlaşamadığı ve kitapla film farkı. Sonu spoiler kutusunda."},
  en:{title:"Draco Malfoy: Actors, wand and role in Harry Potter",description:"Draco Malfoy in Harry Potter: Tom Felton and Lox Pratt, his wand, why he dislikes Harry and how book and film differ. His fate is behind spoilers."},
  de:{title:"Draco Malfoy: Schauspieler, Zauberstab und Rolle",description:"Draco Malfoy in Harry Potter: Tom Felton und Lox Pratt, sein Zauberstab, der Streit mit Harry und was Buch und Film trennt. Spoiler verdeckt."},
 },
 "lord-of-the-rings/character-sam":{
  tr:{title:"Samwise Gamgee kimdir? Frodo’nun yol arkadaşı Sam",description:"Yüzüklerin Efendisi’nde Sam: Sean Astin, Galadriel’in hediyesi, Frodo ile bağı ve kitapla film arasındaki farklar. Sonu gizli spoiler kutusunda."},
  en:{title:"Samwise Gamgee: Role, actor and book differences",description:"Sam in The Lord of the Rings: played by Sean Astin, Galadriel’s gift, his bond with Frodo and how book and film differ. His fate is behind spoilers."},
  de:{title:"Samweis Gamdschie: Rolle, Schauspieler, Buch und Film",description:"Sam in Der Herr der Ringe: Sean Astin, Galadriels Geschenk, die Freundschaft mit Frodo und was Buch und Film trennt. Sein Ende ist verdeckt."},
 },
 "frieren/character-aura":{
  tr:{title:"Aura kimdir? Frieren’deki Giyotin Aura ve terazisi",description:"Giyotin Aura: Yedi Yıkım Bilgesi’nden biri, İtaat Terazisi’nin nasıl çalıştığı, başsız askerleri ve göründüğü bölümler. Sonu gizli spoiler kutusunda."},
  en:{title:"Who is Aura the Guillotine in Frieren? Magic explained",description:"Aura the Guillotine, one of the Seven Sages of Destruction: how the Scales of Obedience work, her headless army and her episodes. Her fate is hidden."},
  de:{title:"Aura die Guillotine in Frieren: Magie und Folgen",description:"Aura, eine der Sieben Weisen der Zerstörung: wie die Waage des Gehorsams wirkt, ihr kopfloses Heer und ihre Folgen im Anime. Ihr Ende ist verdeckt."},
 },
 "frieren/character-iblis-krali":{
  tr:{title:"Frieren’de İblis Kral kimdir, onu kim yendi?",description:"Frieren’in İblis Kral’ı: onu kim yendi, savaş kaç yıl sürdü, kalesi nerede ve neden adı yok? Mangadaki amacı gizli spoiler kutusunda."},
  en:{title:"The Demon King in Frieren: Who defeated him?",description:"The Demon King in Frieren: who defeated him, how long the journey took, where his castle stands and why he has no name. Manga spoilers are hidden."},
  de:{title:"Dämonenkönig in Frieren: Wer hat ihn besiegt?",description:"Der Dämonenkönig in Frieren: wer ihn besiegte, wie lange die Reise dauerte, wo seine Burg steht und warum er keinen Namen hat. Mangaspoiler verdeckt."},
 },
 "frieren/aureole-ve-kita-haritasi":{
  tr:{title:"Frieren: Aureole nerede, gerçek mi? Kıta haritası",description:"Aureole nedir, Ende nerede, yolculuk ne kadar sürer ve Frieren oraya ulaştı mı? Frieren dünyasının bölgeleri ve kuzeye giden yol."},
  en:{title:"Frieren: Where is Aureole? Map, Ende and the journey",description:"What Aureole is, where Ende lies, how long the journey takes and whether Frieren gets there. The regions of Frieren’s world and the road north."},
  de:{title:"Frieren: Wo liegt Aureole? Karte, Ende und Reise",description:"Was Aureole ist, wo Ende liegt, wie lange die Reise dauert und ob Frieren ankommt. Die Regionen der Welt von Frieren und der Weg nach Norden."},
 },
 "black-clover/character-patry":{
  tr:{title:"Patry (Patolli) kimdir? Black Clover ve Licht farkı",description:"Geceyarısı Güneşi’nin Gözü’nün lideri Patry: Licht ile farkı, ışık büyüsü ve göründüğü bölümler. Gerçek kimliği gizli spoiler kutusunda."},
  en:{title:"Who is Patry (Patolli) in Black Clover? Licht explained",description:"Patry, leader of the Eye of the Midnight Sun: how he differs from Licht, his light magic and his episodes. His true identity is behind spoilers."},
  de:{title:"Patry (Patolli) in Black Clover: Wer ist Licht?",description:"Patry, Anführer des Auges der Mitternachtssonne: der Unterschied zu Licht, seine Lichtmagie und seine Folgen. Seine wahre Identität ist verdeckt."},
 },
 "black-clover/character-charmy":{
  tr:{title:"Charmy Pappitson kimdir? Black Clover’daki büyüsü",description:"Kara Boğalar’ın aşçısı Charmy: pamuk büyüsü, yaşı, Yuno’yu neden sevdiği ve öne çıktığı bölümler. Gizli gücü spoiler kutusunda."},
  en:{title:"Charmy Pappitson in Black Clover: Magic and age",description:"Charmy, the Black Bulls’ cook: Cotton Magic, her age, why she likes Yuno and her key episodes. Her hidden power is behind spoilers."},
  de:{title:"Charmy Pappitson in Black Clover: Magie und Alter",description:"Charmy, die Köchin der Schwarzen Stiere: Baumwollmagie, ihr Alter, warum sie Yuno mag und ihre wichtigsten Folgen. Ihre verborgene Kraft ist verdeckt."},
 },
 "black-clover/character-lolopechka":{
  tr:{title:"Lolopechka kimdir? Kupa Krallığı’nın kraliçesi",description:"Black Clover’da Kraliçe Lolopechka: su büyüsü, Undine, Noelle ile dostluğu ve göründüğü bölümler. Başına gelenler gizli spoiler kutusunda."},
  en:{title:"Who is Lolopechka in Black Clover? Queen of Heart",description:"Queen Lolopechka in Black Clover: water magic, the spirit Undine, her friendship with Noelle and her episodes. Her fate is behind spoilers."},
  de:{title:"Lolopechka in Black Clover: Königin von Heart",description:"Königin Lolopechka in Black Clover: Wassermagie, der Geist Undine, ihre Freundschaft mit Noelle und ihre Folgen. Ihr Schicksal ist verdeckt."},
 },
 "black-clover/character-henry":{
  tr:{title:"Henry Legolant kimdir? Black Clover’daki büyüsü",description:"Kara Boğalar’ın gizli üyesi Henry: yeniden birleştirme büyüsü, neden saklandığı ve göründüğü bölümler. Büyük anı gizli spoiler kutusunda."},
  en:{title:"Henry Legolant in Black Clover: Magic and hideout",description:"Henry, the hidden member of the Black Bulls: Recombination Magic, why he hides and which episodes he is in. His big moment is behind spoilers."},
  de:{title:"Henry Legolant in Black Clover: Magie und Haus",description:"Henry, das verborgene Mitglied der Schwarzen Stiere: Kombinationsmagie, warum er sich versteckt und seine Folgen. Sein großer Moment ist verdeckt."},
 },
 "black-clover/arc-midnight-sun":{
  tr:{title:"Geceyarısı Güneşi’nin Gözü: Black Clover 28–39",description:"Geceyarısı Güneşi’nin Gözü nedir, Üçüncü Göz kimlerden oluşur ve bu anime arkı hangi bölümlerde? Olayların akışı gizli spoiler kutusunda."},
  en:{title:"Eye of the Midnight Sun arc: Black Clover ep. 28–39",description:"What the Eye of the Midnight Sun is, who the Third Eye are and which Black Clover episodes cover the arc. The plot is behind spoilers."},
  de:{title:"Auge der Mitternachtssonne: Black Clover Folge 28–39",description:"Was das Auge der Mitternachtssonne ist, wer zum Dritten Auge gehört und in welchen Folgen von Black Clover es darum geht. Die Handlung ist verdeckt."},
 },
 "black-clover/arc-spade":{
  tr:{title:"Black Clover 2. sezon: Maça Krallığı, bölüm 171–183",description:"Black Clover 2. sezon kaç bölüm, 3. sezon gelecek mi, Karanlık Üçlü kim ve mangaya nereden devam etmeli? Olaylar gizli spoiler kutusunda."},
  en:{title:"Black Clover season 2: Spade Kingdom, ep. 171–183",description:"How many episodes season two has, whether season three is coming, who the Dark Triad are and where to continue in the manga. Plot hidden."},
  de:{title:"Black Clover Staffel 2: Spade, Folge 171–183",description:"Wie viele Folgen Staffel 2 hat, ob Staffel 3 kommt, wer die Dunkle Triade ist und wo es im Manga weitergeht. Die Handlung ist verdeckt."},
 },
};

/** Search title and description of a character page. Only the spoiler-free summary is used. */
export function characterSeo({world,slug,name,worldName,summary,locale,actor}:{world:string;slug:string;name:string;worldName:string;summary:string;locale:Locale;actor?:string}):Seo{
 const own=featured[world+"/"+slug]?.[locale];
 if(own)return own;
 const long=name+" ("+worldName+"): "+(actor?pick(locale,"Rolü, oyuncusu ve hikâyesi","Role, actor and story","Rolle, Schauspieler und Geschichte"):pick(locale,"Hikâyesi ve bağlantıları","Story and connections","Geschichte und Beziehungen"));
 const played=actor?pick(locale," Ekranda "+actor+" canlandırıyor."," Played on screen by "+actor+"."," Dargestellt von "+actor+"."):"";
 return {
  title:long.length<=60?long:name+" | "+worldName,
  description:name+": "+summary+played+" "+pick(locale,"Hikâyesi, ilişkileri ve öne çıkan ayrıntılar; spoiler’lar sen açana kadar gizli.","Story, relationships and key details, with spoilers hidden until you open them.","Geschichte, Beziehungen und wichtige Einzelheiten; Spoiler bleiben verdeckt, bis du sie öffnest."),
 };
}

/** Description of a page whose text would give the story away. */
export function spoilerSafeDescription(title:string,worldName:string,locale:Locale):string{
 return title+" · "+worldName+pick(locale,": olaylar, arka plan ve karakterler. Spoiler içeren bölümler sen açana kadar gizli kalır.",": events, background and characters. Spoiler sections stay hidden until you open them.",": Ereignisse, Hintergründe und Figuren. Abschnitte mit Spoilern bleiben verdeckt, bis du sie öffnest.");
}

/** Opening sentences of a text, whole sentences only, for a search description. */
export function leadSentences(text:string,limit=165):string{
 const parts=text.split(/(?<=\p{L}{2}[.!?])\s+(?=\p{Lu})/u);
 let out=parts[0];
 for(const part of parts.slice(1)){if(out.length>=90&&(out+" "+part).length>limit)break;out+=" "+part;}
 return out;
}

/** Hand-written search title and description of a page, where there is one. */
export function featuredSeo(world:string,slug:string,locale:Locale){return featured[world+"/"+slug]?.[locale]}
