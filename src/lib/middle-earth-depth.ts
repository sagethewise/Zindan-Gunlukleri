import type {Locale} from "./i18n";
type Localized = [string,string,string];
type Section = [Localized,Localized];
type Entry = {sections:Section[];sources:{title:string;url?:string}[]};
const entries:Record<string,Entry>={
 eregion:{sections:[
 [["Eregion ve demircilerin mirası","Eregion and the smiths' inheritance","Eregion und das Erbe der Schmiede"],["İkinci Çağ'ın 750. yılı dolaylarında kurulan Eregion, Dumanlı Dağlar'ın batısında, Khazad-dûm'a komşu bir Noldor ülkesiydi. Başlıca şehri Ost-in-Edhil, elf zanaatının ve cüce metal işçiliğinin buluştuğu bir merkezdi. Celebrimbor, Fëanor'un torunu ve Curufin'in oğluydu. Ailesinin Birinci Çağ'daki mirası hem olağanüstü ustalık hem de sahip olma arzusunun yıkıcı sonuçlarıydı. Eregion'daki dostluk ise farklı bir olasılık sunuyordu: Bilginin ve sanatın iki halk arasında paylaşılması. Gwaith-i-Mírdain adlı demirciler topluluğu bu ortamda gelişti. Eregion'un yakınındaki mithril madenleri ve cücelerin zanaatkârlığı, Güç Yüzükleri'nin yaratılacağı dünyayı anlamak açısından önemlidir.","Founded around Second Age 750, Eregion was a Noldorin realm west of the Misty Mountains, neighbouring Khazad-dûm. Its chief city, Ost-in-Edhil, became a meeting place for Elven craftsmanship and Dwarven metalworking. Celebrimbor was the son of Curufin and grandson of Fëanor. His family inherited both extraordinary skill and the destructive consequences of possessiveness. Eregion offered another possibility: knowledge and artistry shared between peoples. The guild called Gwaith-i-Mírdain flourished in this environment. Its proximity to mithril and Dwarven craftsmanship helps explain the setting in which the Rings of Power emerged.","Um 750 des Zweiten Zeitalters entstand Eregion westlich des Nebelgebirges neben Khazad-dûm. Ost-in-Edhil wurde zu einem Zentrum elfischer und zwergischer Handwerkskunst. Celebrimbor war Curufins Sohn und Fëanors Enkel. Zu seinem Erbe gehörten außerordentliches Können und die zerstörerischen Folgen des Besitzdenkens. Eregion eröffnete eine andere Möglichkeit: Wissen zwischen Völkern zu teilen. In diesem Umfeld blühte die Gemeinschaft Gwaith-i-Mírdain auf. Die Nähe zu Mithril und zwergischer Handwerkskunst erklärt den Hintergrund der Ringe der Macht."]],
 [["Annatar'ın teklifi","Annatar's offer","Annatars Angebot"],["Yaklaşık 1200 yılında Sauron, Annatar yani Armağanların Efendisi adıyla elfleri etkilemeye çalıştı. Gil-galad ve Elrond ona güvenmedi; Eregion'un demircileri ise önerdiği bilgiye açık davrandı. Sauron'un yaklaşımını güçlü kılan şey, elflerin gerçek bir arzusuna seslenmesiydi. Ölümsüz elfler, Orta Dünya'nın değişimini ve sevdikleri güzelliklerin kaybolmasını deneyimliyordu. Yüzük sanatı, bu yıpranmayı geciktirme vaadi taşıyordu. Annatar'ın sunduğu teknik bilgi gerçekti, ancak amacı karşısındakilerin özgürlüğünü korumak değildi. Bu nedenle yüzüklerin hikâyesi yalnızca aldatılma değil, iyi niyetli bir arzunun nasıl tahakküm aracına dönüştürülebileceği üzerine de okunabilir.","Around 1200 Sauron approached the Elves under the identity of Annatar, the Lord of Gifts. Gil-galad and Elrond distrusted him, but the smiths of Eregion welcomed his teaching. His persuasion answered a genuine Elven concern: immortal beings watched the lands they loved change and diminish. Ring-making promised a means to resist decay. Annatar's technical knowledge was real, but preserving the independence of his pupils was not his purpose. The episode is therefore about more than deception; it also explores how a seemingly generous offer can convert a legitimate desire into an instrument of domination.","Um 1200 suchte Sauron als Annatar, Herr der Geschenke, die Elben zu beeinflussen. Gil-galad und Elrond misstrauten ihm, Eregions Schmiede nahmen sein Wissen an. Sein Angebot sprach eine wirkliche Sorge der unsterblichen Elben an: Die geliebte Welt veränderte sich und verlor an Schönheit. Die Ringkunst versprach, dem Verfall entgegenzuwirken. Annatars Wissen war echt, doch die Freiheit seiner Schüler war nicht sein Ziel. Die Geschichte zeigt, wie ein berechtigter Wunsch zum Werkzeug der Herrschaft werden kann."]],
 [["Üç Yüzük ve Tek Yüzük","The Three and the One","Die Drei und der Eine"],["Celebrimbor'un 1590'da tamamladığı Üçler, Sauron'un doğrudan elinden çıkmadı. Nenya su ve elmasla, Narya ateş ve yakutla, Vilya hava ve safirle ilişkilendirilir. Nenya Galadriel'e ulaştı; Narya daha sonra Círdan tarafından Gandalf'a verildi, Vilya ise Gil-galad'dan Elrond'a geçti. Bunların değeri yalnızca savaş gücü değildi: korunma, iyileştirme ve direnme temalarıyla bağlantılıydılar. Sauron yaklaşık 1600'de Orodruin'de Tek Yüzük'ü yaptığında elfler onun niyetini fark etti ve yüzüklerini çıkardı. Üçler doğrudan Sauron tarafından yapılmamış olsa da aynı sanatın ilkelerine bağlı olduklarından Tek Yüzük'ün egemenliğinden bağımsız değildi.","The Three, completed by Celebrimbor in 1590, were not made directly by Sauron. Nenya is associated with water and adamant, Narya with fire and ruby, Vilya with air and sapphire. Nenya passed to Galadriel; Círdan later gave Narya to Gandalf, while Vilya passed from Gil-galad to Elrond. Their significance was not simply military: they are connected with preservation, healing and resistance. When Sauron made the One in Orodruin around 1600, the Elves recognised his purpose and removed their rings. Although he had not made the Three himself, their underlying craft left them subject to the One.","Die Drei, die Celebrimbor 1590 vollendete, waren nicht unmittelbar von Sauron geschaffen worden. Nenya steht für Wasser und Adamant, Narya für Feuer und Rubin, Vilya für Luft und Saphir. Nenya gelangte zu Galadriel, Narya später von Círdan zu Gandalf und Vilya von Gil-galad zu Elrond. Ihre Bedeutung lag auch in Bewahrung, Heilung und Widerstand. Als Sauron um 1600 den Einen im Orodruin schuf, erkannten die Elben seinen Plan und legten ihre Ringe ab. Auch die Drei unterlagen aufgrund ihrer gemeinsamen Ringkunst der Macht des Einen."]],
 [["Eregion'un yıkılışı ve Üçüncü Çağ","The fall of Eregion and the Third Age","Eregions Untergang und das Dritte Zeitalter"],["İkinci Çağ 1693'te savaş başladı ve Üçler saklandı. 1697'de Eregion yıkıldı, Celebrimbor öldürüldü. Elrond'un çekilmesi Ayrıkvadi'nin kuruluşuyla bağlantılıdır. Ancak Eregion'un etkisi bu yenilgiyle bitmedi. Üçüncü Çağ boyunca Elrond ve Galadriel'in ülkeleri geçmişin güzelliklerini koruyan sığınaklara dönüştü. Frodo'nun görevi başarılı olursa bu korumanın da sona ereceğini Galadriel biliyordu. Onun seçimi, Eregion'un ilk arzusunu tersine çevirir: Sevdiği dünyanın değişmesine izin vermek, onu zorla dondurmaktan daha önemlidir. Tek Yüzük'ün yok edilmesi bu yüzden elfler için hem kurtuluş hem de kayıptır.","War began in 1693 and the Three were hidden. Eregion fell in 1697 and Celebrimbor was killed. Elrond's retreat is connected with the foundation of Rivendell. Yet the legacy continued through the Third Age, when Elrond and Galadriel's realms offered refuges preserving older beauty. Galadriel understood that Frodo's success would also end that preservation. Her choice reverses Eregion's original temptation: allowing a beloved world to change matters more than freezing it by force. The destruction of the One therefore brings the Elves both liberation and loss.","1693 begann der Krieg, und die Drei wurden verborgen. 1697 fiel Eregion, Celebrimbor wurde getötet. Elronds Rückzug führte zur Gründung Bruchtals. Das Erbe blieb im Dritten Zeitalter in den Zufluchtsorten Elronds und Galadriels lebendig. Galadriel wusste, dass Frodos Erfolg auch das Ende dieser Bewahrung bedeuten würde. Ihre Entscheidung kehrt Eregions ursprüngliche Versuchung um: Eine geliebte Welt verändern zu lassen ist wichtiger, als sie gewaltsam festzuhalten. Die Vernichtung des Einen bedeutet für die Elben Befreiung und Verlust."]],
 [["Kitaplar ve ekran uyarlaması","Books and screen adaptation","Bücher und Bildschirmadaption"],["The Rings of Power dizisi, İkinci Çağ'ın uzun tarihini dramatik bir anlatıya sıkıştırır. Tolkien'in Ek B kronolojisinde Eregion'un kuruluşu, Annatar'ın gelişi, yüzüklerin dövülmesi ve Númenor'un sonu arasında yüzyıllar vardır. Dizinin sıralaması ve karakter karşılaşmaları bu metinsel kronolojiyle birebir aynı değildir. Bu nedenle dizi sahnelerini Tolkien'in kitaplarındaki tarihlerin kanıtı olarak kullanmamak gerekir. Eregion'u metin merkezli okumak için Silmarillion'un son bölümüyle başlayıp Bitmemiş Öyküler'deki Galadriel ve Celeborn anlatılarına, ardından Ek B'ye geçmek daha yararlıdır.","The Rings of Power television series compresses the long Second Age into a dramatic narrative. Tolkien's Appendix B separates Eregion's foundation, Annatar's arrival, the forging and Númenor's fall by centuries. The adaptation's ordering and meetings do not exactly reproduce that chronology. Screen scenes should therefore not be treated as evidence for textual dates. For a book-based reading, begin with the final section of The Silmarillion, continue with the Galadriel and Celeborn material in Unfinished Tales, and consult Appendix B.","Die Serie The Rings of Power verdichtet das lange Zweite Zeitalter zu einer dramatischen Handlung. In Tolkiens Anhang B liegen zwischen Eregions Gründung, Annatars Ankunft, der Ringschmiedekunst und Númenors Untergang Jahrhunderte. Reihenfolge und Begegnungen der Adaption entsprechen nicht genau dieser Chronologie. Serienszenen sind daher keine Belege für Buchdaten. Für die Lektüre empfehlen sich der Schlussteil des Silmarillions, die Texte über Galadriel und Celeborn in Nachrichten aus Mittelerde und Anhang B."]]
 ],sources:[{title:"J. R. R. Tolkien — The Silmarillion: Of the Rings of Power and the Third Age"},{title:"The Lord of the Rings — Appendix B; The Mirror of Galadriel"},{title:"Unfinished Tales — The History of Galadriel and Celeborn"},{title:"Tolkien Gateway — Eregion",url:"https://tolkiengateway.net/wiki/Eregion"},{title:"Tolkien Gateway — Three Rings",url:"https://tolkiengateway.net/wiki/Three_Rings"}]},
 numenor:{sections:[
 [["Deniz krallığının kökeni","Origins of the island kingdom","Ursprung des Inselreichs"],["Morgoth'a karşı savaşan Edain, Birinci Çağ'ın ardından denizin ortasındaki Númenor adasına yerleşti. İlk kral Elros, Elrond'un kardeşiydi. İki kardeşin farklı kaderleri Tolkien'in insan ve elf anlayışını bir araya getirir: Elros ölümlülüğü seçti, Elrond elflerin kaderini. Númenórlular uzun ömürlüydü fakat ölümsüz değildi. Ada, denizcilik, öğrenim ve Orta Dünya ile kurulan ilişkiler sayesinde güçlendi. Başlangıçtaki dostluk ve yardım zaman içinde imparatorluk kurma arzusuna dönüştü. Bu değişim, çöküşün yalnızca Sauron'un gelişiyle başlamadığını gösterir.","After the First Age, the Edain who fought against Morgoth settled on Númenor. Their first king, Elros, was Elrond's brother. Elros chose mortality while Elrond shared the fate of the Elves. Númenóreans lived long lives but were not immortal. Seafaring, learning and relationships with Middle-earth brought prosperity. Early friendship gradually gave way to imperial ambition. The island's decline thus began before Sauron's arrival.","Nach dem Ersten Zeitalter besiedelten die Edain, die gegen Morgoth gekämpft hatten, Númenor. Ihr erster König Elros war Elronds Bruder. Elros wählte die Sterblichkeit, Elrond das Schicksal der Elben. Die Númenórer waren langlebig, aber nicht unsterblich. Seefahrt, Wissen und Beziehungen zu Mittelerde brachten Wohlstand. Aus Freundschaft entstand allmählich imperialer Ehrgeiz. Der Niedergang begann daher schon vor Saurons Ankunft."]],
 [["Ölüm korkusu ve iki topluluk","Fear of death and two communities","Todesfurcht und zwei Gemeinschaften"],["Valar'ın yasağı Númenórluların Aman'a ulaşmak için batıya yelken açmasını engelliyordu. Ölümsüz Topraklar'da bulunmak insanlara ölümsüzlük kazandırmazdı; buna rağmen artan ölüm korkusu yasağın bir haksızlık olarak yorumlanmasına yol açtı. Krala bağlı olanlar ile elflerle eski dostluğu koruyan Sadıklar arasında ayrım belirginleşti. Sadıklar arasında Andúnië lordlarının ailesi bulunuyordu. Elendil'in babası Amandil bu geleneği temsil ediyordu. İki topluluk arasındaki gerilim, dil, inanç ve siyasi sadakat alanlarında da görüldü.","The Ban of the Valar prevented Númenóreans from sailing west to reach Aman. Living in the Undying Lands would not grant a mortal immortality, yet growing fear of death made the prohibition seem unjust to many. A division emerged between the King's Men and the Faithful, who maintained the old friendship with the Elves. The family of the Lords of Andúnië belonged to the Faithful; Elendil's father Amandil represented that tradition. Their differences also concerned language, belief and political loyalty.","Das Verbot der Valar untersagte den Númenórern die Fahrt nach Westen bis Aman. Ein Aufenthalt in den Unsterblichen Landen machte Sterbliche nicht unsterblich. Dennoch erschien das Verbot vielen angesichts wachsender Todesfurcht als Unrecht. Königstreue und Getreue, die die alte Freundschaft mit den Elben bewahrten, trennten sich zunehmend. Zu den Getreuen gehörte das Haus der Herren von Andúnië, vertreten durch Amandil, Elendils Vater. Die Spannungen betrafen auch Sprache, Glauben und politische Loyalität."]],
 [["Sauron'un gelişi ve büyük sefer","Sauron's arrival and the Great Armament","Saurons Ankunft und die große Flotte"],["Ar-Pharazôn'un askeri üstünlüğü karşısında Sauron teslim oldu ve Númenor'a götürüldü. Ancak esaretini siyasi nüfuza çevirdi. Kralın ölüm korkusunu besledi, Melkor'a tapınmayı teşvik etti ve Aman'a saldırıyı bir kurtuluş yolu gibi sundu. 3319'da büyük filo Batı'ya ulaştı. Ilúvatar'ın müdahalesiyle Númenor sular altında kaldı ve dünyanın yapısı değişti. Sauron bedenini kaybetti fakat ruhu Orta Dünya'ya döndü. Akallabêth, iktidarın en büyük görünen zaferinin kendi yıkımını hazırlayabileceğini anlatır.","Faced with Ar-Pharazôn's military superiority, Sauron surrendered and was taken to Númenor. He converted captivity into political influence, exploited the king's fear of death, promoted the worship of Melkor and presented an assault on Aman as salvation. In 3319 the fleet reached the West. Through Ilúvatar's intervention Númenor sank and the shape of the world changed. Sauron lost his body but his spirit returned to Middle-earth. The Akallabêth explores how apparent triumph can prepare the downfall of power itself.","Angesichts der militärischen Übermacht Ar-Pharazôns ergab sich Sauron und wurde nach Númenor gebracht. Er verwandelte seine Gefangenschaft in politischen Einfluss, nährte die Todesangst des Königs, förderte den Melkor-Kult und stellte einen Angriff auf Aman als Rettung dar. 3319 erreichte die Flotte den Westen. Durch Ilúvatars Eingreifen versank Númenor, und die Gestalt der Welt veränderte sich. Sauron verlor seinen Körper, sein Geist kehrte nach Mittelerde zurück. Die Akallabêth zeigt, wie ein scheinbarer Triumph den eigenen Untergang vorbereiten kann."]],
 [["Sürgündeki krallıklar ve Aragorn","Kingdoms in exile and Aragorn","Exilreiche und Aragorn"],["Elendil ve oğulları Isildur ile Anárion, felaketten dokuz gemiyle kurtulanların başındaydı. Orta Dünya'da Arnor ve Gondor'un kuruluşu, Númenor tarihini yeni bir coğrafyada sürdürdü. Ak Ağaç'ın soyu da bu mirasın görünür işaretlerinden biridir. Isildur'un Nimloth'tan kurtardığı meyve, ağacın soyunun felaketten sonra devam etmesini sağladı. Aragorn'un Üçüncü Çağ'ın sonunda kral oluşu yalnızca bir taç giyme sahnesi değildir: Kuzey ve güney krallıklarının yeniden birleşmesini, geçmişin başarısızlıklarından sonra iktidarın başka türlü kullanılabileceği fikrini temsil eder. Bu bağlantı için Akallabêth ile Kralın Dönüşü'nün A Eki birlikte okunabilir.","Elendil and his sons Isildur and Anárion led the survivors who escaped on nine ships. The foundation of Arnor and Gondor continued Númenor's history in Middle-earth. The lineage of the White Tree is a visible sign of this inheritance. The fruit Isildur saved from Nimloth allowed that lineage to survive. Aragorn's coronation at the end of the Third Age is more than a ceremony: it represents the reunification of the northern and southern kingdoms and the possibility of exercising power differently after earlier failures. Read the Akallabêth alongside Appendix A of The Lord of the Rings.","Elendil und seine Söhne Isildur und Anárion führten die Überlebenden an, die auf neun Schiffen entkamen. Die Gründung Arnors und Gondors setzte Númenors Geschichte in Mittelerde fort. Die Abstammung des Weißen Baumes ist ein sichtbares Zeichen dieses Erbes. Isildurs gerettete Frucht von Nimloth bewahrte diese Linie. Aragorns Krönung am Ende des Dritten Zeitalters bedeutet mehr als eine Zeremonie: Sie steht für die Wiedervereinigung der Reiche und die Möglichkeit eines anderen Umgangs mit Macht. Dazu lassen sich die Akallabêth und Anhang A des Herrn der Ringe gemeinsam lesen."]]
 ],sources:[{title:"The Silmarillion — Akallabêth"},{title:"The Lord of the Rings — Appendices A and B"},{title:"The Fall of Númenor — edited by Brian Sibley"},{title:"Tolkien Gateway — Downfall of Númenor",url:"https://tolkiengateway.net/wiki/Downfall_of_N%C3%BAmenor"}]}
};
Object.assign(entries, {
  "ainulindale": {
    "sections": [
      [
        [
          "Ilúvatar ve Ainur",
          "Ilúvatar and the Ainur",
          "Ilúvatar und die Ainur"
        ],
        [
          "Ainur, Eru Ilúvatar'ın düşüncesinden doğan ruhsal varlıklardır. Her biri yaratının farklı bir yönünü kavrar. Ortak müzik, bu parçaların birbirini tamamlamasını sağlar. Tolkien burada yaratılışı bir savaşla değil, farklı seslerin uyumuyla başlatır.",
          "The Ainur arise from Eru Ilúvatar's thought, each understanding a different aspect of creation. Their shared music brings these aspects together. Tolkien begins creation with harmony rather than warfare.",
          "Die Ainur entstehen aus Eru Ilúvatars Gedanken und erfassen unterschiedliche Aspekte der Schöpfung. Ihre gemeinsame Musik verbindet diese Aspekte. Tolkien beginnt die Schöpfung mit Harmonie statt Krieg."
        ]
      ],
      [
        [
          "Melkor'un uyumsuzluğu",
          "Melkor's discord",
          "Melkors Missklang"
        ],
        [
          "Melkor kendi temasını diğerlerine dayatmaya çalışır. Ilúvatar yeni temalar ortaya koyar; uyumsuzluk bütünü yok edemez. Melkor'un bağımsız yaşam yaratamaması, daha sonra Morgoth olarak girişeceği bozma ve köleleştirme çabalarının temel sınırıdır.",
          "Melkor tries to impose his own theme. Ilúvatar introduces further themes and discord cannot destroy the whole. Melkor's inability to create independent life limits his later efforts as Morgoth to corrupt and enslave.",
          "Melkor versucht sein eigenes Thema durchzusetzen. Ilúvatar setzt weitere Themen dagegen; der Missklang zerstört das Ganze nicht. Melkors Unfähigkeit, selbständiges Leben zu erschaffen, begrenzt sein späteres Wirken als Morgoth."
        ]
      ],
      [
        [
          "Eä, Arda ve Valar",
          "Eä, Arda and the Valar",
          "Eä, Arda und die Valar"
        ],
        [
          "Müziğin ardından Ainur dünyayı bir görüntü olarak görür. Eru Eä'yı var eder; bazı Ainur evrene girerek Arda'yı biçimlendirir. Eä bütün yaratılmış evreni, Arda ise onun içindeki dünyayı ifade eder. Valar ve Maiar arasındaki ayrım Valaquenta'da açıklanır; Gandalf ve Sauron da Maiar arasındadır.",
          "After the music the Ainur see a vision of the world. Eru brings Eä into existence, and some Ainur enter to shape Arda. Eä is the created universe, Arda the world within it. The Valaquenta distinguishes Valar and Maiar; Gandalf and Sauron belong to the latter.",
          "Nach der Musik sehen die Ainur eine Vision der Welt. Eru erschafft Eä; einige Ainur treten ein und gestalten Arda. Eä ist das Universum, Arda die Welt darin. Die Valaquenta unterscheidet Valar und Maiar; Gandalf und Sauron gehören zu Letzteren."
        ]
      ],
      [
        [
          "Ölümlülük ve özgür irade",
          "Mortality and free will",
          "Sterblichkeit und freier Wille"
        ],
        [
          "Elflerin kaderi Arda'ya bağlıyken insanların ölümden sonraki kaderi bilinmez. Aulë'nin cüceleri biçimlendirmesi ve Eru'nun onlara bağımsız yaşam vermesi, yaratma ile kontrol arasındaki farkı görünür kılar. Bu tema Númenor'un ölüm korkusundan Tek Yüzük'ün tahakkümüne kadar uzanır.",
          "Elves are bound to Arda, while the destiny of Men beyond death remains unknown. Aulë shapes the Dwarves, but Eru grants them independent life. The distinction between creation and control echoes from Númenor's fear of death to the domination of the One Ring.",
          "Elben sind an Arda gebunden, während das Schicksal der Menschen nach dem Tod unbekannt bleibt. Aulë formt die Zwerge, Eru schenkt ihnen selbständiges Leben. Der Unterschied zwischen Schöpfung und Kontrolle reicht von Númenors Todesfurcht bis zur Herrschaft des Einen Rings."
        ]
      ]
    ],
    "sources": [
      {
        "title": "The Silmarillion — Ainulindalë; Valaquenta; Of Aulë and Yavanna"
      }
    ]
  },
  "silmarils": {
    "sections": [
      [
        [
          "İki Ağaç'ın ışığı",
          "Light of the Two Trees",
          "Das Licht der Zwei Bäume"
        ],
        [
          "Telperion ve Laurelin, Güneş ve Ay'dan önce Valinor'u aydınlatır. Fëanor onların gümüş ve altın ışığını üç Silmaril'de saklar. Varda'nın kutsadığı bu taşlar, yeniden elde edilemeyen güzelliğin taşıyıcısıdır.",
          "Telperion and Laurelin illuminate Valinor before the Sun and Moon. Fëanor preserves their silver and golden light in three Silmarils, hallowed by Varda and containing an irreplaceable beauty.",
          "Telperion und Laurelin erhellen Valinor vor Sonne und Mond. Fëanor bewahrt ihr silbernes und goldenes Licht in drei von Varda geheiligten Silmaril, die unwiederbringliche Schönheit enthalten."
        ]
      ],
      [
        [
          "Yemin ve sürgün",
          "Oath and exile",
          "Eid und Verbannung"
        ],
        [
          "Melkor ve Ungoliant ağaçları yok eder; Finwë öldürülür ve taşlar çalınır. Fëanor ve oğulları onları geri alma yemini eder. Bu yemin Noldor'un sürgününü ve akraba kıyımlarını besler; bir sanat eserine duyulan sevgi başkalarının hayatını hiçe sayan bir sahiplenmeye dönüşür.",
          "Melkor and Ungoliant destroy the Trees; Finwë is killed and the jewels stolen. Fëanor and his sons swear to recover them. The oath fuels exile and kinslayings, turning love of artistry into possessiveness at the expense of others.",
          "Melkor und Ungoliant vernichten die Bäume; Finwë wird getötet und die Steine gestohlen. Fëanor und seine Söhne schwören ihre Rückgewinnung. Der Eid führt zu Verbannung und Sippenmorden; Kunstliebe wird zum Besitzanspruch auf Kosten anderer."
        ]
      ],
      [
        [
          "Üç taşın kaderi",
          "The fate of the three jewels",
          "Das Schicksal der drei Steine"
        ],
        [
          "Beren ve Lúthien bir taşı Morgoth'un tacından alır. Elwing ve Eärendil üzerinden bu Silmaril gökteki yıldızla ilişkilendirilir. Morgoth'un yenilgisinden sonra Maedhros ile Maglor kalan taşları alır; biri ateşli bir yarığa, diğeri denize gider. Böylece ışık gök, toprak ve suya dağılır.",
          "Beren and Lúthien recover one jewel from Morgoth's crown. Through Elwing and Eärendil it becomes associated with the star in the sky. After Morgoth's defeat Maedhros and Maglor take the remaining jewels; one ends in a fiery chasm, the other in the sea.",
          "Beren und Lúthien gewinnen einen Stein aus Morgoths Krone. Über Elwing und Eärendil wird er mit dem Stern am Himmel verbunden. Nach Morgoths Niederlage nehmen Maedhros und Maglor die übrigen Steine; einer gelangt in einen Feuerschlund, der andere ins Meer."
        ]
      ],
      [
        [
          "Galadriel'in şişesi",
          "Galadriel's phial",
          "Galadriels Phiole"
        ],
        [
          "Galadriel'in Frodo'ya verdiği şişede Silmaril'in kendisi değil, Eärendil'in yıldızının çeşmesinde yansıyan ışığı bulunur. Cirith Ungol'da bu armağan karanlığa karşı kullanılır. Fëanor'un sakladığı ışığın Galadriel tarafından paylaşılması, eski çağların hikâyesini hobbitlerin yolculuğuna bağlayan anlamlı bir karşıtlıktır.",
          "Galadriel's phial contains not the Silmaril itself but the light of Eärendil's star reflected in her fountain. It helps against darkness in Cirith Ungol. The contrast between Fëanor's hoarding and Galadriel's sharing connects ancient legend to the hobbits' journey.",
          "Galadriels Phiole enthält nicht den Silmaril selbst, sondern das im Brunnen gespiegelte Licht von Eärendils Stern. Es hilft gegen die Dunkelheit in Cirith Ungol. Fëanors Festhalten und Galadriels Teilen verbinden die alte Legende mit der Reise der Hobbits."
        ]
      ]
    ],
    "sources": [
      {
        "title": "The Silmarillion — Of the Silmarils; Of the Darkening of Valinor; Of the Voyage of Eärendil; The Lord of the Rings — Farewell to Lórien"
      }
    ]
  },
  "beren-luthien": {
    "sections": [
      [
        [
          "Doriath ve Thingol'un şartı",
          "Doriath and Thingol's demand",
          "Doriath und Thingols Forderung"
        ],
        [
          "Ölümlü Beren, Doriath'ta Thingol ve Melian'ın kızı Lúthien'le karşılaşır. Thingol evliliğe karşı çıkarak Morgoth'un tacından bir Silmaril ister. Bu imkânsız görünen görev Doriath'ın kaderini Fëanor'un yeminine bağlar.",
          "Mortal Beren meets Lúthien, daughter of Thingol and Melian, in Doriath. Thingol opposes their marriage and demands a Silmaril from Morgoth's crown. This seemingly impossible task ties Doriath to Fëanor's oath.",
          "Der sterbliche Beren trifft Lúthien, die Tochter Thingols und Melians, in Doriath. Thingol fordert einen Silmaril aus Morgoths Krone. Die scheinbar unmögliche Aufgabe verbindet Doriath mit Fëanors Eid."
        ]
      ],
      [
        [
          "Finrod ve Huan",
          "Finrod and Huan",
          "Finrod und Huan"
        ],
        [
          "Finrod Felagund eski bir sözünü yerine getirerek Beren'e yardım eder ve Sauron'un esaretinde onu korurken ölür. Lúthien ise Huan'ın yardımıyla kaleye ulaşır ve Beren'i kurtarır. Bu anlatıda verilen söz ve kişisel cesaret, askeri üstünlükten daha önemli hale gelir.",
          "Finrod Felagund honours an old promise, helps Beren and dies protecting him in Sauron's captivity. Lúthien reaches the fortress with Huan's help and frees Beren. Promises and individual courage prove more important than military superiority.",
          "Finrod Felagund erfüllt ein altes Versprechen und stirbt in Saurons Gefangenschaft beim Schutz Berens. Lúthien erreicht mit Huan die Festung und befreit Beren. Versprechen und persönlicher Mut wiegen schwerer als militärische Überlegenheit."
        ]
      ],
      [
        [
          "Angband ve ölümün bedeli",
          "Angband and mortality",
          "Angband und Sterblichkeit"
        ],
        [
          "Lúthien Morgoth'u uyutur; Beren taçtan bir Silmaril keser. Carcharoth taşı Beren'in eliyle birlikte yutar. Sonraki avda Beren ölümcül yaralanır. Lúthien'in Mandos karşısındaki yakarışı yeniden birleşmelerine yol açar; Lúthien ölümlülüğü kabul eder. Bu tercih Númenor'un ölümsüzlük arzusuna güçlü bir karşıtlık oluşturur.",
          "Lúthien puts Morgoth to sleep and Beren cuts a Silmaril from his crown. Carcharoth swallows it with Beren's hand. Beren is mortally wounded in the ensuing hunt. Lúthien's appeal to Mandos enables their reunion at the cost of her immortality, contrasting with Númenor's desire for eternal life.",
          "Lúthien versetzt Morgoth in Schlaf, Beren löst einen Silmaril aus der Krone. Carcharoth verschlingt ihn mit Berens Hand. Bei der Jagd wird Beren tödlich verwundet. Lúthiens Bitte vor Mandos ermöglicht ihre Wiedervereinigung um den Preis ihrer Unsterblichkeit, im Gegensatz zu Númenors Wunsch nach ewigem Leben."
        ]
      ],
      [
        [
          "Aragorn ve Arwen",
          "Aragorn and Arwen",
          "Aragorn und Arwen"
        ],
        [
          "Elrond, Beren ve Lúthien'in soyundandır. Aragorn ile Arwen'in ilişkisi bu eski hikâyeyi yeniden yorumlar. 2017 tarihli Beren ile Lúthien kitabı farklı taslakları sunarken Silmarillion olayların daha bütünlüklü anlatımını verir. Taslak farklılıkları tek bir kesin kronoloji olarak okunmamalıdır.",
          "Elrond descends from Beren and Lúthien. Aragorn and Arwen reinterpret that ancient tale. The 2017 Beren and Lúthien presents different drafts, while The Silmarillion gives a more continuous account. Variants should not be forced into one definitive chronology.",
          "Elrond stammt von Beren und Lúthien ab. Aragorn und Arwen deuten die alte Geschichte neu. Beren und Lúthien von 2017 bietet verschiedene Entwürfe, das Silmarillion eine zusammenhängendere Erzählung. Varianten ergeben keine einheitliche endgültige Chronologie."
        ]
      ]
    ],
    "sources": [
      {
        "title": "The Silmarillion — Of Beren and Lúthien; Beren and Lúthien (2017); The Lord of the Rings — Appendix A"
      }
    ]
  },
  "ring": {
    "sections": [
      [
        [
          "Yüzüğün amacı",
          "Purpose of the Ring",
          "Der Zweck des Rings"
        ],
        [
          "Sauron Tek Yüzük'ü Orodruin'de diğer yüzüklere hükmetmek amacıyla yapar ve kudretinin önemli bölümünü ona bağlar. Bu nedenle yüzük bir güç artırıcı nesneden çok, başka iradeleri yönetme aracıdır. Elflerin koruma amacıyla kullandığı Üçler ile Sauron'un amacı birbirine karşıttır.",
          "Sauron makes the One in Orodruin to rule the other rings and invests much of his power in it. Rather than merely enhancing strength, it controls other wills. The Elves' preservation through the Three contrasts with his domination.",
          "Sauron schmiedet den Einen im Orodruin, um die übrigen Ringe zu beherrschen, und bindet viel seiner Macht daran. Er dient der Kontrolle anderer Willen. Die Bewahrung durch die Drei steht seiner Herrschaft gegenüber."
        ]
      ],
      [
        [
          "Taşıyıcılar ve cazibe",
          "Bearers and temptation",
          "Träger und Versuchung"
        ],
        [
          "Gollum'un uzun süreli sahipliği, Bilbo'nun yüzüğü bırakmakta zorlanması ve Frodo'nun ağırlaşan yükü farklı etki örnekleridir. Boromir Gondor'u kurtarmayı düşler, Gandalf ve Galadriel kendi kudretlerinin yüzükle birleşmesinden korkar. İyi niyet tek başına koruma sağlamaz.",
          "Gollum's long possession, Bilbo's reluctance to surrender the Ring and Frodo's growing burden illustrate different effects. Boromir imagines saving Gondor; Gandalf and Galadriel fear combining it with their own power. Good intentions alone offer no protection.",
          "Gollums langer Besitz, Bilbos Schwierigkeiten beim Verzicht und Frodos wachsende Last zeigen unterschiedliche Wirkungen. Boromir will Gondor retten; Gandalf und Galadriel fürchten die Verbindung mit ihrer eigenen Macht. Gute Absichten bieten keinen Schutz."
        ]
      ],
      [
        [
          "Isildur'dan Frodo'ya",
          "From Isildur to Frodo",
          "Von Isildur zu Frodo"
        ],
        [
          "Son İttifak'ın zaferinden sonra Isildur yüzüğü alır. Ferah Çayırlar'da kaybolan yüzüğü Déagol bulur, ardından Sméagol ele geçirir. Yüzyıllar sonra Bilbo onu bulur ve Frodo'ya bırakır. Böylece İkinci Çağ'ın siyasi mirası Shire'ın gündelik hayatına girer.",
          "After the Last Alliance defeats Sauron, Isildur takes the Ring. Lost at the Gladden Fields, it is found by Déagol and taken by Sméagol. Centuries later Bilbo discovers it and leaves it to Frodo, bringing the Second Age's political legacy into ordinary life in the Shire.",
          "Nach dem Sieg des Letzten Bündnisses nimmt Isildur den Ring. Auf den Schwertelfeldern verloren, wird er von Déagol gefunden und von Sméagol genommen. Jahrhunderte später findet Bilbo ihn und hinterlässt ihn Frodo. Das politische Erbe des Zweiten Zeitalters erreicht den Alltag des Auenlands."
        ]
      ],
      [
        [
          "Merhamet ve son karar",
          "Mercy and the final choice",
          "Barmherzigkeit und die letzte Entscheidung"
        ],
        [
          "Hüküm Dağı'nda Frodo yüzüğü yok etmeyi başaramaz. Gollum yüzüğü ele geçirip düşer. Bilbo ile Frodo'nun geçmişte gösterdiği merhamet bu sonucu mümkün kılar. Tek Yüzük yok olduğunda Sauron'un ona bağladığı güç ve Üçler'in koruyucu kudreti de sona erer. Zafer, gücü elde etmekten değil bırakmaktan doğar.",
          "At Mount Doom Frodo cannot destroy the Ring. Gollum takes it and falls. Bilbo and Frodo's earlier mercy makes the outcome possible. With the One destroyed, Sauron's invested power and the preserving power of the Three end. Victory comes through relinquishing power.",
          "Am Schicksalsberg kann Frodo den Ring nicht vernichten. Gollum nimmt ihn und stürzt. Bilbos und Frodos frühere Barmherzigkeit ermöglicht das Ende. Mit dem Einen vergehen Saurons gebundene Macht und die bewahrende Kraft der Drei. Sieg entsteht durch Machtverzicht."
        ]
      ]
    ],
    "sources": [
      {
        "title": "The Lord of the Rings — The Shadow of the Past; The Council of Elrond; Mount Doom; The Silmarillion — Of the Rings of Power"
      }
    ]
  },
  "fellowship": {
    "sections": [
      [
        [
          "Ayrıkvadi'deki karar",
          "The decision at Rivendell",
          "Die Entscheidung in Bruchtal"
        ],
        [
          "Elrond'un Divanı yüzüğü kullanmak, saklamak veya yok etmek seçeneklerini tartışır. Frodo'nun gönüllü olması, en güçlü kişinin değil sorumluluk üstlenen kişinin merkeze geçmesini sağlar. Dokuz yolcu dokuz Nazgûl'e karşılık oluşturur; ancak kardeşlik bir ordu değildir.",
          "The Council of Elrond considers using, hiding or destroying the Ring. Frodo volunteers, placing responsibility rather than strength at the centre. Nine walkers counterbalance nine Nazgûl, but the Fellowship is not an army.",
          "Elronds Rat erörtert Benutzung, Verbergen und Vernichtung des Rings. Frodo meldet sich freiwillig; Verantwortung statt Stärke steht im Mittelpunkt. Neun Gefährten stehen neun Nazgûl gegenüber, doch die Gemeinschaft ist keine Armee."
        ]
      ],
      [
        [
          "Dokuz üyenin rolleri",
          "Roles of the nine",
          "Die Rollen der Neun"
        ],
        [
          "Frodo taşıyıcı, Sam en yakın destekçisidir. Merry ve Pippin dostluk bağını sürdürür. Gandalf rehberlik, Aragorn iz sürme ve liderlik sağlar; Boromir Gondor'un savunma kaygısını taşır. Legolas ve Gimli farklı halkların becerilerini birleştirir. Bu roller yol boyunca değişir.",
          "Frodo bears the Ring, Sam offers closest support, and Merry and Pippin maintain friendship. Gandalf guides, Aragorn tracks and leads, Boromir represents Gondor's defensive concerns. Legolas and Gimli combine distinct skills. These roles evolve during the journey.",
          "Frodo trägt den Ring, Sam unterstützt ihn, Merry und Pippin bewahren die Freundschaft. Gandalf führt, Aragorn verfolgt Spuren und übernimmt Leitung, Boromir vertritt Gondors Verteidigung. Legolas und Gimli verbinden verschiedene Fähigkeiten. Die Rollen verändern sich."
        ]
      ],
      [
        [
          "Moria ve ayrılık",
          "Moria and the breaking",
          "Moria und die Trennung"
        ],
        [
          "Caradhras geçişinin başarısızlığından sonra grup Moria'ya girer. Gandalf'ın Balrog ile karşılaşması liderlik boşluğu doğurur. Lothlórien geçici bir sığınak sunar. Amon Hen'de Boromir yüzüğü ister; Frodo ayrılmaya karar verir, Sam ona katılır. Boromir diğer hobbitleri korurken ölür.",
          "After Caradhras the group enters Moria. Gandalf's encounter with the Balrog leaves a leadership vacuum. Lothlórien offers temporary refuge. At Amon Hen Boromir seeks the Ring; Frodo decides to leave and Sam joins him. Boromir dies defending the other hobbits.",
          "Nach Caradhras betritt die Gruppe Moria. Gandalfs Begegnung mit dem Balrog hinterlässt eine Führungslücke. Lothlórien bietet Zuflucht. Am Amon Hen begehrt Boromir den Ring; Frodo geht, Sam folgt. Boromir stirbt beim Schutz der anderen Hobbits."
        ]
      ],
      [
        [
          "Ayrı yollar, ortak amaç",
          "Separate paths, shared purpose",
          "Getrennte Wege, gemeinsames Ziel"
        ],
        [
          "Aragorn, Legolas ve Gimli kaçırılan hobbitleri ararken Frodo ile Sam Mordor'a ilerler. Rohan, Entler ve Gondor'un savaşları ayrı yolculuklar üzerinden hikâyeye katılır. Kardeşliğin başarısı sürekli bir arada kalmasından değil, ayrıldıktan sonra da ortak amaca hizmet etmesinden doğar.",
          "Aragorn, Legolas and Gimli pursue the captured hobbits while Frodo and Sam travel towards Mordor. Rohan, the Ents and Gondor enter the story through separate journeys. The Fellowship succeeds not by remaining together but by serving a common purpose after separation.",
          "Aragorn, Legolas und Gimli verfolgen die entführten Hobbits, während Frodo und Sam nach Mordor ziehen. Rohan, die Ents und Gondor treten über getrennte Wege in die Geschichte ein. Der Erfolg liegt im gemeinsamen Ziel trotz Trennung."
        ]
      ]
    ],
    "sources": [
      {
        "title": "The Lord of the Rings — The Council of Elrond; The Ring Goes South; The Breaking of the Fellowship; The Two Towers; The Return of the King"
      }
    ]
  },
  "books": {
    "sections": [
      [
        [
          "Başlangıç rotası",
          "First reading route",
          "Erster Leseweg"
        ],
        [
          "Hobbit (1937) Bilbo üzerinden Orta Dünya'yı tanıtır. Yüzüklerin Efendisi'nin üç cildini ardından okuyabilirsiniz: Yüzük Kardeşliği, İki Kule, Kralın Dönüşü. Bunlar altı iç kitaba ayrılan tek bir anlatıdır. Doğrudan Yüzüklerin Efendisi'yle başlamak da mümkündür.",
          "The Hobbit (1937) introduces Middle-earth through Bilbo. Follow with The Fellowship of the Ring, The Two Towers and The Return of the King, three volumes of one narrative divided into six books. Starting directly with The Lord of the Rings is also possible.",
          "Der Hobbit (1937) führt durch Bilbo in Mittelerde ein. Danach folgen Die Gefährten, Die zwei Türme und Die Rückkehr des Königs, drei Bände einer Erzählung in sechs Büchern. Auch der direkte Einstieg in den Herrn der Ringe ist möglich."
        ]
      ],
      [
        [
          "Silmarillion'un yapısı",
          "Structure of The Silmarillion",
          "Aufbau des Silmarillions"
        ],
        [
          "Ainulindalë yaratılışı, Valaquenta ruhsal güçleri, Quenta Silmarillion eski savaşları anlatır. Akallabêth Númenor'a, son bölüm Güç Yüzükleri'ne geçer. İlk okumada soy ağaçlarını ezberlemek yerine harita, dizin ve çağların sırasını kullanmak daha yararlıdır.",
          "Ainulindalë covers creation, Valaquenta spiritual powers and Quenta Silmarillion ancient wars. Akallabêth concerns Númenor and the final section the Rings of Power. On a first reading, maps, indexes and the sequence of ages are more useful than memorising genealogies.",
          "Ainulindalë behandelt die Schöpfung, Valaquenta geistige Mächte und Quenta Silmarillion alte Kriege. Akallabêth führt nach Númenor, der Schlussteil zu den Ringen der Macht. Karten, Register und Zeitalter helfen mehr als auswendig gelernte Stammbäume."
        ]
      ],
      [
        [
          "İleri okuma",
          "Further reading",
          "Vertiefende Lektüre"
        ],
        [
          "Bitmemiş Öyküler (1980) belirli dönemleri ve karakterleri derinleştirir. Húrin'in Çocukları (2007) bütünlüklü bir trajedi, Beren ile Lúthien (2017) ve Gondolin'in Düşüşü (2018) taslakların gelişimini de gösteren eserlerdir. Númenor'un Düşüşü (2022) İkinci Çağ metinlerini kronolojik düzenler. On iki ciltlik History of Middle-earth ise yazım tarihini araştırmak içindir.",
          "Unfinished Tales (1980) deepens particular periods and characters. The Children of Húrin (2007) offers a continuous tragedy; Beren and Lúthien (2017) and The Fall of Gondolin (2018) also trace drafts. The Fall of Númenor (2022) arranges Second Age material chronologically. The twelve-volume History of Middle-earth explores textual development.",
          "Nachrichten aus Mittelerde (1980) vertieft Epochen und Figuren. Die Kinder Húrins (2007) bietet eine zusammenhängende Tragödie; Beren und Lúthien (2017) und Der Fall von Gondolin (2018) verfolgen auch Entwürfe. Der Untergang von Númenor (2022) ordnet das Zweite Zeitalter chronologisch. Die zwölfbändige History of Middle-earth untersucht die Textentwicklung."
        ]
      ],
      [
        [
          "İlgiye göre kitap seçimi",
          "Reading by interest",
          "Lektüre nach Interesse"
        ],
        [
          "Mitoloji için Ainulindalë ve Valaquenta; krallıklar için Ek A ve B ile Akallabêth; karakter trajedileri için Húrin'in Çocukları; yüzüklerin kökeni için Silmarillion'un son bölümü ve Bitmemiş Öyküler uygundur. Her kitabı tek bir zorunlu sırada okumak gerekmez.",
          "For mythology choose Ainulindalë and Valaquenta; for kingdoms Appendices A and B and Akallabêth; for character tragedy The Children of Húrin; for ring origins the final Silmarillion section and Unfinished Tales. There is no compulsory single reading order.",
          "Für Mythologie eignen sich Ainulindalë und Valaquenta, für Königreiche Anhänge A und B sowie Akallabêth, für Tragödien Die Kinder Húrins, für die Ringgeschichte der Schlussteil des Silmarillions und Nachrichten aus Mittelerde. Eine einzige Pflichtreihenfolge gibt es nicht."
        ]
      ]
    ],
    "sources": [
      {
        "title": "The Tolkien Estate — Selected further reading; J. R. R. Tolkien — The Hobbit; The Lord of the Rings; The Silmarillion"
      },
      {
        "title": "Tolkien Estate — Selected further reading",
        "url": "https://www.tolkienestate.com/selected-further-reading/"
      }
    ]
  },
  "films": {
    "sections": [
      [
        [
          "Vizyon sırası",
          "Release order",
          "Kinostart-Reihenfolge"
        ],
        [
          "Yüzük Kardeşliği (2001), İki Kule (2002), Kralın Dönüşü (2003) ilk üçlemeyi oluşturur. Hobbit filmleri Beklenmedik Yolculuk (2012), Smaug'un Çorak Toprakları (2013), Beş Ordunun Savaşı (2014) olarak gelir. Bu sıra yönetmenin dünyayı ilk kez nasıl tanıttığını gösterir.",
          "The Fellowship of the Ring (2001), The Two Towers (2002) and The Return of the King (2003) form the first trilogy. The Hobbit films follow: An Unexpected Journey (2012), The Desolation of Smaug (2013) and The Battle of the Five Armies (2014). This order shows how the director first introduced the world.",
          "Die Gefährten (2001), Die zwei Türme (2002) und Die Rückkehr des Königs (2003) bilden die erste Trilogie. Danach folgen Eine unerwartete Reise (2012), Smaugs Einöde (2013) und Die Schlacht der Fünf Heere (2014). Diese Reihenfolge zeigt die ursprüngliche Einführung der Welt."
        ]
      ],
      [
        [
          "Hikâye sırası ve sürümler",
          "Story order and editions",
          "Handlungsreihenfolge und Fassungen"
        ],
        [
          "Bilbo'dan Frodo'ya kronolojik ilerlemek için Hobbit üçlemesini önce izleyin. Sinema sürümleri daha sıkı tempo, genişletilmiş sürümler daha fazla karakter ayrıntısı sunar. İlk seyirde sinema sürümü, tekrar izlerken genişletilmiş sürüm uygun olabilir. İkisi de kitapların uyarlamasıdır.",
          "For chronological viewing from Bilbo to Frodo, watch The Hobbit trilogy first. Theatrical cuts offer tighter pacing and extended cuts more character detail. Theatrical editions suit a first viewing, extended editions a revisit. Both are adaptations of the books.",
          "Für die chronologische Reise von Bilbo zu Frodo zuerst die Hobbit-Trilogie ansehen. Kinofassungen bieten strafferes Tempo, Langfassungen mehr Figurendetails. Kinofassungen eignen sich zum Einstieg, Langfassungen zum Wiedersehen. Beide sind Buchadaptionen."
        ]
      ],
      [
        [
          "Animasyonlar ve diziler",
          "Animation and television",
          "Animation und Fernsehen"
        ],
        [
          "Rankin/Bass'ın Hobbit (1977) ve Kralın Dönüşü (1980) animasyonları ile Ralph Bakshi'nin Yüzüklerin Efendisi (1978) filmi farklı anlatım biçimleri sunar. The War of the Rohirrim (2024) Helm Hammerhand döneminden esinlenir. The Rings of Power (2022) İkinci Çağ'ı işler ancak kitaplarla aynı kronolojiyi izlemez.",
          "Rankin/Bass's animated The Hobbit (1977) and The Return of the King (1980), and Ralph Bakshi's The Lord of the Rings (1978), offer different approaches. The War of the Rohirrim (2024) draws on Helm Hammerhand's era. The Rings of Power (2022) depicts the Second Age without reproducing book chronology.",
          "Rankin/Bass' Zeichentrickfilme The Hobbit (1977) und The Return of the King (1980) sowie Ralph Bakshis The Lord of the Rings (1978) bieten andere Ansätze. The War of the Rohirrim (2024) greift Helm Hammerhands Zeit auf. The Rings of Power (2022) behandelt das Zweite Zeitalter ohne identische Buchchronologie."
        ]
      ],
      [
        [
          "Uyarlama ile kitap ayrımı",
          "Adaptation versus books",
          "Adaption und Buchvorlage"
        ],
        [
          "Jackson'ın ilk üçlemesi Tom Bombadil bölümlerini çıkarır; Hobbit filmleri ise romanın anlatısını genişletir. Bu seçimleri süre, tempo ve karakter odağı üzerinden değerlendirmek daha anlamlıdır. Lore tarihi araştırırken Tolkien'in metinlerini, film yorumunda ilgili uyarlamayı kaynak almak gerekir.",
          "Jackson's first trilogy omits Tom Bombadil's episodes, while The Hobbit films expand the novel. These choices are best understood through pacing, running time and character focus. Use Tolkien's texts for lore history and the relevant adaptation for screen analysis.",
          "Jacksons erste Trilogie lässt Tom Bombadils Episoden aus, während die Hobbit-Filme den Roman erweitern. Laufzeit, Tempo und Figurenfokus erklären solche Entscheidungen. Für Lore-Geschichte dienen Tolkiens Texte, für Filmanalysen die jeweilige Adaption."
        ]
      ]
    ],
    "sources": [
      {
        "title": "Peter Jackson — The Lord of the Rings (2001–2003); The Hobbit (2012–2014); Tolkien Gateway — Adaptations"
      }
    ]
  }
});
export function middleEarthDepth(slug:string,locale:Locale){const entry=entries[slug];if(!entry)return undefined;const i={tr:0,en:1,de:2}[locale];return {sections:entry.sections.map(([title,body])=>({title:title[i],body:body[i]})),sources:entry.sources};}
