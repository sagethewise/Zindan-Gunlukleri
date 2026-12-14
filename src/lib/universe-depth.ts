import type {Locale} from "./i18n";
type Localized=[string,string,string];
type Entry={sections:[Localized,Localized][];sources:{title:string;url?:string}[]};
const entries:Record<string,Entry>={
  "harry-potter/hogwarts": {
    "sections": [
      [
        [
          "Kurucuların mirası",
          "The founders’ legacy",
          "Das Erbe der Gründer"
        ],
        [
          "Godric Gryffindor, Helga Hufflepuff, Rowena Ravenclaw ve Salazar Slytherin okulu farklı eğitim anlayışlarıyla kurdu. Slytherin’in büyücü soyuna ilişkin görüşü diğer kurucularla çatışmasına yol açtı. Bu anlaşmazlık, bina rekabetinin basit bir okul yarışından daha eski bir geçmişi olduğunu gösterir.",
          "Godric Gryffindor, Helga Hufflepuff, Rowena Ravenclaw and Salazar Slytherin founded the school with different educational ideals. Slytherin’s views on magical ancestry brought him into conflict with the others. House rivalry thus has a history deeper than school competition.",
          "Godric Gryffindor, Helga Hufflepuff, Rowena Ravenclaw und Salazar Slytherin gründeten die Schule mit verschiedenen Idealen. Slytherins Ansichten zur magischen Abstammung führten zum Konflikt. Der Häuserwettstreit hat daher eine tiefere Geschichte."
        ]
      ],
      [
        [
          "Seçmen Şapka ve kişilik",
          "Sorting and identity",
          "Auswahl und Identität"
        ],
        [
          "Şapka yalnızca yetenekleri değil öğrencinin değerlerini ve tercihlerini de dikkate alır. Harry’nin Slytherin’e gitmek istememesi bunun ilk romandaki açık örneğidir. Binalar karakterin değişmez ahlaki kaderi değildir; aynı binadan çok farklı insanlar çıkabilir.",
          "The Hat considers values and preferences as well as abilities. Harry’s wish not to enter Slytherin is an early illustration. Houses are not fixed moral destinies: very different people can emerge from the same house.",
          "Der Hut berücksichtigt Werte und Wünsche ebenso wie Fähigkeiten. Harrys Wunsch, nicht nach Slytherin zu kommen, zeigt dies früh. Häuser sind kein unveränderliches moralisches Schicksal."
        ]
      ],
      [
        [
          "Okul yaşamı",
          "Life at school",
          "Schulalltag"
        ],
        [
          "Ortak salonlar, bina puanları ve Quidditch öğrencilerin aidiyetini güçlendirir. Aynı sistem rekabeti ve önyargıyı da besleyebilir. Seriyi okurken bina kimliği ile bireysel seçimlerin nerede birbirinden ayrıldığını izlemek, karakterlerin davranışlarını anlamayı kolaylaştırır.",
          "Common rooms, house points and Quidditch reinforce belonging, but can also encourage rivalry and prejudice. Tracking where house identity diverges from individual choices helps explain the characters’ behaviour.",
          "Gemeinschaftsräume, Hauspunkte und Quidditch stärken Zugehörigkeit, können aber auch Rivalität und Vorurteile fördern. Die Trennung von Hausidentität und persönlichen Entscheidungen erklärt viele Figuren."
        ]
      ]
    ],
    "sources": [
      {
        "title": "Harry Potter and the Philosopher’s Stone; Chamber of Secrets"
      }
    ]
  },
  "harry-potter/trio": {
    "sections": [
      [
        [
          "Üç farklı bakış",
          "Three perspectives",
          "Drei Perspektiven"
        ],
        [
          "Harry büyü dünyasına dışarıdan gelir; Ron onun geleneklerini bilir, Hermione sistemli çalışma yoluyla bilgi edinir. İlk kitapta bu üç bakış birbirini tamamlar. Harry’nin sezgisi, Ron’un kültürel bilgisi ve Hermione’nin araştırma becerisi, sorunların tek bir kahraman tarafından çözülemeyeceğini gösterir.",
          "Harry enters the magical world as an outsider, Ron knows its customs, and Hermione learns through systematic study. Their complementary perspectives establish that problems cannot be solved by a lone hero.",
          "Harry betritt die Zauberwelt als Außenseiter, Ron kennt ihre Bräuche, Hermine lernt systematisch. Ihre unterschiedlichen Perspektiven zeigen, dass ein einzelner Held nicht jedes Problem lösen kann."
        ]
      ],
      [
        [
          "Dostluk ve çatışma",
          "Friendship and conflict",
          "Freundschaft und Konflikt"
        ],
        [
          "Üçlünün yakınlığı sürekli anlaşmaları anlamına gelmez. Rekabet, kıskançlık, kurallara yaklaşım ve aile koşulları aralarında gerilim yaratır. Romanlar bu anlaşmazlıkları dostluğun yokluğu olarak değil, onu sınayan deneyimler olarak kullanır.",
          "Their closeness does not imply constant agreement. Rivalry, jealousy, attitudes to rules and family circumstances create tension. The novels use disagreement to test friendship rather than deny it.",
          "Nähe bedeutet nicht ständige Einigkeit. Rivalität, Eifersucht, Regeln und familiäre Umstände schaffen Spannungen. Die Romane nutzen Konflikte als Prüfung der Freundschaft."
        ]
      ],
      [
        [
          "Becerilerin birbirini tamamlaması",
          "Complementary skills",
          "Ergänzende Fähigkeiten"
        ],
        [
          "İlk kitabın sonundaki engeller, farklı yeteneklerin önemini somutlaştırır. Satrançta Ron’un, mantık bulmacasında Hermione’nin katkısı belirleyicidir. Bu sahneler serinin birlikte hareket etmenin önemini daha ilk yıldan gösterir.",
          "The final obstacles of the first book demonstrate complementary skills: Ron contributes chess strategy and Hermione solves the logic puzzle. These scenes establish the series’ emphasis on collective action.",
          "Die letzten Hindernisse des ersten Buches zeigen ergänzende Fähigkeiten: Ron hilft beim Schach, Hermine beim Logikrätsel. Damit entsteht früh das Motiv gemeinsamen Handelns."
        ]
      ]
    ],
    "sources": [
      {
        "title": "Harry Potter — novels 1–7"
      }
    ]
  },
  "harry-potter/books": {
    "sections": [
      [
        [
          "İlk üç yıl",
          "The first three years",
          "Die ersten drei Jahre"
        ],
        [
          "Felsefe Taşı büyü dünyasının kurallarını, Sırlar Odası okulun geçmişini ve soy ayrımcılığını, Azkaban Tutsağı ise Harry’nin ailesinin geçmişine dair daha karmaşık bir bakışı tanıtır. Bu kitapları sırayla okumak sonraki ciltlerde önem kazanacak ayrıntıların doğal biçimde öğrenilmesini sağlar.",
          "Philosopher’s Stone introduces magical society, Chamber of Secrets explores school history and ancestry prejudice, and Prisoner of Azkaban complicates Harry’s understanding of his family. Reading in order allows later clues to develop naturally.",
          "Stein der Weisen führt in die Zauberwelt ein, Kammer des Schreckens behandelt Schulgeschichte und Herkunftsvorurteile, Gefangener von Askaban erweitert Harrys Familiengeschichte. Die Reihenfolge lässt spätere Hinweise natürlich entstehen."
        ]
      ],
      [
        [
          "Dönüm noktası",
          "The turning point",
          "Der Wendepunkt"
        ],
        [
          "Ateş Kadehi ile hikâye artık okulun sınırlarını aşar. Üçbüyücü Turnuvası farklı büyü geleneklerini tanıtır; Zümrüdüanka Yoldaşlığı kurumların bilgi ve otorite üzerindeki etkisini işler. Bu aşamada macera romanı siyasi ve toplumsal sorunlar hikâyede daha fazla yer tutar.",
          "Goblet of Fire expands the story beyond school through the Triwizard Tournament. Order of the Phoenix examines institutions, information and authority. The adventure gains a more explicit political and social dimension.",
          "Feuerkelch erweitert die Handlung durch das Trimagische Turnier über die Schule hinaus. Orden des Phönix untersucht Institutionen, Information und Autorität. Das Abenteuer erhält eine politische und gesellschaftliche Dimension."
        ]
      ],
      [
        [
          "Son iki cilt ve ek eserler",
          "The final volumes and companion works",
          "Die letzten Bände und Begleitwerke"
        ],
        [
          "Melez Prens geçmişe ilişkin araştırmaları, Ölüm Yadigârları ise önceki yıllarda kurulan bağlantıları merkeze alır. Çağlar Boyu Quidditch, Fantastik Canavarlar ve Beedle’ın Hikâyeleri yan okuma olarak değerlendirilebilir. Lanetli Çocuk ise yedi romanın devamında geçen bir tiyatro metnidir; romanlarla aynı anlatım biçimine sahip değildir.",
          "Half-Blood Prince centres on investigating the past, and Deathly Hallows brings together earlier connections. Quidditch Through the Ages, Fantastic Beasts and The Tales of Beedle the Bard are optional companions. Cursed Child is a later stage script, not a novel in the same format.",
          "Halbblutprinz konzentriert sich auf Nachforschungen zur Vergangenheit, Heiligtümer des Todes verbindet frühere Hinweise. Quidditch im Wandel der Zeiten, Phantastische Tierwesen und Beedles Märchen sind Ergänzungen. Das verwunschene Kind ist ein späteres Bühnenstück, kein Roman desselben Formats."
        ]
      ]
    ],
    "sources": [
      {
        "title": "J. K. Rowling — Harry Potter novels, 1997–2007"
      }
    ]
  },
  "harry-potter/films": {
    "sections": [
      [
        [
          "Sekiz filmin yapısı",
          "Structure of eight films",
          "Aufbau der acht Filme"
        ],
        [
          "İlk altı roman birer film olarak uyarlandı; son roman iki bölüme ayrıldı. Yönetmen değişiklikleri görsel tonun gelişimini etkiledi: Chris Columbus ilk iki filmi, Alfonso Cuarón üçüncüyü, Mike Newell dördüncüyü ve David Yates son dört filmi yönetti.",
          "The first six novels became one film each; the final novel was divided into two. Directors shaped the changing tone: Chris Columbus directed the first two, Alfonso Cuarón the third, Mike Newell the fourth and David Yates the final four.",
          "Die ersten sechs Romane wurden jeweils einmal verfilmt, der letzte in zwei Teilen. Chris Columbus führte bei den ersten beiden Regie, Alfonso Cuarón beim dritten, Mike Newell beim vierten und David Yates bei den letzten vier."
        ]
      ],
      [
        [
          "Roman ve film farkları",
          "Novel and film differences",
          "Unterschiede zwischen Roman und Film"
        ],
        [
          "Filmler iç monologları, okul yaşamının yan olaylarını ve bazı karakterlerin geçmişini kısaltır. Üçüncü romandaki Çapulcuların geçmişi buna iyi bir örnektir. Kitapları ve filmleri birbirinin yerine geçen kaynaklar olarak değil, her birini kendi anlatım dili içinde değerlendirmek daha doğru olur.",
          "The films compress inner monologue, school subplots and some character histories. The Marauders’ backstory in the third novel illustrates this. Books and films should be treated as distinct narrative forms rather than interchangeable sources.",
          "Die Filme kürzen innere Monologe, Schulnebenhandlungen und Vorgeschichten. Die Geschichte der Rumtreiber im dritten Roman ist ein Beispiel. Bücher und Filme sind verschiedene Erzählformen."
        ]
      ],
      [
        [
          "Fantastik Canavarlar rotası",
          "Fantastic Beasts route",
          "Der Weg durch Phantastische Tierwesen"
        ],
        [
          "Newt Scamander’ın maceraları ana seriden önceki büyü dünyasını, uluslararası kurumları ve Grindelwald dönemini işler. Yeni başlayanlar için önce sekiz Harry Potter filmini tamamlamak, ardından bu üç filme geçmek daha anlaşılır bir bağlam sağlar.",
          "Newt Scamander’s adventures explore an earlier magical world, international institutions and Grindelwald’s era. Newcomers may find it easier to complete the eight Harry Potter films before watching these three films.",
          "Newt Scamanders Abenteuer behandeln eine frühere Zauberwelt, internationale Institutionen und Grindelwalds Zeit. Für Einsteiger bietet es sich an, zuerst die acht Harry-Potter-Filme und danach diese drei Filme anzusehen."
        ]
      ]
    ],
    "sources": [
      {
        "title": "Warner Bros. — Harry Potter film series (2001–2011); Fantastic Beasts films"
      }
    ]
  },
  "harry-potter/cursed-child": {
    "sections": [
      [
        [
          "Yeni kuşağın çatışması",
          "The next generation’s conflict",
          "Der Konflikt der nächsten Generation"
        ],
        [
          "Albus Severus Potter, ünlü babasının gölgesinde kendi kimliğini bulmaya çalışır. Scorpius Malfoy ile arkadaşlığı iki ailenin geçmişteki düşmanlığını yeniden düşünmeye açar. Eserin temel çatışması, çocukların ebeveynlerinin geçmişinden bağımsız bir hayat kurup kuramayacağıdır.",
          "Albus Severus Potter struggles to define himself in his famous father’s shadow. His friendship with Scorpius Malfoy reopens the history of two rival families. The central conflict concerns whether children can build lives beyond their parents’ pasts.",
          "Albus Severus Potter sucht seine Identität im Schatten seines berühmten Vaters. Seine Freundschaft mit Scorpius Malfoy hinterfragt die Feindschaft der Familien. Im Zentrum steht die Frage nach einem Leben unabhängig von der Vergangenheit der Eltern."
        ]
      ],
      [
        [
          "Zaman yolculuğunun sonuçları",
          "Consequences of time travel",
          "Folgen der Zeitreise"
        ],
        [
          "Albus ve Scorpius, Cedric Diggory’nin ölümünü önleme girişiminde geçmişe müdahale eder. Değişiklikler öngörmedikleri alternatif gelecekler yaratır. Delphi’nin Voldemort ile Bellatrix’in kızı olduğunun ortaya çıkması, geçmişi değiştirme girişiminin başka bir amaca hizmet ettiğini açığa çıkarır.",
          "Albus and Scorpius intervene in the past to prevent Cedric Diggory’s death. Their changes create unforeseen alternate futures. The revelation that Delphi is the daughter of Voldemort and Bellatrix exposes a different purpose behind the attempt to alter history.",
          "Albus und Scorpius greifen in die Vergangenheit ein, um Cedric Diggorys Tod zu verhindern. Es entstehen unerwartete alternative Zukünfte. Die Enthüllung, dass Delphi die Tochter Voldemorts und Bellatrix’ ist, zeigt ein anderes Ziel hinter der Manipulation."
        ]
      ],
      [
        [
          "Sahne metni olarak okumak",
          "Reading a stage script",
          "Lektüre als Bühnenstück"
        ],
        [
          "Metin, diyaloglar ve sahne yönergeleriyle ilerler; romanlardaki ayrıntılı iç dünyayı aynı biçimde sunmaz. Jack Thorne’un yazdığı oyun, J. K. Rowling, John Tiffany ve Thorne’un hikâyesine dayanır. Zaman yolculuğu kurallarına ilişkin farklılıklar tartışılırken yedi roman ile tiyatro anlatımının ayrılması yararlıdır.",
          "The script advances through dialogue and stage directions rather than novelistic interiority. Jack Thorne wrote the play from a story by Rowling, John Tiffany and Thorne. Discussions of time-travel differences benefit from separating the seven novels from the stage narrative.",
          "Das Stück arbeitet mit Dialogen und Regieanweisungen statt romanartiger Innensicht. Jack Thorne schrieb es nach einer Geschichte von Rowling, John Tiffany und Thorne. Bei Zeitreiseregeln hilft die Unterscheidung zwischen Romanen und Bühnenhandlung."
        ]
      ]
    ],
    "sources": [
      {
        "title": "Harry Potter and the Cursed Child — stage script, Jack Thorne"
      }
    ]
  },
  "black-clover/grimoires": {
    "sections": [
      [
        [
          "Yaprakların anlamı",
          "Meaning of the leaves",
          "Bedeutung der Blätter"
        ],
        [
          "Clover Krallığı’nda üç yaprak yaygın grimoire biçimidir; dört yaprak nadir şansla ilişkilendirilir. Beşinci yaprak ise şeytanla bağlantılı bir dönüşümü işaret eder. Grimoire büyücünün gelişimiyle yeni büyüler kazanabilir; yalnızca bir güç seviyesi göstergesi değildir.",
          "Three leaves are common in Clover, while four are associated with rare good fortune. A fifth marks a transformation associated with a devil. Grimoires can acquire new spells as their owners develop; they are more than power rankings.",
          "Drei Blätter sind in Clover üblich, vier stehen für seltenes Glück. Ein fünftes kennzeichnet eine mit einem Teufel verbundene Veränderung. Grimoires können mit ihren Besitzern neue Zauber entwickeln."
        ]
      ],
      [
        [
          "Licht ve Liebe bağlantısı",
          "Licht and Liebe",
          "Licht und Liebe"
        ],
        [
          "Asta’nın kitabı bir zamanlar elf Licht’e ait dört yapraklı grimoire idi. Umutsuzlukla beş yapraklı hale gelen kitap daha sonra Liebe’nin içine mühürlendiği nesne oldu. Liebe’nin anti-magic gücü, Asta’nın kendi mana eksikliğiyle birlikte kılıçları kullanabilmesini sağlar.",
          "Asta’s book was once Licht’s four-leaf grimoire. Transformed through despair into a five-leaf book, it later became the object in which Liebe was sealed. Liebe’s anti-magic and Asta’s lack of mana enable his use of its swords.",
          "Astas Buch war einst Lichts vierblättriges Grimoire. Durch Verzweiflung wurde es fünfblättrig; später wurde Liebe darin versiegelt. Liebes Antimagie und Astas fehlendes Mana ermöglichen den Gebrauch der Schwerter."
        ]
      ],
      [
        [
          "Anti-magic'in sınırları",
          "Limits of anti-magic",
          "Grenzen der Antimagie"
        ],
        [
          "Anti-magic büyüyü etkisizleştirebilir ama Asta’nın zamanlama, fiziksel güç ve takım desteğine ihtiyacını ortadan kaldırmaz. Kılıçların farklı işlevleri, her çatışmanın aynı yöntemle çözülemeyeceğini gösterir. Bu nedenle grimoire'ın hikâyesi yalnızca güçlü bir silah değil, dışlanmış iki karakterin işbirliği hakkındadır.",
          "Anti-magic can neutralise magic but does not remove Asta’s need for timing, physical strength and teamwork. The swords’ different functions prevent every encounter being solved identically. The grimoire tells a story of cooperation between two outsiders.",
          "Antimagie neutralisiert Magie, ersetzt aber weder Timing noch Kraft oder Teamarbeit. Unterschiedliche Schwertfunktionen verlangen verschiedene Lösungen. Das Grimoire erzählt auch von der Zusammenarbeit zweier Außenseiter."
        ]
      ]
    ],
    "sources": [
      {
        "title": "Yūki Tabata — Black Clover, volume 1; Elf Reincarnation and Devil Binding arcs"
      }
    ]
  },
  "black-clover/rivals": {
    "sections": [
      [
        [
          "Aynı hedef, farklı koşullar",
          "One goal, different circumstances",
          "Ein Ziel, verschiedene Voraussetzungen"
        ],
        [
          "Asta ile Yuno aynı kilisede büyür ve Büyücü Kral olmayı ister. Yuno’nun doğal mana yeteneğine karşı Asta fiziksel eğitimle ilerler. Bu başlangıç, toplumun gücün ve toplumsal konumun nasıl değerlendirildiğini sorgulatır.",
          "Asta and Yuno grow up at the same church and aspire to become Wizard King. Yuno has natural magical talent while Asta develops through physical training. Their contrasting starts question society’s measures of power and status.",
          "Asta und Yuno wachsen in derselben Kirche auf und wollen König der Magier werden. Yuno besitzt magisches Talent, Asta trainiert körperlich. Ihre Ausgangslagen hinterfragen gesellschaftliche Maßstäbe für Macht und Status."
        ]
      ],
      [
        [
          "Rekabetin işlevi",
          "The function of rivalry",
          "Die Funktion der Rivalität"
        ],
        [
          "Yuno’nun Asta’yı gerçek rakip olarak görmesi, çevresinin onu küçümsemesine karşı önemli bir duruştur. İkili rekabeti düşmanlığa dönüştürmek yerine ilerleme ölçütü olarak kullanır. Ayrı şövalye birliklerine girmeleri farklı çalışma kültürlerini de görünür kılar.",
          "Yuno’s recognition of Asta as a genuine rival counters others’ contempt. Their rivalry serves as a measure of progress rather than hostility. Joining different squads exposes contrasting organisational cultures.",
          "Yunos Anerkennung Astas als echten Rivalen widerspricht der Geringschätzung anderer. Rivalität dient dem Fortschritt statt Feindschaft. Unterschiedliche Ritterorden zeigen verschiedene Arbeitskulturen."
        ]
      ],
      [
        [
          "Liderlik anlayışı",
          "Approaches to leadership",
          "Verständnis von Führung"
        ],
        [
          "Büyücü Kral olma hedefi yalnızca dövüş gücü değil toplumun güvenini kazanmayı ve insanları korumayı da gerektirir. Asta’nın dayanışma arayışı ile Yuno’nun sakin kararlılığı, aynı hedefin farklı liderlik biçimleriyle takip edilebildiğini gösterir.",
          "The Wizard King ambition involves recognition and responsibility, not merely combat strength. Asta’s solidarity and Yuno’s quiet determination show that the same goal permits different leadership styles.",
          "Das Ziel umfasst Anerkennung und Verantwortung, nicht nur Kampfstärke. Astas Solidarität und Yunos ruhige Entschlossenheit zeigen unterschiedliche Führungsstile."
        ]
      ]
    ],
    "sources": [
      {
        "title": "Black Clover — volume 1; Magic Knights Entrance arc"
      }
    ]
  },
  "black-clover/manga": {
    "sections": [
      [
        [
          "İlk cildin görevi",
          "Purpose of volume one",
          "Aufgabe des ersten Bandes"
        ],
        [
          "İlk cilt Hage, grimoire töreni ve Büyü Şövalyeleri seçmeleriyle dünyanın sınıfsal düzenini tanıtır. Asta’nın mana kullanamaması, yalnızca kişisel bir engel değil büyüye dayalı toplumda kabul görme sorunudur.",
          "Volume one introduces Hage, the grimoire ceremony and Magic Knights selection, establishing social hierarchy. Asta’s inability to use mana is both a personal obstacle and a problem of belonging.",
          "Band eins führt Hage, die Grimoire-Zeremonie und die Ritterprüfung ein. Astas fehlendes Mana ist sowohl ein persönliches Hindernis als auch eine Frage gesellschaftlicher Zugehörigkeit."
        ]
      ],
      [
        [
          "Manga anlatım dili",
          "Visual storytelling",
          "Visuelle Erzählweise"
        ],
        [
          "Tabata hareketi panel sınırları, hız çizgileri ve geniş saldırı kompozisyonlarıyla aktarır. Dövüşlerde mekânın nasıl kurulduğuna dikkat etmek anti-magic ile diğer büyü türlerinin etkileşimini takip etmeyi kolaylaştırır.",
          "Tabata conveys motion through panel boundaries, speed lines and expansive attack compositions. Tracking spatial relationships helps readers follow interactions between anti-magic and other magic.",
          "Tabata vermittelt Bewegung durch Panelgrenzen, Tempolinien und große Angriffskompositionen. Räumliche Orientierung erleichtert das Verständnis der Wechselwirkungen zwischen Antimagie und anderen Zaubern."
        ]
      ],
      [
        [
          "Okuma sırası",
          "Reading order",
          "Lesereihenfolge"
        ],
        [
          "Ana manga ciltlerini numara sırasıyla okumak yeterlidir. Anime, bazı karşılaşmaları genişletebilir veya ek sahneler sunabilir. Bir karakterin geçmişini araştırırken manga bölümünü temel almak ve anime eklerini ayrı değerlendirmek, kronolojinin karışmasını önler.",
          "Read the numbered manga volumes in order. The anime may expand encounters or add scenes. For character history, use manga chapters as the baseline and distinguish anime additions to avoid chronology confusion.",
          "Die nummerierten Manga-Bände werden der Reihe nach gelesen. Der Anime kann Begegnungen erweitern oder Szenen ergänzen. Für Figurenbiografien dienen Manga-Kapitel als Grundlage; Anime-Ergänzungen bleiben getrennt."
        ]
      ]
    ],
    "sources": [
      {
        "title": "VIZ — Black Clover; Yūki Tabata, volume 1"
      }
    ]
  },
  "black-clover/anime": {
    "sections": [
      [
        [
          "Kara Boğalar'ın rolü",
          "The Black Bulls’ role",
          "Die Rolle der Schwarzen Stiere"
        ],
        [
          "Yami’nin birliği, diğer ekiplerin dışladığı kişileri bir araya getirir. Noelle’in büyü kontrolüyle mücadelesi ve Asta’nın mana eksikliği, potansiyelin ilk izlenimle ölçülemeyeceğini gösterir. Takım üyelerinin tek başlarına aşamadıkları sorunları zamanla birlikte çözmeyi öğrenirler.",
          "Yami’s squad gathers people overlooked by other teams. Noelle’s difficulty controlling magic and Asta’s lack of mana show that first impressions cannot measure potential. Individual difficulties eventually become part of collective strength.",
          "Yamis Orden versammelt von anderen übersehene Menschen. Noelles Kontrollprobleme und Astas fehlendes Mana zeigen die Grenzen erster Eindrücke. Persönliche Schwierigkeiten werden zu gemeinsamer Stärke."
        ]
      ],
      [
        [
          "Hikâye ve güç gelişimi",
          "Story and power development",
          "Handlung und Kraftentwicklung"
        ],
        [
          "İlk görevler takımın işleyişini kurarken sonraki çatışmalar krallıklar arası ilişkileri ve elflerin geçmişini açar. Yeni dönüşümler ve büyüler, karakterlerin geçmişte yaşadığı başarısızlıkların ardından gelişir. Bu nedenle yalnızca büyük dövüşleri izlemek, gelişimin nedenlerini kaçırmaya yol açabilir.",
          "Early missions establish teamwork; later conflicts reveal relations between kingdoms and Elven history. New forms and spells connect to earlier failures. Watching only major battles can obscure why characters develop.",
          "Frühe Aufgaben etablieren Teamarbeit, spätere Konflikte zeigen Beziehungen der Königreiche und Elfengeschichte. Neue Formen und Zauber hängen mit früheren Misserfolgen zusammen. Nur große Kämpfe anzusehen lässt Entwicklungsgründe fehlen."
        ]
      ],
      [
        [
          "Film ve ana seri",
          "Film and main series",
          "Film und Hauptserie"
        ],
        [
          "Sword of the Wizard King, önceki Büyücü Kralların mirasını işleyen özgün bir film hikâyesidir. Ana animeyi tamamladıktan sonra izlemek yeteneklerin erken açığa çıkmasını önler. Filmdeki olayları manga bölüm sırasına birebir yerleştirmek gerekmez.",
          "Sword of the Wizard King is an original film story about the legacy of past Wizard Kings. Watching after the television run avoids early ability reveals. Its events need not be assigned to an exact manga chapter.",
          "Sword of the Wizard King erzählt eine eigene Filmhandlung über frühere Magierkönige. Nach der Fernsehserie gesehen vermeidet er frühe Fähigkeitsenthüllungen. Eine exakte Zuordnung zu Manga-Kapiteln ist nicht nötig."
        ]
      ]
    ],
    "sources": [
      {
        "title": "Black Clover — television anime episodes 1–170; Sword of the Wizard King"
      }
    ]
  },
  "frieren/meteor": {
    "sections": [
      [
        [
          "On yıllık yolculuk",
          "A decade of travel",
          "Zehn Jahre Reise"
        ],
        [
          "Himmel, Heiter, Eisen ve Frieren Şeytan Kral’ın yenilgisinden sonra başkente döner. İnsanlar için büyük bir hayat dönemi olan on yıl, uzun ömürlü Frieren için kısa görünür. Seri geleneksel fantastik maceranın sonunda başlayarak zaferin ardından kalan ilişkilere odaklanır.",
          "Himmel, Heiter, Eisen and Frieren return after defeating the Demon King. Ten years are substantial for humans but brief to long-lived Frieren. The series begins where conventional fantasy adventures end and examines relationships left after victory.",
          "Himmel, Heiter, Eisen und Frieren kehren nach dem Sieg über den Dämonenkönig zurück. Zehn Jahre sind für Menschen bedeutend, für Frieren kurz. Die Serie beginnt am Ende eines üblichen Fantasy-Abenteuers und untersucht die verbleibenden Beziehungen."
        ]
      ],
      [
        [
          "Elli yıllık ayrılık",
          "Fifty years apart",
          "Fünfzig Jahre Trennung"
        ],
        [
          "Frieren arkadaşlarına bir sonraki göktaşı yağmurunda yeniden buluşmayı önerir. Döndüğünde Himmel yaşlanmıştır. İkinci seyir, aynı gökyüzü altında insanların değiştiğini gösterir. Himmel’in ölümü Frieren’in onu yeterince tanımadığına ilişkin pişmanlığını görünür kılar.",
          "Frieren proposes meeting for the next meteor shower. When she returns, Himmel has aged. The second viewing reveals human change beneath the same sky. Himmel’s death makes her regret at not knowing him better explicit.",
          "Frieren schlägt ein Treffen beim nächsten Sternschnuppenregen vor. Bei ihrer Rückkehr ist Himmel gealtert. Der zweite Blick zeigt menschlichen Wandel unter demselben Himmel. Himmels Tod macht ihr Bedauern deutlich, ihn nicht besser gekannt zu haben."
        ]
      ],
      [
        [
          "Zamanın yeni anlamı",
          "A new meaning of time",
          "Eine neue Bedeutung der Zeit"
        ],
        [
          "Sonraki yolculuk eski anıların bugünkü karşılıklarını keşfetmeye dönüşür. Heykeller, çiçekler ve sıradan sözler bir zamanlar önemsiz görünen anları yeniden anlamlandırır. Frieren’in gelişimi daha güçlü bir büyücü olmaktan çok başkalarının zamanına dikkat etmeyi öğrenmesidir.",
          "The later journey discovers present meanings of old memories. Statues, flowers and ordinary remarks transform moments once considered insignificant. Frieren’s growth concerns attention to others’ time more than magical strength.",
          "Die spätere Reise entdeckt heutige Bedeutungen alter Erinnerungen. Statuen, Blumen und beiläufige Worte verwandeln einst unwichtige Momente. Frierens Entwicklung betrifft Aufmerksamkeit für die Zeit anderer mehr als magische Stärke."
        ]
      ]
    ],
    "sources": [
      {
        "title": "Frieren: Beyond Journey’s End — manga volume 1; anime episode 1"
      }
    ]
  },
  "frieren/fern": {
    "sections": [
      [
        [
          "Heiter'in öğrencisi",
          "Heiter’s ward",
          "Heiters Schützling"
        ],
        [
          "Fern savaşın ardından Heiter tarafından büyütülür. Büyü öğrenmek onun bağımsız yaşayabilmesi için somut bir araçtır. Frieren’in eğitiminde tekrar ve sabır, büyük büyü gösterilerinden daha önemli yer tutar.",
          "Fern is raised by Heiter after war. Learning magic is a practical means of gaining independence. Repetition and patience matter more than spectacular spells in Frieren’s teaching.",
          "Fern wächst nach dem Krieg bei Heiter auf. Magie ermöglicht ihr ein unabhängiges Leben. Wiederholung und Geduld sind in Frierens Unterricht wichtiger als spektakuläre Zauber."
        ]
      ],
      [
        [
          "Usta ve öğrencinin rolleri",
          "Master and pupil",
          "Meisterin und Schülerin"
        ],
        [
          "Fern büyüde Frieren’den öğrenirken günlük işleri çoğu zaman kendisi yönetir. Sabahları onu uyandırması, yaş ile sorumluluğun aynı şey olmadığını gösterir. İki karakterin zaman algısındaki fark mizahın yanında duygusal gerilim de üretir.",
          "Fern learns magic from Frieren but often manages daily life herself. Waking her teacher shows that age and responsibility are distinct. Their different sense of time creates both humour and emotional tension.",
          "Fern lernt Magie von Frieren, organisiert aber häufig den Alltag. Dass sie ihre Lehrerin weckt, trennt Alter von Verantwortung. Ihr unterschiedliches Zeitgefühl erzeugt Humor und emotionale Spannung."
        ]
      ],
      [
        [
          "Büyücü olarak kimliği",
          "Identity as a mage",
          "Identität als Magierin"
        ],
        [
          "Fern’in mana gizleme becerisi ve hızlı temel saldırıları eğitimindeki disiplinin sonucudur. Birinci sınıf büyücü sınavında kendi kararlarını verebilmesi, Frieren’in yalnızca kopyası olmadığını gösterir. Ödül olarak sıradan yaşamı kolaylaştıran bir büyü seçmesi değerlerini de açıklar.",
          "Fern’s mana concealment and rapid basic attacks reflect disciplined training. Her independent choices in the first-class exam show she is not simply a copy of Frieren. Selecting a spell useful in ordinary life also reveals her priorities.",
          "Ferns Manaverbergung und schnelle Grundangriffe zeigen diszipliniertes Training. Ihre eigenen Entscheidungen bei der Erstklassprüfung zeigen, dass sie keine Kopie Frierens ist. Ein alltagstauglicher Belohnungszauber offenbart ihre Werte."
        ]
      ]
    ],
    "sources": [
      {
        "title": "Frieren — manga volume 1; anime episodes 2–3 and First-Class Mage Exam arc"
      }
    ]
  },
  "frieren/manga": {
    "sections": [
      [
        [
          "Zaman atlamaları",
          "Time jumps",
          "Zeitsprünge"
        ],
        [
          "İlk cilt yılları birkaç sayfada geçirerek Frieren’in zaman algısını biçimsel olarak yansıtır. İnsan karakterlerin yaşlanması, aynı mekânın değişen görüntüleriyle birlikte okunur. Böylece okur, zamanın geçtiğini yalnızca öğrenmez; bunu hisseder.",
          "Volume one passes years in a few pages, formally reflecting Frieren’s sense of time. Human ageing is read alongside changing views of familiar places. The narrative makes duration felt rather than merely explained.",
          "Band eins lässt Jahre in wenigen Seiten vergehen und spiegelt Frierens Zeitgefühl formal. Alternde Menschen stehen neben veränderten vertrauten Orten. Dauer wird erfahrbar statt nur erklärt."
        ]
      ],
      [
        [
          "Geri dönüşlerin işlevi",
          "Purpose of flashbacks",
          "Funktion der Rückblenden"
        ],
        [
          "Eski kahramanlık yolculuğuna ilişkin sahneler bugünkü karşılaşmalarla tetiklenir. Bir davranışın anlamı yıllar sonra ortaya çıkabilir. Okurken geçmiş ve şimdi arasındaki küçük görsel tekrarları takip etmek karakterlerin değişimini anlamaya yardımcı olur.",
          "Scenes from the former adventure are triggered by present encounters. A gesture can acquire meaning years later. Repeated visual details between past and present help reveal character development.",
          "Szenen der früheren Reise werden durch heutige Begegnungen ausgelöst. Eine Geste kann Jahre später Bedeutung gewinnen. Wiederkehrende visuelle Details verbinden Vergangenheit und Gegenwart."
        ]
      ],
      [
        [
          "Okuma yaklaşımı",
          "Reading approach",
          "Leseansatz"
        ],
        [
          "Manga ciltlerini sırayla okumak, anıların hangi noktada anlatıya girdiğini korur. Anime aynı duygusal anları müzik, ses ve hareketle genişletebilir. İki biçim arasındaki farkları yalnızca olay listesi üzerinden değil, zaman ve sessizlik kullanımı üzerinden değerlendirin.",
          "Reading volumes in order preserves when memories enter the narrative. The anime can expand emotional moments through music, sound and motion. Compare their treatment of time and silence rather than only event lists.",
          "Die Bandreihenfolge bewahrt den Zeitpunkt der Erinnerungen. Der Anime erweitert emotionale Momente durch Musik, Klang und Bewegung. Vergleiche den Umgang mit Zeit und Stille, nicht nur Ereignislisten."
        ]
      ]
    ],
    "sources": [
      {
        "title": "Kanehito Yamada and Tsukasa Abe — Frieren, volume 1"
      }
    ]
  },
  "frieren/season-two": {
    "sections": [
      [
        [
          "Sınavın amacı",
          "Purpose of the exam",
          "Zweck der Prüfung"
        ],
        [
          "Kuzey Platosu’na geçiş için birinci sınıf büyücünün eşliği gerekir. Sınav bu nedenle yalnızca güç sıralaması değil yolculuğun pratik bir koşuludur. Adayların ekip çalışması ve karar alma biçimleri, büyü sisteminin toplumsal tarafını gösterir.",
          "Travel through the Northern Plateau requires a first-class mage. The exam is a practical condition of travel as well as an assessment. Teamwork and decisions reveal the social side of magic.",
          "Für die Reise über das Nordplateau ist ein Magier erster Klasse erforderlich. Die Prüfung ist deshalb eine praktische Reisebedingung. Zusammenarbeit und Entscheidungen zeigen die gesellschaftliche Seite der Magie."
        ]
      ],
      [
        [
          "Serie ve Fern",
          "Serie and Fern",
          "Serie und Fern"
        ],
        [
          "Serie büyücülerin potansiyeline kendi deneyimleriyle yaklaşır. Fern’in sınavı geçmesi ve ödül tercihi, büyünün savaştan ibaret olmadığını gösterir. Frieren’in gündelik büyülere verdiği değerin öğrencisinde farklı bir biçimde yaşadığını görürüz.",
          "Serie judges potential through her own experience. Fern’s success and reward choice underline that magic is not solely for combat. Frieren’s appreciation of everyday spells survives in her pupil in a distinct form.",
          "Serie beurteilt Potenzial anhand eigener Erfahrungen. Ferns Erfolg und Belohnungswahl zeigen, dass Magie nicht nur dem Kampf dient. Frierens Wertschätzung alltäglicher Zauber lebt in ihrer Schülerin weiter."
        ]
      ],
      [
        [
          "Yeni yolculuğa hazırlık",
          "Preparing for the journey",
          "Vorbereitung der Reise"
        ],
        [
          "Yeni sezona geçmeden önce Fern, Stark ve Frieren’in yolculuk boyunca kurduğu ilişkilere dönmek faydalıdır. Kuzeye ilerlemek yalnızca yeni düşmanlarla karşılaşmak değil, farklı yerleşimler ve eski anılarla yüzleşmek anlamına gelir. Manga okurları anime sınırının ötesindeki olayları ayrı tutmalıdır.",
          "Before continuing, revisit the relationships between Fern, Stark and Frieren. Heading north means encountering different settlements and old memories, not only new enemies. Manga readers should distinguish events beyond the anime’s coverage.",
          "Vor dem Weitersehen lohnt ein Blick auf Ferns, Starks und Frierens Beziehungen. Der Norden bringt andere Siedlungen und alte Erinnerungen, nicht nur Gegner. Manga-Leser sollten Ereignisse außerhalb des Anime-Standes unterscheiden."
        ]
      ]
    ],
    "sources": [
      {
        "title": "Frieren — official anime; first-class mage examination arc"
      }
    ]
  },
  "delicious-in-dungeon/ecosystem": {
    "sections": [
      [
        [
          "Canavarları canlı olarak görmek",
          "Monsters as living organisms",
          "Monster als Lebewesen"
        ],
        [
          "Laios yaratıkları yalnızca düşman olarak değil davranışları, beslenmeleri ve yaşam alanları olan canlılar olarak değerlendirir. Hareket eden zırhların içindeki yumuşakçaları keşfetmesi, fantastik bir düşmanın biyolojik mantıkla yeniden yorumlanmasına örnektir.",
          "Laios treats monsters as organisms with behaviour, diets and habitats rather than merely enemies. Discovering molluscs inside living armour exemplifies biological reinterpretation of fantasy creatures.",
          "Laios betrachtet Monster als Lebewesen mit Verhalten, Nahrung und Lebensraum. Die Entdeckung von Weichtieren in lebenden Rüstungen zeigt eine biologische Neuinterpretation fantastischer Wesen."
        ]
      ],
      [
        [
          "Senshi ve kaynak dengesi",
          "Senshi and resource balance",
          "Senshi und Ressourcengleichgewicht"
        ],
        [
          "Senshi'nin yemek hazırlaması yalnızca açlığı gidermek değildir. Golemlerle kurduğu üretim düzeni, zindanın kaynaklarını tüketmeden yararlanma fikrini anlatır. Canavarların birbirleriyle ilişkisini bilmek, yiyeceği güvenli biçimde elde etmek kadar önemlidir.",
          "Senshi’s cooking does more than satisfy hunger. His cultivation using golems illustrates benefiting from dungeon resources without exhausting them. Understanding relationships among creatures matters as much as obtaining food safely.",
          "Senshis Kochen stillt nicht nur Hunger. Sein Anbau mithilfe von Golems zeigt Ressourcennutzung ohne Erschöpfung. Beziehungen zwischen Kreaturen zu verstehen ist ebenso wichtig wie sichere Nahrungssuche."
        ]
      ],
      [
        [
          "Büyü ve besin zinciri",
          "Magic and food webs",
          "Magie und Nahrungsnetze"
        ],
        [
          "Zindanın ekolojisi sıradan doğa kurallarının yanında büyüyle biçimlenir. Daha ileri bölümlerde diriltme, ruhların bağlanması ve zindanın yönetimi bu sistemle ilişkilendirilir. Seri, yiyeceğin kim tarafından ve hangi koşullarda tüketildiğini giderek güç ve arzu meselesine dönüştürür.",
          "Dungeon ecology is shaped by magic as well as natural rules. Later chapters connect resurrection, bound souls and dungeon governance to this system. Consumption increasingly becomes a question of power and desire.",
          "Die Dungeon-Ökologie folgt Magie ebenso wie Naturregeln. Spätere Kapitel verbinden Wiederbelebung, gebundene Seelen und Verwaltung damit. Konsum wird zunehmend zur Frage von Macht und Begehren."
        ]
      ]
    ],
    "sources": [
      {
        "title": "Ryoko Kui — Delicious in Dungeon, volumes 1–3 and later dungeon ecology"
      }
    ]
  },
  "delicious-in-dungeon/party": {
    "sections": [
      [
        [
          "Laios ve Marcille",
          "Laios and Marcille",
          "Laios und Marcille"
        ],
        [
          "Laios’un canavar merakı ekibin bilgi kaynağıdır; ancak toplumsal işaretleri kaçırmasına da yol açabilir. Marcille’nin büyü eğitimi pratik güvenliği sağlar. Yemeklere karşı ilk çekinceleri, yabancı yaşam biçimlerini kabul etmenin zorluğunu gösterir.",
          "Laios’s fascination with monsters supplies knowledge but can make him miss social cues. Marcille’s magical education supports safety. Her initial food reservations reveal the difficulty of accepting unfamiliar ways of life.",
          "Laios’ Monsterbegeisterung liefert Wissen, erschwert aber soziale Signale. Marcilles Ausbildung unterstützt die Sicherheit. Ihre anfänglichen Essensvorbehalte zeigen die Schwierigkeit fremder Lebensweisen."
        ]
      ],
      [
        [
          "Chilchuck ve Senshi",
          "Chilchuck and Senshi",
          "Chilchuck und Senshi"
        ],
        [
          "Chilchuck tuzaklar ve kilitler konusunda uzmanlaşır; mesleki sınırları takımın güvenliği için önemlidir. Senshi beslenme, dinlenme ve ekipman bakımına dikkat eder. İkisi maceranın görünmez emeğini, yani büyük dövüşlerden önce yapılması gereken gündelik işleri temsil eder.",
          "Chilchuck specialises in traps and locks, and professional boundaries matter to group safety. Senshi focuses on nutrition, rest and maintenance. They embody the invisible everyday labour behind adventures.",
          "Chilchuck spezialisiert sich auf Fallen und Schlösser; berufliche Grenzen sichern die Gruppe. Senshi achtet auf Ernährung, Ruhe und Pflege. Beide verkörpern die unsichtbare Alltagsarbeit des Abenteuers."
        ]
      ],
      [
        [
          "Takımın farklı değerleri",
          "Different values within the party",
          "Unterschiedliche Werte der Gruppe"
        ],
        [
          "Bir canavarın nasıl değerlendirileceği konusunda üyeler sık sık anlaşamaz. Bu çatışmalar yalnızca komedi üretmez; güvenlik, etik ve merak arasındaki dengeyi kurar. Ortak yemekler farklı ihtiyaçların konuşulduğu ve ilişkilerin geliştiği alanlardır.",
          "The party frequently disagrees about how to treat monsters. These conflicts balance safety, ethics and curiosity as well as generating comedy. Shared meals become spaces for negotiating needs and building relationships.",
          "Die Gruppe streitet häufig über den Umgang mit Monstern. Die Konflikte verbinden Sicherheit, Ethik und Neugier mit Komik. Gemeinsame Mahlzeiten schaffen Raum für Bedürfnisse und Beziehungen."
        ]
      ]
    ],
    "sources": [
      {
        "title": "Delicious in Dungeon — manga volumes 1–2"
      }
    ]
  },
  "delicious-in-dungeon/manga": {
    "sections": [
      [
        [
          "Başlangıçtaki amaç",
          "The initial goal",
          "Das anfängliche Ziel"
        ],
        [
          "Kızıl ejderha karşılaşması Falin’in kaybedilmesine ve ekibin yüzeye dönmesine neden olur. Zaman baskısı ve kaynak eksikliği onları zindanda yiyecek toplamaya yöneltir. Yemek fikri böylece rastgele bir komedi unsurundan değil maceranın temel koşullarından doğar.",
          "The Red Dragon encounter separates Falin from the party and forces the others to the surface. Time pressure and limited supplies lead them to forage within the dungeon. Cooking emerges from the adventure’s conditions rather than random comedy.",
          "Die Begegnung mit dem Roten Drachen trennt Falin von der Gruppe und zwingt die anderen an die Oberfläche. Zeitdruck und knappe Vorräte führen zur Nahrungssuche. Kochen entsteht aus den Bedingungen des Abenteuers."
        ]
      ],
      [
        [
          "Ryoko Kui'nin dünya tasarımı",
          "Ryoko Kui’s worldbuilding",
          "Ryoko Kuis Weltenbau"
        ],
        [
          "Canavar çizimleri, tarifler ve karakterlerin farklı fiziksel özellikleri evrenin nasıl işlediğini anlatır. Bir yemeğin hazırlanışı yaratığın anatomisini, bir alışkanlık ise bir halkın yaşam biçimini anlatabilir. Ayrıntılı çizimler, uzun açıklamalara gerek kalmadan evren hakkında pek çok ayrıntı verir.",
          "Monster drawings, recipes and physical differences build the world. Preparing a meal can reveal anatomy; a habit can explain a culture. Visual storytelling conveys information without relying on lengthy exposition.",
          "Monsterzeichnungen, Rezepte und körperliche Unterschiede gestalten die Welt. Eine Mahlzeit erklärt Anatomie, eine Gewohnheit Kultur. Visuelles Erzählen vermittelt Wissen ohne lange Erklärtexte."
        ]
      ],
      [
        [
          "Tamamlanmış ana anlatı",
          "A completed main story",
          "Eine abgeschlossene Haupthandlung"
        ],
        [
          "Ana manga 14 ciltten oluşur. Cilt sırası, başlangıçtaki gündelik maceraların daha büyük zindan gizemiyle nasıl birleştiğini korur. Okurken yemek tarifleriyle ana olay örgüsünü ayrı görmemek gerekir; beslenme ve arzu giderek anlatının merkezi temaları olur.",
          "The main manga consists of fourteen volumes. Reading in sequence preserves how everyday adventures grow into the larger dungeon mystery. Recipes and plot should not be treated as separate: nourishment and desire increasingly become central themes.",
          "Der Hauptmanga umfasst vierzehn Bände. Die Reihenfolge bewahrt den Übergang von Alltagsabenteuern zum größeren Dungeon-Geheimnis. Rezepte und Handlung gehören zusammen: Nahrung und Begehren werden zentrale Themen."
        ]
      ]
    ],
    "sources": [
      {
        "title": "Ryoko Kui — Delicious in Dungeon, volumes 1–14"
      }
    ]
  },
  "delicious-in-dungeon/anime": {
    "sections": [
      [
        [
          "Bir bölümün ritmi",
          "Rhythm of an episode",
          "Rhythmus einer Episode"
        ],
        [
          "Bir yaratıkla karşılaşma, onun nasıl yaşadığını öğrenme ve yemek hazırlama çoğu bölümün temel ritmini kurar. Bu düzen izleyiciyi yeni bilgilerle ödüllendirir. Her öğün aynı zamanda takımın ilişkilerinde küçük bir değişim yaratır.",
          "Encountering a creature, learning how it lives and preparing food establish the rhythm of many episodes. The structure rewards discovery and each meal makes a small change in the party’s relationships.",
          "Begegnung, Erforschung und Zubereitung einer Kreatur prägen viele Folgen. Die Struktur belohnt Entdeckung, und jede Mahlzeit verändert Beziehungen ein wenig."
        ]
      ],
      [
        [
          "Studio Trigger'ın anlatımı",
          "Studio Trigger’s adaptation",
          "Studio Triggers Adaption"
        ],
        [
          "Animasyon canavarların hareketlerini, yemek dokularını ve karakterlerin yüz ifadelerini belirginleştirir. Aksiyon ile yemek sahneleri arasındaki kontrast komediyi güçlendirirken zindanın fiziksel mantığını da görünür hale getirir.",
          "Animation highlights monster motion, food textures and expressions. The contrast between action and cooking strengthens comedy while revealing the dungeon’s physical logic.",
          "Die Animation betont Monsterbewegungen, Texturen und Mimik. Der Kontrast zwischen Action und Kochen verstärkt die Komik und zeigt die physische Logik des Dungeons."
        ]
      ],
      [
        [
          "İzleme ve okuma rotası",
          "Viewing and reading route",
          "Seh- und Leseweg"
        ],
        [
          "İlk sezonu bölüm sırasıyla izlemek yeterlidir. Manga daha ileri olayları tamamladığı için anime izleyicilerine yönelik rehberlerde sonraki ciltlerdeki dönüm noktaları ayrı işaretlenmelidir. Uyarlama farklarını incelerken kesilen küçük ek açıklamalarla temel olay değişikliklerini birbirinden ayırın.",
          "Watch the first season in episode order. Because the manga completes later events, guides for anime viewers should mark subsequent turning points separately. Distinguish omitted minor explanations from major plot changes.",
          "Die erste Staffel wird in Folgenreihenfolge gesehen. Da der Manga spätere Ereignisse abschließt, sollten Anime-Leitfäden folgende Wendepunkte getrennt markieren. Kleine Auslassungen sind von größeren Handlungsänderungen zu unterscheiden."
        ]
      ]
    ],
    "sources": [
      {
        "title": "Studio Trigger — Delicious in Dungeon, first season"
      }
    ]
  },
  "harry-potter/hbo": {
    "sections": [
      [
        [
          "Yayın takvimi",
          "Release schedule",
          "Veröffentlichungsplan"
        ],
        [
          "HBO'nun 8 Aralık 2026 tarihli fragman duyurusuna göre sekiz bölümlük ilk sezonun ilk iki bölümü 25 Aralık'ta yayımlanacak. Dizi henüz başlamadığı için bu yazı bir sezon incelemesi değil, açıklanan yayın planına ve uyarlamanın kapsamına ilişkin bir haber.",
          "HBO's December 8, 2026 trailer announcement confirms that the first two episodes of the eight-episode season are scheduled for December 25. As the series has not yet premiered, this is a report on the announced schedule and adaptation, not a season review.",
          "Laut HBOs Trailer-Ankündigung vom 8. Dezember 2026 sollen die ersten beiden Folgen der achtteiligen Staffel am 25. Dezember erscheinen. Da die Serie noch nicht gestartet ist, handelt es sich um eine Meldung zum Zeitplan, nicht um eine Staffelrezension."
        ]
      ],
      [
        [
          "Yeni uyarlama ne anlatıyor?",
          "What does the new adaptation cover?",
          "Was erzählt die neue Adaption?"
        ],
        [
          "İlk sezon Felsefe Taşı romanına dayanıyor. Bir sezon boyunca tek kitabı ele almak, okul yaşamına ve yan karakterlere filmlerdekinden daha fazla zaman ayrılmasına imkân verebilir. Ancak hangi sahnelerin nasıl işlendiğini bölümler yayımlanmadan kesinleştirmek mümkün değil.",
          "The first season adapts Philosopher's Stone. A full season for one book may allow more time for school life and supporting characters than the film format. The treatment of individual scenes cannot be established before release.",
          "Die erste Staffel adaptiert Stein der Weisen. Eine Staffel pro Buch könnte mehr Raum für Schulalltag und Nebenfiguren bieten. Die Umsetzung einzelner Szenen lässt sich vor der Veröffentlichung nicht abschließend beurteilen."
        ]
      ],
      [
        [
          "İzlemeden önce",
          "Before watching",
          "Vor dem Anschauen"
        ],
        [
          "Yeni diziye başlamak için eski filmleri izlemiş olmak şart değil. Romanı yeniden okumak isteyenler ise Harry'nin Dursley ailesindeki yaşamından Hogwarts'taki ilk yılına kadar uzanan değişime dikkat edebilir. Dizi ve sinema uyarlamalarını karşılaştırırken duyurulan bilgileri, fragmanda görülen ayrıntıları ve yayımlanmış bölümleri ayrı değerlendireceğiz.",
          "The earlier films are not required viewing. Readers revisiting the novel can follow Harry's transition from life with the Dursleys to his first school year. Comparisons should distinguish announced information, trailer details and released episodes.",
          "Die älteren Filme sind keine Voraussetzung. Wer den Roman erneut liest, kann Harrys Übergang vom Leben bei den Dursleys zum ersten Schuljahr verfolgen. Vergleiche sollten Ankündigungen, Trailerdetails und veröffentlichte Folgen unterscheiden."
        ]
      ]
    ],
    "sources": [
      {
        "title": "HBO — Christmas Day premiere",
        "url": "https://press.wbd.com/us/media-release/hbo-original-series-harry-potter-and-philosophers-stone-debut-around-world-christmas"
      },
      {
        "title": "HBO — Official trailer, 8 December 2026",
        "url": "https://press.wbd.com/us/media-release/hbo-unveils-official-trailer-harry-potter-and-philosophers-stone"
      }
    ]
  }
};
export function universeDepth(world:string,slug:string,locale:Locale){const entry=entries[world+"/"+slug];if(!entry)return undefined;const i={tr:0,en:1,de:2}[locale];return {sections:entry.sections.map(([title,body])=>({title:title[i],body:body[i]})),sources:entry.sources};}
