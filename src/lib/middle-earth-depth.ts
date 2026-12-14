import type {Locale} from "./i18n";
type Localized = [string,string,string];
type Section = [Localized,Localized];
type Entry = {sections:Section[];sources:{title:string;url?:string}[]};
const entries:Record<string,Entry>={
 eregion:{sections:[
 [["Demircilerin kurduğu dostluk","Eregion and the smiths' inheritance","Eregion und das Erbe der Schmiede"],["İkinci Çağ'ın yaklaşık 750. yılında, Dumanlı Dağlar'ın batısında yeni bir Noldor ülkesi yükseldi. Eregion'un başlıca şehri Ost-in-Edhil, Khazad-dûm'un cüceleriyle elflerin sanatlarını buluşturdukları bir merkezdi. Fëanor'un torunu ve Curufin'in oğlu Celebrimbor, hem olağanüstü bir zanaatkârlığın hem de sahip olma tutkusuyla gölgelenmiş bir aile tarihinin mirasçısıydı. Eregion'da ise başka bir miras şekilleniyordu: Bilginin halklar arasında paylaşılması. Gwaith-i-Mírdain demircilerinin yetiştiği bu ortamı, komşu mithril madenlerinden ve cücelerin ustalığından ayrı düşünmek mümkün değildir.","Founded around Second Age 750, Eregion was a Noldorin realm west of the Misty Mountains, neighbouring Khazad-dûm. Its chief city, Ost-in-Edhil, became a meeting place for Elven craftsmanship and Dwarven metalworking. Celebrimbor was the son of Curufin and grandson of Fëanor. His family inherited both extraordinary skill and the destructive consequences of possessiveness. Eregion offered another possibility: knowledge and artistry shared between peoples. The guild called Gwaith-i-Mírdain flourished in this environment. Its proximity to mithril and Dwarven craftsmanship helps explain the setting in which the Rings of Power emerged.","Um 750 des Zweiten Zeitalters entstand Eregion westlich des Nebelgebirges neben Khazad-dûm. Ost-in-Edhil wurde zu einem Zentrum elfischer und zwergischer Handwerkskunst. Celebrimbor war Curufins Sohn und Fëanors Enkel. Zu seinem Erbe gehörten außerordentliches Können und die zerstörerischen Folgen des Besitzdenkens. Eregion eröffnete eine andere Möglichkeit: Wissen zwischen Völkern zu teilen. In diesem Umfeld blühte die Gemeinschaft Gwaith-i-Mírdain auf. Die Nähe zu Mithril und zwergischer Handwerkskunst erklärt den Hintergrund der Ringe der Macht."]],
 [["Armağanların Efendisi'nin vaadi","Annatar's offer","Annatars Angebot"],["İkinci Çağ'ın yaklaşık 1200. yılında Sauron, Annatar adıyla elflerin arasına girmeye çalıştı. Gil-galad ile Elrond ona güvenmedi; Eregion'un demircileri ise öğretebileceği sanatlara ilgi duydu. Sauron'un sunduğu vaat, elflerin derin bir özlemine sesleniyordu. Ölümsüz halk, sevdiği dünyanın zamanla değişmesine ve güzelliklerinin solmasına tanıklık ediyordu. Yüzük sanatı, bu değişime karşı koymanın bir yolunu sunuyor gibiydi. Annatar'ın bilgisi gerçekti; fakat amacı elflerin özgürlüğünü korumak değildi. Böylece masum görünen bir koruma arzusu, başka iradeler üzerinde egemenlik kurmanın aracına dönüşebildi.","Around 1200 Sauron approached the Elves under the identity of Annatar, the Lord of Gifts. Gil-galad and Elrond distrusted him, but the smiths of Eregion welcomed his teaching. His persuasion answered a genuine Elven concern: immortal beings watched the lands they loved change and diminish. Ring-making promised a means to resist decay. Annatar's technical knowledge was real, but preserving the independence of his pupils was not his purpose. The episode is therefore about more than deception; it also explores how a seemingly generous offer can convert a legitimate desire into an instrument of domination.","Um 1200 suchte Sauron als Annatar, Herr der Geschenke, die Elben zu beeinflussen. Gil-galad und Elrond misstrauten ihm, Eregions Schmiede nahmen sein Wissen an. Sein Angebot sprach eine wirkliche Sorge der unsterblichen Elben an: Die geliebte Welt veränderte sich und verlor an Schönheit. Die Ringkunst versprach, dem Verfall entgegenzuwirken. Annatars Wissen war echt, doch die Freiheit seiner Schüler war nicht sein Ziel. Die Geschichte zeigt, wie ein berechtigter Wunsch zum Werkzeug der Herrschaft werden kann."]],
 [["Üç Yüzük'ün kaderi","The Three and the One","Die Drei und der Eine"],["Celebrimbor, İkinci Çağ'ın 1590. yılında Üç Yüzük'ü tamamladı. Su ve elmasla anılan Nenya Galadriel'e ulaştı. Ateşin yakutu Narya, daha sonra Círdan'ın elinden Gandalf'a; havanın safiri Vilya ise Gil-galad'dan Elrond'a geçti. Bu yüzüklerin anlamı savaş kudretinden ibaret değildi; koruma, iyileştirme ve direnme güçleriyle de anılıyorlardı. Sauron yaklaşık 1600'de Orodruin'de Tek Yüzük'ü dövdüğünde elfler onun gerçek amacını fark ederek yüzüklerini çıkardılar. Üçler Sauron'un eli değmeden yapılmış olsa da aynı yüzük sanatına dayandıkları için Tek Yüzük'ün egemenliğinden bütünüyle bağımsız değildi.","The Three, completed by Celebrimbor in 1590, were not made directly by Sauron. Nenya is associated with water and adamant, Narya with fire and ruby, Vilya with air and sapphire. Nenya passed to Galadriel; Círdan later gave Narya to Gandalf, while Vilya passed from Gil-galad to Elrond. Their significance was not simply military: they are connected with preservation, healing and resistance. When Sauron made the One in Orodruin around 1600, the Elves recognised his purpose and removed their rings. Although he had not made the Three himself, their underlying craft left them subject to the One.","Die Drei, die Celebrimbor 1590 vollendete, waren nicht unmittelbar von Sauron geschaffen worden. Nenya steht für Wasser und Adamant, Narya für Feuer und Rubin, Vilya für Luft und Saphir. Nenya gelangte zu Galadriel, Narya später von Círdan zu Gandalf und Vilya von Gil-galad zu Elrond. Ihre Bedeutung lag auch in Bewahrung, Heilung und Widerstand. Als Sauron um 1600 den Einen im Orodruin schuf, erkannten die Elben seinen Plan und legten ihre Ringe ab. Auch die Drei unterlagen aufgrund ihrer gemeinsamen Ringkunst der Macht des Einen."]],
 [["Eregion'un küllerinden Üçüncü Çağ'a","The fall of Eregion and the Third Age","Eregions Untergang und das Dritte Zeitalter"],["İkinci Çağ'ın 1693. yılında başlayan savaş sırasında Üç Yüzük saklandı. 1697'de Eregion yıkıldı ve Celebrimbor öldürüldü. Elrond'un geri çekilişi Ayrıkvadi'nin kuruluşuna uzanan yolu açtı. Yine de demircilerin mirası Eregion'un yıkıntıları arasında kaybolmadı. Üçüncü Çağ'da Ayrıkvadi ve Lothlórien, geçmişin güzelliklerini koruyan sığınaklar hâline geldi. Galadriel, Frodo'nun görevi başarıya ulaşırsa bu koruyucu gücün de sona ereceğini biliyordu. Onun seçimi, Eregion'un eski arzusunun karşısında durur: Bazen sevdiğimiz dünyayı korumanın yolu, onun değişmesine izin vermektir. Tek Yüzük'ün yok edilişi bu nedenle elfler için hem kurtuluş hem vedadır.","War began in 1693 and the Three were hidden. Eregion fell in 1697 and Celebrimbor was killed. Elrond's retreat is connected with the foundation of Rivendell. Yet the legacy continued through the Third Age, when Elrond and Galadriel's realms offered refuges preserving older beauty. Galadriel understood that Frodo's success would also end that preservation. Her choice reverses Eregion's original temptation: allowing a beloved world to change matters more than freezing it by force. The destruction of the One therefore brings the Elves both liberation and loss.","1693 begann der Krieg, und die Drei wurden verborgen. 1697 fiel Eregion, Celebrimbor wurde getötet. Elronds Rückzug führte zur Gründung Bruchtals. Das Erbe blieb im Dritten Zeitalter in den Zufluchtsorten Elronds und Galadriels lebendig. Galadriel wusste, dass Frodos Erfolg auch das Ende dieser Bewahrung bedeuten würde. Ihre Entscheidung kehrt Eregions ursprüngliche Versuchung um: Eine geliebte Welt verändern zu lassen ist wichtiger, als sie gewaltsam festzuhalten. Die Vernichtung des Einen bedeutet für die Elben Befreiung und Verlust."]],
 [["Kitapların tarihi ve ekranın yorumu","Books and screen adaptation","Bücher und Bildschirmadaption"],["The Rings of Power, İkinci Çağ'ın yüzyıllara yayılan tarihini televizyon anlatısına uyarlarken olayları birbirine yaklaştırır. Tolkien'in Ek B'deki kronolojisinde Eregion'un kuruluşu, Annatar'ın gelişi, yüzüklerin dövülmesi ve Númenor'un batışı arasında uzun zaman dilimleri vardır. Dizideki karşılaşmaları ve olay sırasını doğrudan kitap tarihinin kanıtı saymamak gerekir. Eregion'un edebi köklerini araştırmak isteyenler için Silmarillion'un son bölümü, Bitmemiş Öyküler'deki Galadriel ve Celeborn anlatıları ve Ek B birlikte okunabilecek önemli kaynaklardır.","The Rings of Power television series compresses the long Second Age into a dramatic narrative. Tolkien's Appendix B separates Eregion's foundation, Annatar's arrival, the forging and Númenor's fall by centuries. The adaptation's ordering and meetings do not exactly reproduce that chronology. Screen scenes should therefore not be treated as evidence for textual dates. For a book-based reading, begin with the final section of The Silmarillion, continue with the Galadriel and Celeborn material in Unfinished Tales, and consult Appendix B.","Die Serie The Rings of Power verdichtet das lange Zweite Zeitalter zu einer dramatischen Handlung. In Tolkiens Anhang B liegen zwischen Eregions Gründung, Annatars Ankunft, der Ringschmiedekunst und Númenors Untergang Jahrhunderte. Reihenfolge und Begegnungen der Adaption entsprechen nicht genau dieser Chronologie. Serienszenen sind daher keine Belege für Buchdaten. Für die Lektüre empfehlen sich der Schlussteil des Silmarillions, die Texte über Galadriel und Celeborn in Nachrichten aus Mittelerde und Anhang B."]]
 ],sources:[{title:"J. R. R. Tolkien — The Silmarillion: Of the Rings of Power and the Third Age"},{title:"The Lord of the Rings — Appendix B; The Mirror of Galadriel"},{title:"Unfinished Tales — The History of Galadriel and Celeborn"},{title:"Tolkien Gateway — Eregion",url:"https://tolkiengateway.net/wiki/Eregion"},{title:"Tolkien Gateway — Three Rings",url:"https://tolkiengateway.net/wiki/Three_Rings"}]},
 numenor:{sections:[
 [["Denizin ortasında doğan krallık","Origins of the island kingdom","Ursprung des Inselreichs"],["Birinci Çağ'ın sonunda Morgoth'a karşı savaşan Edain, denizin ortasında kendilerine verilen Númenor adasına yerleşti. İlk kralları Elros, Elrond'un kardeşiydi. Elros insanların ölümlü kaderini, Elrond ise elflerin kaderini seçmişti. Númenórlulara uzun bir ömür verilmişti ama ölümden muaf değillerdi. Denizcilik, bilgi birikimi ve Orta Dünya'yla kurdukları ilişkiler krallığı güçlendirdi. Başlangıçta dostluk ve yardımlaşmaya dayanan bu ilişkiler zamanla egemenlik kurma arzusuyla gölgelendi. Númenor'un çöküşünün tohumları, Sauron adaya ayak basmadan çok önce ekilmişti.","After the First Age, the Edain who fought against Morgoth settled on Númenor. Their first king, Elros, was Elrond's brother. Elros chose mortality while Elrond shared the fate of the Elves. Númenóreans lived long lives but were not immortal. Seafaring, learning and relationships with Middle-earth brought prosperity. Early friendship gradually gave way to imperial ambition. The island's decline thus began before Sauron's arrival.","Nach dem Ersten Zeitalter besiedelten die Edain, die gegen Morgoth gekämpft hatten, Númenor. Ihr erster König Elros war Elronds Bruder. Elros wählte die Sterblichkeit, Elrond das Schicksal der Elben. Die Númenórer waren langlebig, aber nicht unsterblich. Seefahrt, Wissen und Beziehungen zu Mittelerde brachten Wohlstand. Aus Freundschaft entstand allmählich imperialer Ehrgeiz. Der Niedergang begann daher schon vor Saurons Ankunft."]],
 [["Ölümsüzlüğün kıyısında","Fear of death and two communities","Todesfurcht und zwei Gemeinschaften"],["Valar'ın koyduğu yasak, Númenórluların batıya yelken açarak Aman'a ulaşmasını engelliyordu. Ölümsüz Topraklar, oraya varan insanlara ölümsüzlük kazandırmazdı. Ne var ki ölüm korkusu büyüdükçe yasak, birçok Númenórlunun gözünde bir haksızlığa dönüştü. Kralın yandaşları ile elflerle eski dostluğu sürdüren Sadıklar arasındaki ayrılık derinleşti. Andúnië lordlarının ailesi, Elendil'in babası Amandil'in de temsil ettiği bu ikinci geleneğe bağlıydı. Dil, inanç ve siyasi sadakat konusundaki ayrışmalar artık ada halkının ortak geçmişini parçalıyordu.","The Ban of the Valar prevented Númenóreans from sailing west to reach Aman. Living in the Undying Lands would not grant a mortal immortality, yet growing fear of death made the prohibition seem unjust to many. A division emerged between the King's Men and the Faithful, who maintained the old friendship with the Elves. The family of the Lords of Andúnië belonged to the Faithful; Elendil's father Amandil represented that tradition. Their differences also concerned language, belief and political loyalty.","Das Verbot der Valar untersagte den Númenórern die Fahrt nach Westen bis Aman. Ein Aufenthalt in den Unsterblichen Landen machte Sterbliche nicht unsterblich. Dennoch erschien das Verbot vielen angesichts wachsender Todesfurcht als Unrecht. Königstreue und Getreue, die die alte Freundschaft mit den Elben bewahrten, trennten sich zunehmend. Zu den Getreuen gehörte das Haus der Herren von Andúnië, vertreten durch Amandil, Elendils Vater. Die Spannungen betrafen auch Sprache, Glauben und politische Loyalität."]],
 [["Zafer görüntüsünün ardındaki felaket","Sauron's arrival and the Great Armament","Saurons Ankunft und die große Flotte"],["Ar-Pharazôn'un askeri üstünlüğü karşısında teslim olan Sauron, Númenor'a götürüldüğünde görünüşte bir tutsaktı. Ancak kralın ölüm korkusunu besleyerek sarayda nüfuz kazandı, Melkor'a tapınmayı teşvik etti ve Aman'a saldırmayı ölümden kurtuluşun yolu gibi sundu. İkinci Çağ'ın 3319. yılında büyük filo Batı'ya ulaştı. Ilúvatar'ın müdahalesiyle ada sular altında kaldı ve dünyanın biçimi değişti. Sauron da bedenini kaybetti, fakat ruhu Orta Dünya'ya döndü. Akallabêth'in trajedisi, mutlak zafer arayışının bir krallığı kendi yıkımına sürüklemesinde yatar.","Faced with Ar-Pharazôn's military superiority, Sauron surrendered and was taken to Númenor. He converted captivity into political influence, exploited the king's fear of death, promoted the worship of Melkor and presented an assault on Aman as salvation. In 3319 the fleet reached the West. Through Ilúvatar's intervention Númenor sank and the shape of the world changed. Sauron lost his body but his spirit returned to Middle-earth. The Akallabêth explores how apparent triumph can prepare the downfall of power itself.","Angesichts der militärischen Übermacht Ar-Pharazôns ergab sich Sauron und wurde nach Númenor gebracht. Er verwandelte seine Gefangenschaft in politischen Einfluss, nährte die Todesangst des Königs, förderte den Melkor-Kult und stellte einen Angriff auf Aman als Rettung dar. 3319 erreichte die Flotte den Westen. Durch Ilúvatars Eingreifen versank Númenor, und die Gestalt der Welt veränderte sich. Sauron verlor seinen Körper, sein Geist kehrte nach Mittelerde zurück. Die Akallabêth zeigt, wie ein scheinbarer Triumph den eigenen Untergang vorbereiten kann."]],
 [["Suların ötesine taşınan miras","Kingdoms in exile and Aragorn","Exilreiche und Aragorn"],["Elendil ve oğulları Isildur ile Anárion, dokuz gemiyle felaketten kurtulanların başındaydı. Orta Dünya'da kurulan Arnor ile Gondor, batmış krallığın tarihini yeni topraklarda sürdürdü. Isildur'un Nimloth'tan kurtardığı meyve sayesinde Ak Ağaç'ın soyu da yaşamaya devam etti. Üçüncü Çağ'ın sonunda Aragorn'un taç giymesi, kuzey ve güney krallıklarının yeniden birleşmesinden daha fazlasını ifade eder. Bu sahne, geçmişin iktidar hırsından farklı bir hükümdarlık anlayışının mümkün olduğunu düşündürür. Akallabêth ile Yüzüklerin Efendisi'nin A Eki'ni birlikte okumak, Númenor'dan Aragorn'a uzanan bu mirası görünür kılar.","Elendil and his sons Isildur and Anárion led the survivors who escaped on nine ships. The foundation of Arnor and Gondor continued Númenor's history in Middle-earth. The lineage of the White Tree is a visible sign of this inheritance. The fruit Isildur saved from Nimloth allowed that lineage to survive. Aragorn's coronation at the end of the Third Age is more than a ceremony: it represents the reunification of the northern and southern kingdoms and the possibility of exercising power differently after earlier failures. Read the Akallabêth alongside Appendix A of The Lord of the Rings.","Elendil und seine Söhne Isildur und Anárion führten die Überlebenden an, die auf neun Schiffen entkamen. Die Gründung Arnors und Gondors setzte Númenors Geschichte in Mittelerde fort. Die Abstammung des Weißen Baumes ist ein sichtbares Zeichen dieses Erbes. Isildurs gerettete Frucht von Nimloth bewahrte diese Linie. Aragorns Krönung am Ende des Dritten Zeitalters bedeutet mehr als eine Zeremonie: Sie steht für die Wiedervereinigung der Reiche und die Möglichkeit eines anderen Umgangs mit Macht. Dazu lassen sich die Akallabêth und Anhang A des Herrn der Ringe gemeinsam lesen."]]
 ],sources:[{title:"The Silmarillion — Akallabêth"},{title:"The Lord of the Rings — Appendices A and B"},{title:"The Fall of Númenor — edited by Brian Sibley"},{title:"Tolkien Gateway — Downfall of Númenor",url:"https://tolkiengateway.net/wiki/Downfall_of_N%C3%BAmenor"}]}
};
Object.assign(entries, {
  "ainulindale": {
    "sections": [
      [
        [
          "Her şeyden önce bir ezgi vardı",
          "Ilúvatar and the Ainur",
          "Ilúvatar und die Ainur"
        ],
        [
          "Eru Ilúvatar'ın düşüncesinden doğan Ainur, yaratının farklı yönlerini kavrayan ruhsal varlıklardı. Her biri kendisine verilen temayı kendi anlayışıyla işlerken ortak müzik, tek başlarına kavrayamadıkları bir bütünün şekillenmesini sağladı. Tolkien, Orta Dünya'nın yaratılışını kılıçların çarpışmasıyla değil, birbirini tamamlayan seslerle başlatır.",
          "The Ainur arise from Eru Ilúvatar's thought, each understanding a different aspect of creation. Their shared music brings these aspects together. Tolkien begins creation with harmony rather than warfare.",
          "Die Ainur entstehen aus Eru Ilúvatars Gedanken und erfassen unterschiedliche Aspekte der Schöpfung. Ihre gemeinsame Musik verbindet diese Aspekte. Tolkien beginnt die Schöpfung mit Harmonie statt Krieg."
        ]
      ],
      [
        [
          "Uyumu bozan ilk ses",
          "Melkor's discord",
          "Melkors Missklang"
        ],
        [
          "Melkor kendi temasını diğerlerinin üzerine çıkarmaya çalıştı. Ilúvatar'ın sunduğu yeni temalar karşısında onun yarattığı uyumsuzluk bütünü yok edemedi. Melkor'un bağımsız bir varoluş yaratamaması, ileride Morgoth adıyla girişeceği bozma ve köleleştirme çabalarının da temel sınırıdır. Onun trajedisi, yaratının parçası olmakla yetinmeyip ona sahip olmak istemesidir.",
          "Melkor tries to impose his own theme. Ilúvatar introduces further themes and discord cannot destroy the whole. Melkor's inability to create independent life limits his later efforts as Morgoth to corrupt and enslave.",
          "Melkor versucht sein eigenes Thema durchzusetzen. Ilúvatar setzt weitere Themen dagegen; der Missklang zerstört das Ganze nicht. Melkors Unfähigkeit, selbständiges Leben zu erschaffen, begrenzt sein späteres Wirken als Morgoth."
        ]
      ],
      [
        [
          "Ezginin dünyaya dönüşmesi",
          "Eä, Arda and the Valar",
          "Eä, Arda und die Valar"
        ],
        [
          "Müziğin ardından Ainur, ezgilerinin karşılığını bir dünya görüntüsünde gördü. Eru Eä'yı var ettiğinde bazı Ainur bu evrene girerek Arda'yı biçimlendirmeye başladı. Eä yaratılmış evrenin bütünü, Arda ise onun içindeki dünyadır. Valaquenta, bu dünyaya giren varlıklar arasındaki Valar ve Maiar ayrımını açıklar. Yüzük Savaşı'ndan tanıdığımız Gandalf ile Sauron da Maiar arasındadır.",
          "After the music the Ainur see a vision of the world. Eru brings Eä into existence, and some Ainur enter to shape Arda. Eä is the created universe, Arda the world within it. The Valaquenta distinguishes Valar and Maiar; Gandalf and Sauron belong to the latter.",
          "Nach der Musik sehen die Ainur eine Vision der Welt. Eru erschafft Eä; einige Ainur treten ein und gestalten Arda. Eä ist das Universum, Arda die Welt darin. Die Valaquenta unterscheidet Valar und Maiar; Gandalf und Sauron gehören zu Letzteren."
        ]
      ],
      [
        [
          "Yaratmak ve hükmetmek arasındaki sınır",
          "Mortality and free will",
          "Sterblichkeit und freier Wille"
        ],
        [
          "Elflerin kaderi Arda'ya bağlıdır; insanların ölümden sonraki yolu ise bilinmez. Aulë'nin biçimlendirdiği cücelere bağımsız yaşamın Eru tarafından verilmesi, bir varlığı şekillendirmekle onun iradesine sahip olmak arasındaki ayrımı ortaya koyar. Bu ayrım, ilerleyen çağlarda Númenor'un ölüm korkusundan Tek Yüzük'ün tahakkümüne kadar uzanan önemli bir düşünsel iz bırakır.",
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
          "Güneşten ve Ay'dan önceki ışık",
          "Light of the Two Trees",
          "Das Licht der Zwei Bäume"
        ],
        [
          "Telperion ile Laurelin, Güneş ve Ay henüz doğmadan Valinor'u aydınlatıyordu. Fëanor bu iki ağacın gümüş ve altın ışığını üç Silmaril'de sakladı. Varda'nın kutsadığı mücevherler, yeniden yaratılması mümkün olmayan bir güzelliğin taşıyıcısına dönüştü. Sonraki çağlarda bu ışığa sahip olmak isteyenlerin kararları, halkların kaderini değiştirecekti.",
          "Telperion and Laurelin illuminate Valinor before the Sun and Moon. Fëanor preserves their silver and golden light in three Silmarils, hallowed by Varda and containing an irreplaceable beauty.",
          "Telperion und Laurelin erhellen Valinor vor Sonne und Mond. Fëanor bewahrt ihr silbernes und goldenes Licht in drei von Varda geheiligten Silmaril, die unwiederbringliche Schönheit enthalten."
        ]
      ],
      [
        [
          "Bir yeminin ağır bedeli",
          "Oath and exile",
          "Eid und Verbannung"
        ],
        [
          "Melkor ve Ungoliant İki Ağaç'ı yok etti. Finwë öldürüldü, Silmariller çalındı. Fëanor ile oğullarının mücevherleri geri almak için ettikleri yemin, Noldor'un sürgününe ve akraba kıyımlarına uzanan bir trajedinin merkezine yerleşti. Bir sanat eserine duyulan sevgi, başka hayatları hiçe sayan bir sahiplenme arzusuna dönüştüğünde güzelliğin kendisi de bir çatışma kaynağı oldu.",
          "Melkor and Ungoliant destroy the Trees; Finwë is killed and the jewels stolen. Fëanor and his sons swear to recover them. The oath fuels exile and kinslayings, turning love of artistry into possessiveness at the expense of others.",
          "Melkor und Ungoliant vernichten die Bäume; Finwë wird getötet und die Steine gestohlen. Fëanor und seine Söhne schwören ihre Rückgewinnung. Der Eid führt zu Verbannung und Sippenmorden; Kunstliebe wird zum Besitzanspruch auf Kosten anderer."
        ]
      ],
      [
        [
          "Göğe, toprağa ve denize dağılan ışık",
          "The fate of the three jewels",
          "Das Schicksal der drei Steine"
        ],
        [
          "Beren ile Lúthien'in Morgoth'un tacından kurtardığı Silmaril, Elwing ve Eärendil'in hikâyesiyle gökyüzündeki yıldıza ulaştı. Morgoth'un yenilgisinin ardından Maedhros ile Maglor kalan iki taşı aldı; biri ateşli bir yarığa, diğeri denize gitti. Böylece bir zamanlar aynı ışığı taşıyan üç mücevherin kaderi gök, toprak ve suyla birleşti.",
          "Beren and Lúthien recover one jewel from Morgoth's crown. Through Elwing and Eärendil it becomes associated with the star in the sky. After Morgoth's defeat Maedhros and Maglor take the remaining jewels; one ends in a fiery chasm, the other in the sea.",
          "Beren und Lúthien gewinnen einen Stein aus Morgoths Krone. Über Elwing und Eärendil wird er mit dem Stern am Himmel verbunden. Nach Morgoths Niederlage nehmen Maedhros und Maglor die übrigen Steine; einer gelangt in einen Feuerschlund, der andere ins Meer."
        ]
      ],
      [
        [
          "Frodo'nun karanlığında eski bir yıldız",
          "Galadriel's phial",
          "Galadriels Phiole"
        ],
        [
          "Galadriel'in Frodo'ya armağan ettiği şişede Silmaril'in kendisi değil, Eärendil'in yıldızından gelen ve çeşmesinde yansıyan ışık bulunur. Cirith Ungol'un karanlığında bu armağan hobbitlere yardım eder. Fëanor'un kendisine saklamak istediği ışığın Galadriel tarafından başkasına sunulması, Birinci Çağ'ın trajedisini Üçüncü Çağ'ın umut dolu bir anına bağlar.",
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
          "Doriath ormanlarında başlayan hikâye",
          "Doriath and Thingol's demand",
          "Doriath und Thingols Forderung"
        ],
        [
          "Ölümlü Beren, Doriath'ta Thingol ile Maia Melian'ın kızı Lúthien'le karşılaşır. Thingol bu birlikteliğe karşı çıkar ve Morgoth'un tacından bir Silmaril getirilmesini şart koşar. Bir evliliği engellemek için verilen imkânsız görev, böylece yalnızca iki âşığın değil, Fëanor'un yeminiyle gölgelenen Doriath'ın da kaderini değiştirecek bir yolculuğa dönüşür.",
          "Mortal Beren meets Lúthien, daughter of Thingol and Melian, in Doriath. Thingol opposes their marriage and demands a Silmaril from Morgoth's crown. This seemingly impossible task ties Doriath to Fëanor's oath.",
          "Der sterbliche Beren trifft Lúthien, die Tochter Thingols und Melians, in Doriath. Thingol fordert einen Silmaril aus Morgoths Krone. Die scheinbar unmögliche Aufgabe verbindet Doriath mit Fëanors Eid."
        ]
      ],
      [
        [
          "Bir sözün ve dostluğun gücü",
          "Finrod and Huan",
          "Finrod und Huan"
        ],
        [
          "Finrod Felagund, eskiden verdiği sözü unutmadan Beren'in yardımına koşar. Sauron'un esaretinde onu korurken yaşamını yitirir. Lúthien ise Huan'ın yardımıyla kaleye ulaşır ve Beren'i özgürlüğüne kavuşturur. Büyük krallıkların savaşları arasında anlatılan bu hikâyede, verilen bir söz ve bir dostun cesareti, orduların gücünden daha belirleyici olabilir.",
          "Finrod Felagund honours an old promise, helps Beren and dies protecting him in Sauron's captivity. Lúthien reaches the fortress with Huan's help and frees Beren. Promises and individual courage prove more important than military superiority.",
          "Finrod Felagund erfüllt ein altes Versprechen und stirbt in Saurons Gefangenschaft beim Schutz Berens. Lúthien erreicht mit Huan die Festung und befreit Beren. Versprechen und persönlicher Mut wiegen schwerer als militärische Überlegenheit."
        ]
      ],
      [
        [
          "Ölümlülüğü seçmek",
          "Angband and mortality",
          "Angband und Sterblichkeit"
        ],
        [
          "Lúthien'in ezgisi Morgoth'u uykuya sürüklediğinde Beren taçtan bir Silmaril keser. Kaçış sırasında Carcharoth mücevheri Beren'in eliyle birlikte yutar. Ardından düzenlenen avda Beren ölümcül biçimde yaralanır. Lúthien'in Mandos karşısındaki yakarışı yeniden bir araya gelmelerinin yolunu açar; ancak Lúthien bunun için ölümlülüğü kabul eder. Bu karar, sonraki çağlarda Númenor halkının ölümsüzlük uğruna giriştiği mücadeleye güçlü bir karşılık oluşturur.",
          "Lúthien puts Morgoth to sleep and Beren cuts a Silmaril from his crown. Carcharoth swallows it with Beren's hand. Beren is mortally wounded in the ensuing hunt. Lúthien's appeal to Mandos enables their reunion at the cost of her immortality, contrasting with Númenor's desire for eternal life.",
          "Lúthien versetzt Morgoth in Schlaf, Beren löst einen Silmaril aus der Krone. Carcharoth verschlingt ihn mit Berens Hand. Bei der Jagd wird Beren tödlich verwundet. Lúthiens Bitte vor Mandos ermöglicht ihre Wiedervereinigung um den Preis ihrer Unsterblichkeit, im Gegensatz zu Númenors Wunsch nach ewigem Leben."
        ]
      ],
      [
        [
          "Aragorn'un ezgisindeki eski miras",
          "Aragorn and Arwen",
          "Aragorn und Arwen"
        ],
        [
          "Beren ile Lúthien'in soyundan gelen Elrond, bu eski hikâyenin Üçüncü Çağ'a uzanan bağlarından biridir. Aragorn ile Arwen'in birlikteliği de farklı koşullar altında benzer bir ölümlülük seçimini gündeme getirir. 2017'de yayımlanan Beren ile Lúthien, Tolkien'in farklı dönemlerde kaleme aldığı taslakları bir araya getirirken Silmarillion daha bütünlüklü bir olay anlatısı sunar. Taslakları tek bir değişmez kronolojiye zorlamak yerine hikâyenin yıllar içindeki gelişimini takip etmek daha anlamlıdır.",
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
          "Bir mücevherden çok daha fazlası",
          "Purpose of the Ring",
          "Der Zweck des Rings"
        ],
        [
          "Sauron, Tek Yüzük'ü Orodruin'in ateşinde diğer yüzüklere hükmetmek için dövdü ve kendi kudretinin önemli bir bölümünü ona bağladı. Yüzüğün asıl anlamı taşıyıcısına güç kazandırması değil, başka iradeler üzerinde egemenlik kurabilmesidir. Elflerin Üç Yüzük'le korumaya çalıştığı dünya ile Sauron'un hükmetmek istediği dünya arasında bu nedenle temel bir ayrım vardır.",
          "Sauron makes the One in Orodruin to rule the other rings and invests much of his power in it. Rather than merely enhancing strength, it controls other wills. The Elves' preservation through the Three contrasts with his domination.",
          "Sauron schmiedet den Einen im Orodruin, um die übrigen Ringe zu beherrschen, und bindet viel seiner Macht daran. Er dient der Kontrolle anderer Willen. Die Bewahrung durch die Drei steht seiner Herrschaft gegenüber."
        ]
      ],
      [
        [
          "İyi niyetin bile yetmediği yerde",
          "Bearers and temptation",
          "Träger und Versuchung"
        ],
        [
          "Gollum'un yüzyıllar süren bağlılığı, Bilbo'nun yüzüğü bırakmakta zorlanışı ve Frodo'nun giderek ağırlaşan yükü aynı tehlikenin farklı yüzleridir. Boromir, Gondor'u kurtarmak için yüzüğün gücünden yararlanmayı düşler. Gandalf ile Galadriel ise kendi kudretleriyle birleştiğinde bu gücün neye dönüşebileceğini bilir. Tolkien'in anlattığı cazibe, kötü niyetli insanlara özgü değildir; iyi niyet de tahakküm arzusuna karşı tek başına yeterli olmaz.",
          "Gollum's long possession, Bilbo's reluctance to surrender the Ring and Frodo's growing burden illustrate different effects. Boromir imagines saving Gondor; Gandalf and Galadriel fear combining it with their own power. Good intentions alone offer no protection.",
          "Gollums langer Besitz, Bilbos Schwierigkeiten beim Verzicht und Frodos wachsende Last zeigen unterschiedliche Wirkungen. Boromir will Gondor retten; Gandalf und Galadriel fürchten die Verbindung mit ihrer eigenen Macht. Gute Absichten bieten keinen Schutz."
        ]
      ],
      [
        [
          "Savaş meydanından Shire'a",
          "From Isildur to Frodo",
          "Von Isildur zu Frodo"
        ],
        [
          "Son İttifak'ın Sauron'a karşı kazandığı zaferin ardından Isildur yüzüğü alır. Ferah Çayırlar'daki felakette kaybolan yüzük, çok sonra Déagol tarafından bulunur ve Sméagol'un eline geçer. Yüzyıllar sonra Dumanlı Dağlar'da Bilbo'nun karşısına çıkar; ardından Frodo'ya kalır. Böylece İkinci Çağ'ın büyük iktidar mücadelesinden doğan bir nesne, Shire'ın görünüşte sıradan hayatına kadar ulaşır.",
          "After the Last Alliance defeats Sauron, Isildur takes the Ring. Lost at the Gladden Fields, it is found by Déagol and taken by Sméagol. Centuries later Bilbo discovers it and leaves it to Frodo, bringing the Second Age's political legacy into ordinary life in the Shire.",
          "Nach dem Sieg des Letzten Bündnisses nimmt Isildur den Ring. Auf den Schwertelfeldern verloren, wird er von Déagol gefunden und von Sméagol genommen. Jahrhunderte später findet Bilbo ihn und hinterlässt ihn Frodo. Das politische Erbe des Zweiten Zeitalters erreicht den Alltag des Auenlands."
        ]
      ],
      [
        [
          "Merhametin mümkün kıldığı zafer",
          "Mercy and the final choice",
          "Barmherzigkeit und die letzte Entscheidung"
        ],
        [
          "Hüküm Dağı'nda Frodo yüzüğü kendi iradesiyle yok edemez. Gollum yüzüğü ele geçirdikten sonra düşer ve onun yok olmasına neden olur. Bilbo ile Frodo'nun çok daha önce gösterdiği merhamet, bu sonucun mümkün olmasını sağlamıştır. Sauron'un yüzüğe bağladığı kudretle birlikte Üç Yüzük'ün koruyucu gücü de sona erer. Bu anlatıda gerçek zafer, her şeye hükmedebilecek gücü ele geçirmekten değil, o gücün dünyadan çekilmesinden doğar.",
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
          "Dokuz yolcunun ortak kararı",
          "The decision at Rivendell",
          "Die Entscheidung in Bruchtal"
        ],
        [
          "Ayrıkvadi'de toplanan Elrond'un Divanı, Tek Yüzük'ün saklanmasını, kullanılmasını ve yok edilmesini tartışır. Frodo'nun gönüllü olarak üstlendiği sorumluluk, bu görevin en kudretli kişiye ait olması gerektiği düşüncesini tersine çevirir. Dokuz Nazgûl'e karşı dokuz yolcu yola çıkar. Fakat onların gücü bir ordunun sayısından değil, farklı becerilerin ve iradelerin ortak bir amaçta buluşmasından gelir.",
          "The Council of Elrond considers using, hiding or destroying the Ring. Frodo volunteers, placing responsibility rather than strength at the centre. Nine walkers counterbalance nine Nazgûl, but the Fellowship is not an army.",
          "Elronds Rat erörtert Benutzung, Verbergen und Vernichtung des Rings. Frodo meldet sich freiwillig; Verantwortung statt Stärke steht im Mittelpunkt. Neun Gefährten stehen neun Nazgûl gegenüber, doch die Gemeinschaft ist keine Armee."
        ]
      ],
      [
        [
          "Birbirinden farklı dokuz kader",
          "Roles of the nine",
          "Die Rollen der Neun"
        ],
        [
          "Frodo yüzüğü taşırken Sam onun en yakın desteğidir. Merry ile Pippin Shire'dan gelen dostluk bağını sürdürür. Gandalf'ın bilgeliği ve Aragorn'un rehberliği, Boromir'in Gondor'u koruma kaygısıyla aynı yolculukta buluşur. Legolas ile Gimli ise farklı halkların birikimini bir araya getirir. Hiçbiri başladığı noktada kalmaz; yolda yaşananlar, her birinin taşıdığı sorumluluğu değiştirir.",
          "Frodo bears the Ring, Sam offers closest support, and Merry and Pippin maintain friendship. Gandalf guides, Aragorn tracks and leads, Boromir represents Gondor's defensive concerns. Legolas and Gimli combine distinct skills. These roles evolve during the journey.",
          "Frodo trägt den Ring, Sam unterstützt ihn, Merry und Pippin bewahren die Freundschaft. Gandalf führt, Aragorn verfolgt Spuren und übernimmt Leitung, Boromir vertritt Gondors Verteidigung. Legolas und Gimli verbinden verschiedene Fähigkeiten. Die Rollen verändern sich."
        ]
      ],
      [
        [
          "Moria'nın karanlığı ve yolların ayrılması",
          "Moria and the breaking",
          "Moria und die Trennung"
        ],
        [
          "Caradhras üzerinden ilerleyemeyen Kardeşlik, Moria'nın karanlığına yönelir. Gandalf'ın Balrog ile karşılaşması topluluğu rehbersiz bırakır. Lothlórien kısa bir soluklanma fırsatı sunsa da Amon Hen'de Boromir'in yüzüğü istemesi ortak yolculuğu sona erdirir. Frodo ayrılırken Sam ona katılır; Boromir ise diğer hobbitleri savunurken yaşamını yitirir. Kardeşliğin dağılması, onun amacının da ortadan kalktığı anlamına gelmez.",
          "After Caradhras the group enters Moria. Gandalf's encounter with the Balrog leaves a leadership vacuum. Lothlórien offers temporary refuge. At Amon Hen Boromir seeks the Ring; Frodo decides to leave and Sam joins him. Boromir dies defending the other hobbits.",
          "Nach Caradhras betritt die Gruppe Moria. Gandalfs Begegnung mit dem Balrog hinterlässt eine Führungslücke. Lothlórien bietet Zuflucht. Am Amon Hen begehrt Boromir den Ring; Frodo geht, Sam folgt. Boromir stirbt beim Schutz der anderen Hobbits."
        ]
      ],
      [
        [
          "Ayrı yollarda süren bağlılık",
          "Separate paths, shared purpose",
          "Getrennte Wege, gemeinsames Ziel"
        ],
        [
          "Aragorn, Legolas ve Gimli kaçırılan hobbitlerin izini sürerken Frodo ile Sam Mordor'a doğru ilerler. Ayrılan yollar Rohan'ı, Entleri ve Gondor'u savaşın içine çeker. Kardeşliğin başarısı, dokuz üyesinin yolculuk boyunca yan yana kalmasında değil, birbirlerinden uzakta olsalar bile aynı amaca hizmet edebilmelerinde yatar.",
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
          "Orta Dünya'ya açılan ilk kapı",
          "First reading route",
          "Erster Leseweg"
        ],
        [
          "1937'de yayımlanan Hobbit, Bilbo'nun beklenmedik yolculuğu aracılığıyla Tolkien'in dünyasına sıcak bir giriş sunar. Ardından Yüzük Kardeşliği, İki Kule ve Kralın Dönüşü'ne geçebilirsiniz. Bu üç cilt, aslında kendi içinde altı kitaba ayrılan tek bir büyük anlatıdır. İsterseniz doğrudan Yüzüklerin Efendisi ile de başlayabilirsiniz; önce Hobbit'i okumak Bilbo'nun mirasını daha yakından tanımanızı sağlar.",
          "The Hobbit (1937) introduces Middle-earth through Bilbo. Follow with The Fellowship of the Ring, The Two Towers and The Return of the King, three volumes of one narrative divided into six books. Starting directly with The Lord of the Rings is also possible.",
          "Der Hobbit (1937) führt durch Bilbo in Mittelerde ein. Danach folgen Die Gefährten, Die zwei Türme und Die Rückkehr des Königs, drei Bände einer Erzählung in sechs Büchern. Auch der direkte Einstieg in den Herrn der Ringe ist möglich."
        ]
      ],
      [
        [
          "Silmarillion'un çağları arasında",
          "Structure of The Silmarillion",
          "Aufbau des Silmarillions"
        ],
        [
          "Silmarillion, tek bir kahramanın yolculuğundan çok bir dünyanın kadim tarihini anlatır. Ainulindalë yaratılışı, Valaquenta ruhsal güçleri, Quenta Silmarillion eski çağların savaşlarını ele alır. Akallabêth ile Númenor'a, son bölümle Güç Yüzükleri'nin tarihine ulaşırız. İlk okumada bütün isimleri ve soy ağaçlarını ezberlemek yerine haritaya, dizine ve çağların sırasına başvurmak daha keyifli bir keşif sağlar.",
          "Ainulindalë covers creation, Valaquenta spiritual powers and Quenta Silmarillion ancient wars. Akallabêth concerns Númenor and the final section the Rings of Power. On a first reading, maps, indexes and the sequence of ages are more useful than memorising genealogies.",
          "Ainulindalë behandelt die Schöpfung, Valaquenta geistige Mächte und Quenta Silmarillion alte Kriege. Akallabêth führt nach Númenor, der Schlussteil zu den Ringen der Macht. Karten, Register und Zeitalter helfen mehr als auswendig gelernte Stammbäume."
        ]
      ],
      [
        [
          "Efsanelerin daha derin katmanları",
          "Further reading",
          "Vertiefende Lektüre"
        ],
        [
          "Bitmemiş Öyküler (1980), belirli dönemleri ve karakterleri ayrıntılı biçimde keşfetmek isteyenler için değerli bir duraktır. Húrin'in Çocukları (2007) başlı başına bir trajedi sunarken Beren ile Lúthien (2017) ve Gondolin'in Düşüşü (2018), hikâyelerin farklı taslaklarını da gözler önüne serer. Númenor'un Düşüşü (2022) İkinci Çağ metinlerini kronolojik olarak bir araya getirir. On iki ciltlik History of Middle-earth ise Tolkien'in yazarlık sürecini araştıranlar için çok daha geniş bir çalışma alanıdır.",
          "Unfinished Tales (1980) deepens particular periods and characters. The Children of Húrin (2007) offers a continuous tragedy; Beren and Lúthien (2017) and The Fall of Gondolin (2018) also trace drafts. The Fall of Númenor (2022) arranges Second Age material chronologically. The twelve-volume History of Middle-earth explores textual development.",
          "Nachrichten aus Mittelerde (1980) vertieft Epochen und Figuren. Die Kinder Húrins (2007) bietet eine zusammenhängende Tragödie; Beren und Lúthien (2017) und Der Fall von Gondolin (2018) verfolgen auch Entwürfe. Der Untergang von Númenor (2022) ordnet das Zweite Zeitalter chronologisch. Die zwölfbändige History of Middle-earth untersucht die Textentwicklung."
        ]
      ],
      [
        [
          "İlginizin peşinden ilerleyin",
          "Reading by interest",
          "Lektüre nach Interesse"
        ],
        [
          "Yaratılış mitleri ilginizi çekiyorsa Ainulindalë ve Valaquenta'ya; eski krallıklar için Ek A, Ek B ve Akallabêth'e; karakterlerin trajedileri için Húrin'in Çocukları'na yönelebilirsiniz. Güç Yüzükleri'nin geçmişini araştıranlar için Silmarillion'un son bölümü ve Bitmemiş Öyküler iyi kaynaklardır. Tolkien'in eserleri arasında herkes için geçerli tek bir zorunlu okuma sırası yoktur. Merak ettiğiniz hikâyeden ilerlemek de bu evreni keşfetmenin güzel bir yoludur.",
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
          "Sinemada Orta Dünya'nın ilk büyük yolculuğu",
          "Release order",
          "Kinostart-Reihenfolge"
        ],
        [
          "Peter Jackson'ın Yüzük Kardeşliği (2001), İki Kule (2002) ve Kralın Dönüşü (2003) filmleri ilk üçlemeyi oluşturur. Ardından Hobbit: Beklenmedik Yolculuk (2012), Smaug'un Çorak Toprakları (2013) ve Beş Ordunun Savaşı (2014) geldi. Vizyon sırasıyla izlemek, yönetmenin Orta Dünya'yı sinemada nasıl tanıttığını ve daha sonra geçmişine nasıl döndüğünü görmenizi sağlar.",
          "The Fellowship of the Ring (2001), The Two Towers (2002) and The Return of the King (2003) form the first trilogy. The Hobbit films follow: An Unexpected Journey (2012), The Desolation of Smaug (2013) and The Battle of the Five Armies (2014). This order shows how the director first introduced the world.",
          "Die Gefährten (2001), Die zwei Türme (2002) und Die Rückkehr des Königs (2003) bilden die erste Trilogie. Danach folgen Eine unerwartete Reise (2012), Smaugs Einöde (2013) und Die Schlacht der Fünf Heere (2014). Diese Reihenfolge zeigt die ursprüngliche Einführung der Welt."
        ]
      ],
      [
        [
          "Bilbo'dan Frodo'ya uzanan rota",
          "Story order and editions",
          "Handlungsreihenfolge und Fassungen"
        ],
        [
          "Olayları kronolojik sırayla takip etmek istiyorsanız Hobbit üçlemesiyle başlayabilirsiniz. Sinema sürümleri daha sıkı bir anlatım temposuna sahipken genişletilmiş sürümler karakterlere ve dünyaya daha fazla zaman ayırır. İlk izleyişte sinema sürümlerini, yeniden izlerken genişletilmiş filmleri tercih edebilirsiniz. Her iki sürüm de Tolkien'in kitaplarının birer sinema yorumudur.",
          "For chronological viewing from Bilbo to Frodo, watch The Hobbit trilogy first. Theatrical cuts offer tighter pacing and extended cuts more character detail. Theatrical editions suit a first viewing, extended editions a revisit. Both are adaptations of the books.",
          "Für die chronologische Reise von Bilbo zu Frodo zuerst die Hobbit-Trilogie ansehen. Kinofassungen bieten strafferes Tempo, Langfassungen mehr Figurendetails. Kinofassungen eignen sich zum Einstieg, Langfassungen zum Wiedersehen. Beide sind Buchadaptionen."
        ]
      ],
      [
        [
          "Jackson'dan önce ve sonra",
          "Animation and television",
          "Animation und Fernsehen"
        ],
        [
          "Orta Dünya'nın ekran geçmişi yalnızca iki üçlemeden ibaret değildir. Rankin/Bass'ın Hobbit (1977) ve Kralın Dönüşü (1980) animasyonlarıyla Ralph Bakshi'nin Yüzüklerin Efendisi (1978) filmi, farklı dönemlerin görsel yorumlarını sunar. The War of the Rohirrim (2024), Helm Hammerhand'ın çağından esinlenen ayrı bir animasyon filmidir. The Rings of Power (2022'de başlayan dizi) ise İkinci Çağ'a yönelir; kitapların kronolojisiyle birebir aynı yolu izlemez.",
          "Rankin/Bass's animated The Hobbit (1977) and The Return of the King (1980), and Ralph Bakshi's The Lord of the Rings (1978), offer different approaches. The War of the Rohirrim (2024) draws on Helm Hammerhand's era. The Rings of Power (2022) depicts the Second Age without reproducing book chronology.",
          "Rankin/Bass' Zeichentrickfilme The Hobbit (1977) und The Return of the King (1980) sowie Ralph Bakshis The Lord of the Rings (1978) bieten andere Ansätze. The War of the Rohirrim (2024) greift Helm Hammerhands Zeit auf. The Rings of Power (2022) behandelt das Zweite Zeitalter ohne identische Buchchronologie."
        ]
      ],
      [
        [
          "Bir uyarlamayı kendi diliyle okumak",
          "Adaptation versus books",
          "Adaption und Buchvorlage"
        ],
        [
          "Jackson'ın ilk üçlemesinde Tom Bombadil'in hikâyesi yer almaz; Hobbit filmlerinde ise kısa romanın anlatısı genişletilmiştir. Bu kararların her biri süre, tempo ve karakter odağı gibi sinemasal tercihlerle ilişkilidir. Kitap ve film arasındaki farkları yalnızca bir hata listesi olarak görmek yerine hangi temaların öne çıkarıldığına bakmak daha anlamlıdır. Orta Dünya'nın tarihi için Tolkien'in metinlerini, ekran anlatısını yorumlamak içinse ilgili uyarlamayı temel almak gerekir.",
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
