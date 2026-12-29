import type {Locale} from "./i18n";
type L=[tr:string,en:string,de:string];
/* Short answers to what people search for. Spoiler-free: they stay visible above the spoiler box. */
const entries:Record<string,[question:L,answer:L][]>={
 "frieren/aureole-ve-kita-haritasi":[
  [["Aureole gerçek mi?","Is Aureole real in Frieren?","Gibt es Aureole in Frieren wirklich?"],
   ["Hikâyenin dünyasında çoğu kişi Aureole’ü efsane sanır. Frieren’in ustası Flamme ise oraya ulaştığını ve ölülerin ruhlarıyla konuştuğunu yazmıştır. Serideki en güçlü kanıt bu nottur. Kahramanlar henüz oraya varmadığı için yerin kendisi gösterilmedi. Gerçek dünyada böyle bir yer yoktur, kelime Latince kökenlidir ve kutsal kişilerin başındaki ışık halesi anlamına gelir.",
    "In the story most people think Aureole is a legend. Frieren’s teacher Flamme, however, wrote that she reached it and spoke with the souls of the dead, and her notes are the strongest evidence in the series. The place itself has not been shown because the party has not arrived yet. Outside the story there is no such place. The word comes from Latin and means the halo of light around a holy figure.",
    "In der Geschichte halten die meisten Aureole für eine Legende. Frierens Lehrerin Flamme schrieb jedoch, sie habe den Ort erreicht und mit den Seelen der Toten gesprochen. Ihre Aufzeichnungen sind der stärkste Hinweis der Serie. Gezeigt wurde der Ort noch nicht, weil die Gruppe nicht angekommen ist. Außerhalb der Geschichte gibt es ihn nicht. Das Wort stammt aus dem Lateinischen und meint den Heiligenschein."]],
  [["Frieren ve Fern’in Aureole’e varması ne kadar sürer?","How long does it take Frieren and Fern to get to Aureole?","Wie lange brauchen Frieren und Fern bis Aureole?"],
   ["Seri kesin bir süre vermez. Elimizdeki tek ölçü ilk yolculuktur: Himmel’in ekibi Ende’ye giderken savaşarak ilerledi ve İblis Kral’ı yenmesi on yıl sürdü. Frieren aynı yolu Himmel’in ölümünden yaklaşık 28 yıl sonra yeniden yürümeye başlar. Yolda köylere yardım ettiği ve kışları beklediği için acele etmez.",
    "The series gives no exact time. The only measure is the first journey: Himmel’s party fought its way to Ende, and defeating the Demon King took ten years. Frieren sets out on the same road about 28 years after Himmel’s death. She is in no hurry, since she helps villages and waits out the winters along the way.",
    "Eine genaue Dauer nennt die Serie nicht. Als Maßstab bleibt nur die erste Reise: Himmels Gruppe kämpfte sich bis Ende vor, und bis zum Sieg über den Dämonenkönig vergingen zehn Jahre. Rund 28 Jahre nach Himmels Tod macht sich Frieren erneut auf diesen Weg. Eilig hat sie es nicht, denn sie hilft in Dörfern und wartet die Winter ab."]],
  [["Frieren Aureole’e ulaştı mı?","Does Frieren reach Aureole?","Erreicht Frieren Aureole?"],
   ["Hayır, Aralık 2026 itibarıyla ne animede ne mangada ulaştı. Manga Ekim 2025’ten beri arada ve 2027’de devam etmesi bekleniyor. Animenin üçüncü sezonu Ekim 2027 için duyuruldu ve Altın Diyar hikâyesini anlatacak, yani o sezonda da varış beklenmemeli.",
    "No. As of December 2026 she has reached it neither in the anime nor in the manga. The manga has been on hiatus since October 2025 and is expected to return in 2027. Season three of the anime is announced for October 2027 and will cover the Golden Land story, so do not expect the arrival there either.",
    "Nein, Stand Dezember 2026 weder im Anime noch im Manga. Der Manga pausiert seit Oktober 2025 und soll 2027 weitergehen. Die dritte Staffel des Anime ist für Oktober 2027 angekündigt und erzählt die Geschichte des Goldenen Landes. Die Ankunft ist also auch dort nicht zu erwarten."]],
  [["Ende nerede?","Where is Ende?","Wo liegt Ende?"],
   ["Kıtanın en kuzey ucunda, Kuzey Platosu’nun da ötesinde. İblis Kral’ın kalesi de buradaydı. Adı Almancada “son” demektir. Frieren için hem ilk yolculuğun bittiği hem de ikincisinin biteceği yerdir.",
    "At the northern tip of the continent, beyond even the Northern Plateau. The Demon King’s castle stood there. The name is German for “end”. For Frieren it is where the first journey finished and where the second one should.",
    "Am nördlichsten Punkt des Kontinents, noch hinter dem nördlichen Hochplateau. Dort stand auch die Burg des Dämonenkönigs. Der Name ist wörtlich zu verstehen: Für Frieren endete hier die erste Reise, und hier soll auch die zweite enden."]],
  [["Frieren’in dünyasının adı ne?","What is the world of Frieren called?","Wie heißt die Welt von Frieren?"],
   ["Seri dünyaya ya da kıtaya özel bir ad vermez. Yalnızca bölgeleri tanırız: Merkez Topraklar, Kuzey Toprakları, Kuzey Platosu ve İmparatorluk. Kişi ve yer adlarının çoğu Almanca kelimelerdir, bu yüzden hikâye Orta Avrupa’yı hatırlatır, ama gerçek bir ülkede geçmez.",
    "The series gives neither the world nor the continent a name. We only know the regions: the Central Lands, the Northern Lands, the Northern Plateau and the Empire. Most names of people and places are German words, so the setting recalls Central Europe, but the story does not take place in a real country.",
    "Weder die Welt noch der Kontinent bekommen in der Serie einen Namen. Bekannt sind nur die Regionen: die Zentralregion, die Nordlande, das nördliche Hochplateau und das Kaiserreich. Viele Namen sind deutsche Wörter, die Welt erinnert deshalb an Mitteleuropa. In einem wirklichen Land spielt die Geschichte nicht."]]],
 "black-clover/arc-midnight-sun":[
  [["Geceyarısı Güneşi’nin Gözü nedir?","What is the Eye of the Midnight Sun?","Was ist das Auge der Mitternachtssonne?"],
   ["Yonca Krallığı’na düşman gizli bir büyücü örgütüdür. Üyeleri kendi doğal güçlerinin çok üstünde büyü kullanır ve krallığa dağılmış sihirli taşları toplar. İlk sezonun yaklaşık yüz bölümü boyunca ana düşman onlardır.",
    "It is a secret group of mages hostile to the Clover Kingdom. Its members use magic far beyond their natural strength and collect magic stones scattered across the kingdom. They are the main enemy for roughly the first hundred episodes.",
    "Eine geheime Gruppe von Magiern, die dem Königreich Clover feindlich gesinnt ist. Ihre Mitglieder setzen Magie weit über ihrer natürlichen Kraft ein und sammeln magische Steine, die über das Reich verteilt sind. Etwa hundert Folgen lang sind sie der Hauptgegner."]],
  [["Üçüncü Göz kimlerden oluşur?","Who are the Third Eye?","Wer gehört zum Dritten Auge?"],
   ["Örgütün en güçlü üç üyesidir: Vetto, Fana ve Rhya. Her birinin alnında üçüncü bir göz açılabilir ve her biri birkaç kaptana denktir. Bu arkta kaptanlarla ilk kez karşılaşırlar, sonraki iki arkta ise tek tek öne çıkarlar.",
    "They are the three strongest members of the group: Vetto, Fana and Rhya. Each can open a third eye on the forehead and is a match for several captains. In this arc they meet the captains for the first time, and later arcs give each of them a larger part.",
    "Die drei stärksten Mitglieder der Gruppe: Vetto, Fana und Rhya. Jeder kann auf der Stirn ein drittes Auge öffnen und nimmt es mit mehreren Kapitänen auf. Hier treffen sie erstmals auf die Kapitäne, in späteren Handlungsbögen treten sie einzeln stärker hervor."]],
  [["Bu ark hangi bölümlerde?","Which episodes cover this arc?","In welchen Folgen läuft dieser Handlungsbogen?"],
   ["Animenin 28–39. bölümlerinde. Önce kaçırılan çocukların izi sürülür, ardından kaptanlar savaşa katılır. Hemen sonra Sualtı Tapınağı hikâyesi başlar. Örgütün amacını anlamak için bu bölümleri atlamaman iyi olur.",
    "Episodes 28 to 39 of the anime. First comes the search for the abducted children, then the captains join the fight. The Seabed Temple story follows directly. Do not skip these episodes if you want to understand what the group is after.",
    "In den Folgen 28 bis 39 des Anime. Zuerst geht es um die entführten Kinder, dann greifen die Kapitäne ein. Direkt danach beginnt die Geschichte um den Meerestempel. Wer verstehen will, was die Gruppe vorhat, sollte diese Folgen nicht überspringen."]],
  [["Yami bu arkta neden önemli?","Why is Yami important in this arc?","Warum ist Yami hier wichtig?"],
   ["Kara Boğalar’ın kaptanı ilk kez bütün gücüyle dövüşür. Karanlık büyüsü yavaştır ama ışık büyüsüne dokunabilen az sayıdaki büyüden biridir. Asta’ya da burada, sınırlarını bu savaşın ortasında aşmasını söyler.",
    "The captain of the Black Bulls fights at full strength for the first time. His dark magic is slow, but it is one of the few kinds that can touch light magic. This is also where he tells Asta to surpass his limits in the middle of the fight.",
    "Der Kapitän der Schwarzen Stiere kämpft zum ersten Mal mit voller Kraft. Seine Dunkelmagie ist langsam, gehört aber zu den wenigen Arten, die Lichtmagie berühren können. Mitten im Kampf fordert er Asta auf, seine Grenzen zu überschreiten."]]],
 "black-clover/arc-spade":[
  [["Black Clover 2. sezon kaç bölüm?","How many episodes does Black Clover season two have?","Wie viele Folgen hat die zweite Staffel von Black Clover?"],
   ["On üç. Genel sıralamada 171–183. bölümlerdir ve 3 Ekim ile 26 Aralık 2026 arasında yayımlandı. Sezon tamamlandı, yani artık ara vermeden izleyebilirsin.",
    "Thirteen. In the overall count they are episodes 171 to 183, released between 3 October and 26 December 2026. The season is complete, so you can now watch it without waiting.",
    "Dreizehn. In der Gesamtzählung sind es die Folgen 171 bis 183, erschienen zwischen dem 3. Oktober und dem 26. Dezember 2026. Die Staffel ist abgeschlossen, du kannst sie jetzt am Stück ansehen."]],
  [["Black Clover 3. sezon gelecek mi?","Will there be a season three?","Kommt eine dritte Staffel?"],
   ["Evet. 183. bölümün ardından Final Sezonu duyuruldu, ama yayın tarihi henüz açıklanmadı. Manga 1 Mayıs 2026’da 392. bölümle bitti, dolayısıyla uyarlanacak hikâyenin sonu bellidir.",
    "Yes. A Final Season was announced after episode 183, but there is no release date yet. The manga ended with chapter 392 on 1 May 2026, so the story left to adapt is complete.",
    "Ja. Nach Folge 183 wurde eine letzte Staffel angekündigt, ein Starttermin steht noch nicht fest. Der Manga endete am 1. Mai 2026 mit Kapitel 392, die Vorlage ist also abgeschlossen."]],
  [["Karanlık Üçlü kimdir?","Who are the Dark Triad?","Wer ist die Dunkle Triade?"],
   ["Maça Krallığı’nı yöneten Zogratis kardeşler: Dante, Vanica ve Zenon. Üçü de güçlü birer şeytanla sözleşme yapmıştır. Bu arkta her biri farklı bir Büyü Şövalyesi grubuyla karşılaşır.",
    "The Zogratis siblings who rule the Spade Kingdom: Dante, Vanica and Zenon. Each has a contract with a powerful devil. In this arc each of them faces a different group of Magic Knights.",
    "Die Geschwister Zogratis, die das Königreich Spade beherrschen: Dante, Vanica und Zenon. Alle drei haben einen Vertrag mit einem mächtigen Teufel. Hier trifft jeder von ihnen auf eine andere Gruppe von Magierittern."]],
  [["Mangaya nereden devam etmeli?","Where should you continue in the manga?","Wo geht es im Manga weiter?"],
   ["Sezonun son savaşı mangada yaklaşık 314–330. bölümlere karşılık gelir. Devamını okumak için 331. bölüm civarından başlayabilirsin. Emin olmak istersen birkaç bölüm geriden başla, anime bazı sahnelerin sırasını değiştirir.",
    "The last battle of the season corresponds to roughly chapters 314 to 330 of the manga. To read on, start around chapter 331. Going back a few chapters is the safe choice, because the anime changes the order of some scenes.",
    "Die letzte Schlacht der Staffel entspricht ungefähr den Kapiteln 314 bis 330 des Mangas. Weiterlesen kannst du etwa ab Kapitel 331. Sicherer ist es, ein paar Kapitel früher einzusteigen, denn der Anime stellt manche Szenen um."]]],
};
export function readerQuestions(world:string,slug:string,locale:Locale){
 const i={tr:0,en:1,de:2}[locale];
 return (entries[world+"/"+slug]??[]).map(([question,answer])=>({question:question[i],answer:answer[i]}));
}
