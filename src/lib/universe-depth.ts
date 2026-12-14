import type {Locale} from "./i18n";
type Localized=[string,string,string];
type Entry={sections:[Localized,Localized][];sources:{title:string;url?:string}[]};
const entries:Record<string,Entry>={
  "harry-potter/hogwarts": {
    "sections": [
      [
        [
          "Hogwarts'ın dört kurucusu",
          "The founders’ legacy",
          "Das Erbe der Gründer"
        ],
        [
          "Hogwarts'ın dört binasının geçmişi, okulun kuruluşuna kadar uzanıyor. Godric Gryffindor, Helga Hufflepuff, Rowena Ravenclaw ve Salazar Slytherin, öğrencilerini farklı ölçütlere göre seçiyordu. Özellikle Slytherin'in büyücü soyuna verdiği önem, diğer kurucularla arasını açtı. Bugünkü bina rekabetinin arkasında işte bu eski anlaşmazlık yatıyor.",
          "Godric Gryffindor, Helga Hufflepuff, Rowena Ravenclaw and Salazar Slytherin founded the school with different educational ideals. Slytherin’s views on magical ancestry brought him into conflict with the others. House rivalry thus has a history deeper than school competition.",
          "Godric Gryffindor, Helga Hufflepuff, Rowena Ravenclaw und Salazar Slytherin gründeten die Schule mit verschiedenen Idealen. Slytherins Ansichten zur magischen Abstammung führten zum Konflikt. Der Häuserwettstreit hat daher eine tiefere Geschichte."
        ]
      ],
      [
        [
          "Şapka senin yerine mi karar veriyor?",
          "Sorting and identity",
          "Auswahl und Identität"
        ],
        [
          "Seçmen Şapka öğrencinin yeteneklerine, değerlerine ve isteklerine bakıyor. Harry'nin daha ilk yılında Slytherin'e gitmek istemediğini düşünün. Bu tercih, hangi binaya ait olduğumuz kadar nasıl biri olmak istediğimizin de önemli olduğunu hatırlatıyor. Zaten aynı binada yetişen iki insanın birbirinden tamamen farklı olabildiğini seri boyunca görüyoruz.",
          "The Hat considers values and preferences as well as abilities. Harry’s wish not to enter Slytherin is an early illustration. Houses are not fixed moral destinies: very different people can emerge from the same house.",
          "Der Hut berücksichtigt Werte und Wünsche ebenso wie Fähigkeiten. Harrys Wunsch, nicht nach Slytherin zu kommen, zeigt dies früh. Häuser sind kein unveränderliches moralisches Schicksal."
        ]
      ],
      [
        [
          "Hogwarts'ta bir öğrenci olmak",
          "Life at school",
          "Schulalltag"
        ],
        [
          "Ortak salonlar, bina puanları ve Quidditch maçları Hogwarts'ı öğrenciler için bir okuldan fazlası hâline getiriyor. Birlikte sevinmek ve takımını desteklemek aidiyet duygusunu güçlendiriyor. Öte yandan rekabet bazen önyargıya da dönüşüyor. Karakterlerin kendi binalarından beklenenin dışına çıktığı anlar, bu nedenle özellikle ilgi çekici.",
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
          "Birbirini tamamlayan üç arkadaş",
          "Three perspectives",
          "Drei Perspektiven"
        ],
        [
          "Harry büyü dünyasını bizimle birlikte keşfediyor. Ron çocukluğundan beri bu dünyanın içinde, Hermione ise merak ettiği her şeyi araştırmaya hazır. Harry'nin sezgileri, Ron'un bildiği gelenekler ve Hermione'nin kitaplardan öğrendikleri bir araya geldiğinde üçü, tek başlarına aşamayacakları engelleri aşabiliyor.",
          "Harry enters the magical world as an outsider, Ron knows its customs, and Hermione learns through systematic study. Their complementary perspectives establish that problems cannot be solved by a lone hero.",
          "Harry betritt die Zauberwelt als Außenseiter, Ron kennt ihre Bräuche, Hermine lernt systematisch. Ihre unterschiedlichen Perspektiven zeigen, dass ein einzelner Held nicht jedes Problem lösen kann."
        ]
      ],
      [
        [
          "Her zaman anlaşmak zorunda değiller",
          "Friendship and conflict",
          "Freundschaft und Konflikt"
        ],
        [
          "Harry, Ron ve Hermione yakın arkadaş olsalar da her konuda aynı fikirde değiller. Kıskançlık, rekabet, ailevi sorunlar ve kurallara ne kadar uymaları gerektiği zaman zaman aralarını açıyor. Bu anlaşmazlıklar arkadaşlıklarını daha inandırıcı kılıyor; asıl önemli olan, zor zamanlarda birbirlerine nasıl döndükleri.",
          "Their closeness does not imply constant agreement. Rivalry, jealousy, attitudes to rules and family circumstances create tension. The novels use disagreement to test friendship rather than deny it.",
          "Nähe bedeutet nicht ständige Einigkeit. Rivalität, Eifersucht, Regeln und familiäre Umstände schaffen Spannungen. Die Romane nutzen Konflikte als Prüfung der Freundschaft."
        ]
      ],
      [
        [
          "İlk yıldan gelen ipuçları",
          "Complementary skills",
          "Ergänzende Fähigkeiten"
        ],
        [
          "Felsefe Taşı'nın sonlarına doğru karşılarına çıkan engelleri hatırlayın. Ron'un büyücü satrancındaki becerisi ile Hermione'nin mantık bulmacasını çözmesi, Harry'nin yoluna devam etmesini sağlıyor. İlk kitap bile bize bu maceranın yalnızca Harry'nin hikâyesi olmadığını söylüyor.",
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
          "Hogwarts'taki ilk üç yıl",
          "The first three years",
          "Die ersten drei Jahre"
        ],
        [
          "Felsefe Taşı ile büyü dünyasına adım atıyoruz. Sırlar Odası'nda Hogwarts'ın geçmişini ve büyücü soyuyla ilgili önyargıları öğreniyor, Azkaban Tutsağı'nda Harry'nin ailesi hakkında bildiklerimizi yeniden gözden geçiriyoruz. Kitapları sırasıyla okumak önemli; çünkü birinci ciltte küçük görünen ayrıntılar yıllar sonra yeniden karşımıza çıkabiliyor.",
          "Philosopher’s Stone introduces magical society, Chamber of Secrets explores school history and ancestry prejudice, and Prisoner of Azkaban complicates Harry’s understanding of his family. Reading in order allows later clues to develop naturally.",
          "Stein der Weisen führt in die Zauberwelt ein, Kammer des Schreckens behandelt Schulgeschichte und Herkunftsvorurteile, Gefangener von Askaban erweitert Harrys Familiengeschichte. Die Reihenfolge lässt spätere Hinweise natürlich entstehen."
        ]
      ],
      [
        [
          "Hikâyenin değiştiği nokta",
          "The turning point",
          "Der Wendepunkt"
        ],
        [
          "Ateş Kadehi'nde Üçbüyücü Turnuvası sayesinde Hogwarts dışındaki büyü gelenekleriyle tanışıyoruz. Zümrüdüanka Yoldaşlığı'na geldiğimizde ise büyü dünyasının kurumları, otorite ve bilgi üzerindeki baskı hikâyede daha fazla yer tutmaya başlıyor. Harry büyüdükçe okuduğumuz maceranın tonu da değişiyor.",
          "Goblet of Fire expands the story beyond school through the Triwizard Tournament. Order of the Phoenix examines institutions, information and authority. The adventure gains a more explicit political and social dimension.",
          "Feuerkelch erweitert die Handlung durch das Trimagische Turnier über die Schule hinaus. Orden des Phönix untersucht Institutionen, Information und Autorität. Das Abenteuer erhält eine politische und gesellschaftliche Dimension."
        ]
      ],
      [
        [
          "Son kitaplar ve ek okumalar",
          "The final volumes and companion works",
          "Die letzten Bände und Begleitwerke"
        ],
        [
          "Melez Prens, geçmişin sırlarını araştırmaya ayırdığı zamanla öne çıkıyor. Ölüm Yadigârları ise önceki kitapların pek çok ayrıntısını bir araya getiriyor. Ana seriyi bitirdikten sonra Çağlar Boyu Quidditch, Fantastik Canavarlar ve Beedle'ın Hikâyeleri ile evrene dönebilirsiniz. Lanetli Çocuk, sonraki kuşağı anlatan bir tiyatro metni; yedi romanla aynı biçimde yazılmadığını bilerek okumakta fayda var.",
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
          "Yedi kitaptan sekiz filme",
          "Structure of eight films",
          "Aufbau der acht Filme"
        ],
        [
          "İlk altı kitap birer filme uyarlandı, Ölüm Yadigârları ise ikiye bölündü. Serinin ilk iki filmini Chris Columbus, üçüncüsünü Alfonso Cuarón, dördüncüsünü Mike Newell ve son dört filmi David Yates yönetti. Filmler ilerledikçe Hogwarts'ın atmosferinin değişmesinde hem hikâyenin olgunlaşmasının hem yönetmenlerin tercihlerinin payı var.",
          "The first six novels became one film each; the final novel was divided into two. Directors shaped the changing tone: Chris Columbus directed the first two, Alfonso Cuarón the third, Mike Newell the fourth and David Yates the final four.",
          "Die ersten sechs Romane wurden jeweils einmal verfilmt, der letzte in zwei Teilen. Chris Columbus führte bei den ersten beiden Regie, Alfonso Cuarón beim dritten, Mike Newell beim vierten und David Yates bei den letzten vier."
        ]
      ],
      [
        [
          "Kitaplarda olup filmlerde az gördüklerimiz",
          "Novel and film differences",
          "Unterschiede zwischen Roman und Film"
        ],
        [
          "Filmleri seven biri olarak kitaplara başladığınızda en büyük farkı yan karakterlerde ve okul yaşamında hissedebilirsiniz. Özellikle Azkaban Tutsağı'ndaki Çapulcuların geçmişi, romanda daha ayrıntılıdır. Kitaplar karakterlerin düşüncelerine de daha yakından bakmamızı sağlıyor. İki uyarlama biçimini kendi güçlü yanlarıyla değerlendirmek çok daha keyifli.",
          "The films compress inner monologue, school subplots and some character histories. The Marauders’ backstory in the third novel illustrates this. Books and films should be treated as distinct narrative forms rather than interchangeable sources.",
          "Die Filme kürzen innere Monologe, Schulnebenhandlungen und Vorgeschichten. Die Geschichte der Rumtreiber im dritten Roman ist ein Beispiel. Bücher und Filme sind verschiedene Erzählformen."
        ]
      ],
      [
        [
          "Peki ya Fantastik Canavarlar?",
          "Fantastic Beasts route",
          "Der Weg durch Phantastische Tierwesen"
        ],
        [
          "Newt Scamander'ın maceraları bizi Harry'nin okul yıllarından çok daha önceki bir büyü dünyasına götürüyor. Farklı ülkelerdeki büyücülük kurumları ve Grindelwald'ın dönemi burada öne çıkıyor. Evrene ilk kez giriyorsanız önce sekiz Harry Potter filmini, ardından üç Fantastik Canavarlar filmini izlemek iyi bir başlangıç.",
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
          "Ünlü bir soyadının ağırlığı",
          "The next generation’s conflict",
          "Der Konflikt der nächsten Generation"
        ],
        [
          "Harry'nin oğlu Albus Severus Potter için Hogwarts'a gitmek, babasının yaşadığı maceraları tekrar etmek anlamına gelmiyor. Albus kendi kimliğini bulmaya çalışırken Scorpius Malfoy ile arkadaş oluyor. Bir zamanlar birbirine düşman iki ailenin çocukları, geçmişteki kavgaları miras almak zorunda mı? Oyunun merkezindeki soru bu.",
          "Albus Severus Potter struggles to define himself in his famous father’s shadow. His friendship with Scorpius Malfoy reopens the history of two rival families. The central conflict concerns whether children can build lives beyond their parents’ pasts.",
          "Albus Severus Potter sucht seine Identität im Schatten seines berühmten Vaters. Seine Freundschaft mit Scorpius Malfoy hinterfragt die Feindschaft der Familien. Im Zentrum steht die Frage nach einem Leben unabhängig von der Vergangenheit der Eltern."
        ]
      ],
      [
        [
          "Geçmişi düzeltmeye çalışırken",
          "Consequences of time travel",
          "Folgen der Zeitreise"
        ],
        [
          "Albus ve Scorpius, Cedric Diggory'nin ölümünü engellemek için geçmişe müdahale ediyor. Ancak yaptıkları değişiklikler hiç beklemedikleri gelecekler yaratıyor. Delphi'nin Voldemort ve Bellatrix'in kızı olduğunun ortaya çıkmasıyla, zaman yolculuğu girişiminin arkasındaki başka amaç da anlaşılıyor. İyi niyetle başlayan bir kararın sonuçları, iki arkadaşın kontrolünden çıkıyor.",
          "Albus and Scorpius intervene in the past to prevent Cedric Diggory’s death. Their changes create unforeseen alternate futures. The revelation that Delphi is the daughter of Voldemort and Bellatrix exposes a different purpose behind the attempt to alter history.",
          "Albus und Scorpius greifen in die Vergangenheit ein, um Cedric Diggorys Tod zu verhindern. Es entstehen unerwartete alternative Zukünfte. Die Enthüllung, dass Delphi die Tochter Voldemorts und Bellatrix’ ist, zeigt ein anderes Ziel hinter der Manipulation."
        ]
      ],
      [
        [
          "Bir roman değil, tiyatro oyunu",
          "Reading a stage script",
          "Lektüre als Bühnenstück"
        ],
        [
          "Lanetli Çocuk'u okurken sahne yönergeleri ve diyaloglarla karşılaşıyoruz; romanlardaki gibi karakterlerin iç dünyasında uzun uzun dolaşamıyoruz. Jack Thorne'un kaleme aldığı oyun, Rowling, John Tiffany ve Thorne'un ortak hikâyesine dayanıyor. Özellikle zaman yolculuğu kurallarını karşılaştırırken tiyatro metni ile yedi romanın anlatımını ayrı değerlendirmek gerekiyor.",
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
          "Bir yoncanın yapraklarında saklı güç",
          "Meaning of the leaves",
          "Bedeutung der Blätter"
        ],
        [
          "Clover Krallığı'nda grimoire almak, genç bir büyücünün hayatındaki en önemli dönüm noktalarından biridir. Üç yapraklı kitaplar yaygındır; dört yapraklı yonca nadir görülen şansla anılır. Beşinci yaprak ise şeytanla bağlantılı bir dönüşümün işaretidir. Üstelik büyücü geliştikçe kitabına yeni büyüler eklenebilir.",
          "Three leaves are common in Clover, while four are associated with rare good fortune. A fifth marks a transformation associated with a devil. Grimoires can acquire new spells as their owners develop; they are more than power rankings.",
          "Drei Blätter sind in Clover üblich, vier stehen für seltenes Glück. Ein fünftes kennzeichnet eine mit einem Teufel verbundene Veränderung. Grimoires können mit ihren Besitzern neue Zauber entwickeln."
        ]
      ],
      [
        [
          "Licht'ten Asta'ya uzanan hikâye",
          "Licht and Liebe",
          "Licht und Liebe"
        ],
        [
          "Asta'nın eline geçen kitap eskiden elf Licht'e ait dört yapraklı bir grimoire'dı. Licht'in umutsuzluğuyla beş yapraklı hâle gelen kitaba daha sonra Liebe mühürlendi. Mana kullanamayan Asta ile anti-magic gücüne sahip Liebe'nin yollarının kesişmesi, o kitabı Asta için eşsiz bir silaha dönüştürüyor.",
          "Asta’s book was once Licht’s four-leaf grimoire. Transformed through despair into a five-leaf book, it later became the object in which Liebe was sealed. Liebe’s anti-magic and Asta’s lack of mana enable his use of its swords.",
          "Astas Buch war einst Lichts vierblättriges Grimoire. Durch Verzweiflung wurde es fünfblättrig; später wurde Liebe darin versiegelt. Liebes Antimagie und Astas fehlendes Mana ermöglichen den Gebrauch der Schwerter."
        ]
      ],
      [
        [
          "Güç tek başına yetmiyor",
          "Limits of anti-magic",
          "Grenzen der Antimagie"
        ],
        [
          "Anti-magic, Asta'ya karşısındaki büyüleri etkisizleştirme fırsatı veriyor. Fakat doğru anda harekete geçmesi, kılıçlarını kullanacak fiziksel güce sahip olması ve arkadaşlarına güvenmesi hâlâ gerekiyor. Farklı kılıçların işlevleri de her karşılaşmada yeni bir yol bulmasını gerektiriyor. Asta ile Liebe'nin ortaklığı, bu gücün asıl hikâyesini oluşturuyor.",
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
          "Aynı hayal, iki farklı başlangıç",
          "One goal, different circumstances",
          "Ein Ziel, verschiedene Voraussetzungen"
        ],
        [
          "Hage'deki kilisede büyüyen Asta ile Yuno'nun hayali aynı: Büyücü Kral olmak. Yuno olağanüstü mana yeteneğiyle dikkat çekerken Asta hiç büyü yapamıyor. Yine de pes etmiyor; her gün fiziksel olarak güçlenmeye çalışıyor. Büyünün insanın değerini belirlediği bir dünyada iki arkadaşın bu farklı başlangıcı büyük önem taşıyor.",
          "Asta and Yuno grow up at the same church and aspire to become Wizard King. Yuno has natural magical talent while Asta develops through physical training. Their contrasting starts question society’s measures of power and status.",
          "Asta und Yuno wachsen in derselben Kirche auf und wollen König der Magier werden. Yuno besitzt magisches Talent, Asta trainiert körperlich. Ihre Ausgangslagen hinterfragen gesellschaftliche Maßstäbe für Macht und Status."
        ]
      ],
      [
        [
          "Rakip olmak, düşman olmak değil",
          "The function of rivalry",
          "Die Funktion der Rivalität"
        ],
        [
          "Çevresindekiler Asta'nın hayalini küçümserken Yuno onu gerçekten rakibi olarak görüyor. İkisi de diğerinin gelişimini kendi ilerlemeleri için bir motivasyon kaynağına dönüştürüyor. Farklı Büyü Şövalyesi birliklerine katıldıklarında ise kendi yollarında yeni deneyimler edinmeye başlıyorlar.",
          "Yuno’s recognition of Asta as a genuine rival counters others’ contempt. Their rivalry serves as a measure of progress rather than hostility. Joining different squads exposes contrasting organisational cultures.",
          "Yunos Anerkennung Astas als echten Rivalen widerspricht der Geringschätzung anderer. Rivalität dient dem Fortschritt statt Feindschaft. Unterschiedliche Ritterorden zeigen verschiedene Arbeitskulturen."
        ]
      ],
      [
        [
          "Bir gün Büyücü Kral olmak",
          "Approaches to leadership",
          "Verständnis von Führung"
        ],
        [
          "Asta ile Yuno'nun hedefi en güçlü dövüşçü olmaktan ibaret değil. İnsanları korumak ve onların güvenini kazanmak da bu unvanın parçası. Asta takım arkadaşlarıyla dayanışma içinde ilerlerken Yuno daha sakin ve kararlı bir yol izliyor. İki rakibin aynı hayale farklı biçimlerde yaklaşması, rekabetlerini canlı tutuyor.",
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
          "Hage'den başlayan macera",
          "Purpose of volume one",
          "Aufgabe des ersten Bandes"
        ],
        [
          "İlk ciltte Asta ve Yuno'nun büyüdüğü Hage'yi, grimoire törenini ve Büyü Şövalyeleri seçmelerini görüyoruz. Asta'nın mana kullanamaması, büyüye dayalı bir toplumda yalnızca dövüşmesini değil, kendini kabul ettirmesini de zorlaştırıyor. Bu yüzden ilk cilt onun hayalinin önündeki engelleri tanımamız için önemli.",
          "Volume one introduces Hage, the grimoire ceremony and Magic Knights selection, establishing social hierarchy. Asta’s inability to use mana is both a personal obstacle and a problem of belonging.",
          "Band eins führt Hage, die Grimoire-Zeremonie und die Ritterprüfung ein. Astas fehlendes Mana ist sowohl ein persönliches Hindernis als auch eine Frage gesellschaftlicher Zugehörigkeit."
        ]
      ],
      [
        [
          "Tabata'nın hareketli sayfaları",
          "Visual storytelling",
          "Visuelle Erzählweise"
        ],
        [
          "Tabata'nın çizimlerinde kılıç darbeleri, hız çizgileri ve geniş saldırı panelleri dövüşlerin enerjisini taşıyor. Bir karşılaşmayı okurken karakterlerin nerede durduğuna ve büyülerin birbirine nasıl tepki verdiğine dikkat edin. Asta'nın anti-magic kullanımı böylece daha anlaşılır hâle geliyor.",
          "Tabata conveys motion through panel boundaries, speed lines and expansive attack compositions. Tracking spatial relationships helps readers follow interactions between anti-magic and other magic.",
          "Tabata vermittelt Bewegung durch Panelgrenzen, Tempolinien und große Angriffskompositionen. Räumliche Orientierung erleichtert das Verständnis der Wechselwirkungen zwischen Antimagie und anderen Zaubern."
        ]
      ],
      [
        [
          "Mangaya nasıl devam etmeli?",
          "Reading order",
          "Lesereihenfolge"
        ],
        [
          "Ana manga ciltlerini numara sırasıyla okuyabilirsiniz. Anime bazı karşılaşmalara ek sahneler veya daha uzun dövüşler katabiliyor. Karakterlerin geçmişini araştırırken manga bölümlerini temel alıp animeye özgü ekleri ayrı tutmak, olayların sırasını karıştırmamanızı sağlar.",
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
          "Kara Boğalar'a hoş geldiniz",
          "The Black Bulls’ role",
          "Die Rolle der Schwarzen Stiere"
        ],
        [
          "Yami'nin birliği, başka ekiplerde kendine yer bulamayan büyücülerle dolu. Noelle gücünü kontrol etmekte zorlanırken Asta'nın hiç manası yok. Bir araya geldiklerinde tek başlarına aşamadıkları sorunları birlikte çözmeye başlıyorlar. Kara Boğalar'ın maceraları da tam olarak bu uyumsuz görünen ekibin güçlenmesini anlatıyor.",
          "Yami’s squad gathers people overlooked by other teams. Noelle’s difficulty controlling magic and Asta’s lack of mana show that first impressions cannot measure potential. Individual difficulties eventually become part of collective strength.",
          "Yamis Orden versammelt von anderen übersehene Menschen. Noelles Kontrollprobleme und Astas fehlendes Mana zeigen die Grenzen erster Eindrücke. Persönliche Schwierigkeiten werden zu gemeinsamer Stärke."
        ]
      ],
      [
        [
          "Her görevde biraz daha güçlenmek",
          "Story and power development",
          "Handlung und Kraftentwicklung"
        ],
        [
          "İlk görevlerde ekibin birbirine nasıl alıştığını izliyoruz. Zamanla krallıklar arasındaki ilişkiler ve elflerin geçmişi ortaya çıkıyor. Asta ve arkadaşlarının kazandığı yeni güçlerin arkasında önceki başarısızlıkları da var. Bu yüzden yalnızca büyük dövüşleri izlemek, o anları anlamlı kılan yolculuğun önemli parçalarını kaçırmak demek.",
          "Early missions establish teamwork; later conflicts reveal relations between kingdoms and Elven history. New forms and spells connect to earlier failures. Watching only major battles can obscure why characters develop.",
          "Frühe Aufgaben etablieren Teamarbeit, spätere Konflikte zeigen Beziehungen der Königreiche und Elfengeschichte. Neue Formen und Zauber hängen mit früheren Misserfolgen zusammen. Nur große Kämpfe anzusehen lässt Entwicklungsgründe fehlen."
        ]
      ],
      [
        [
          "Film hangi noktada izlenmeli?",
          "Film and main series",
          "Film und Hauptserie"
        ],
        [
          "Sword of the Wizard King, geçmişteki Büyücü Kralların mirasını konu alan özgün bir macera. Karakterlerin ileri aşamalardaki yeteneklerini erkenden öğrenmek istemiyorsanız ana animeyi tamamladıktan sonra izlemek daha iyi olur. Filmin olaylarını manga bölümlerinin arasına kesin bir tarihle yerleştirmek gerekmiyor.",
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
          "Bir maceranın sonu, başka birinin başlangıcı",
          "A decade of travel",
          "Zehn Jahre Reise"
        ],
        [
          "Şeytan Kral yenilmiştir. Himmel, Heiter, Eisen ve Frieren on yıl sonra başkente döner. İnsan dostları için bu yolculuk hayatlarının önemli bir parçasıdır; elf Frieren içinse uzun ömrünün kısa bir döneminden ibarettir. Birçok fantastik hikâyenin son bulacağı yerde Frieren'in asıl hikâyesi başlar.",
          "Himmel, Heiter, Eisen and Frieren return after defeating the Demon King. Ten years are substantial for humans but brief to long-lived Frieren. The series begins where conventional fantasy adventures end and examines relationships left after victory.",
          "Himmel, Heiter, Eisen und Frieren kehren nach dem Sieg über den Dämonenkönig zurück. Zehn Jahre sind für Menschen bedeutend, für Frieren kurz. Die Serie beginnt am Ende eines üblichen Fantasy-Abenteuers und untersucht die verbleibenden Beziehungen."
        ]
      ],
      [
        [
          "Elli yıl sonra aynı gökyüzü",
          "Fifty years apart",
          "Fünfzig Jahre Trennung"
        ],
        [
          "Frieren, arkadaşlarına bir sonraki göktaşı yağmurunda buluşmayı teklif eder. Aradan elli yıl geçer. Yeniden karşılaştıklarında Himmel artık yaşlıdır. Gökyüzü değişmemiş gibi görünse de dostlarının zamanı Frieren'inkinden çok farklı akmıştır. Himmel'in ölümüyle Frieren, birlikte geçirdikleri yıllarda onu ne kadar az tanıdığını fark eder.",
          "Frieren proposes meeting for the next meteor shower. When she returns, Himmel has aged. The second viewing reveals human change beneath the same sky. Himmel’s death makes her regret at not knowing him better explicit.",
          "Frieren schlägt ein Treffen beim nächsten Sternschnuppenregen vor. Bei ihrer Rückkehr ist Himmel gealtert. Der zweite Blick zeigt menschlichen Wandel unter demselben Himmel. Himmels Tod macht ihr Bedauern deutlich, ihn nicht besser gekannt zu haben."
        ]
      ],
      [
        [
          "Yolda kalan anılar",
          "A new meaning of time",
          "Eine neue Bedeutung der Zeit"
        ],
        [
          "Frieren yeniden yola çıktığında bir heykel, bir çiçek ya da eskiden duyduğu sıradan bir söz ona arkadaşlarını hatırlatır. Bir zamanlar önemsemediği küçük anlar şimdi başka bir anlam kazanır. Bu yolculuk, daha güçlü büyüler öğrenmekten çok, yanındaki insanların zamanına değer vermeyi öğrenmesinin hikâyesidir.",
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
          "Heiter'in emanet ettiği çocuk",
          "Heiter’s ward",
          "Heiters Schützling"
        ],
        [
          "Savaşın ardından Heiter'in büyüttüğü Fern, kendi ayakları üzerinde durabilmek için büyü öğrenir. Frieren'in yanında geçirdiği günlerde gösterişli büyülerden önce tekrarın ve sabrın değerini keşfeder. Bu eğitim, Fern'in gelecekte kendi yolunu çizebilmesinin temelini oluşturur.",
          "Fern is raised by Heiter after war. Learning magic is a practical means of gaining independence. Repetition and patience matter more than spectacular spells in Frieren’s teaching.",
          "Fern wächst nach dem Krieg bei Heiter auf. Magie ermöglicht ihr ein unabhängiges Leben. Wiederholung und Geduld sind in Frierens Unterricht wichtiger als spektakuläre Zauber."
        ]
      ],
      [
        [
          "Usta mı, öğrenci mi?",
          "Master and pupil",
          "Meisterin und Schülerin"
        ],
        [
          "Fern büyü öğrenmek için Frieren'e ihtiyaç duyar; ama sabahları ustasını yataktan kaldıran ve günlük işleri düzenleyen çoğu zaman kendisidir. Yüzyıllardır yaşayan bir elfle genç bir insanın birlikte yolculuk etmesi, yaşın her zaman olgunluk anlamına gelmediğini gösteren hem komik hem dokunaklı anlar yaratır.",
          "Fern learns magic from Frieren but often manages daily life herself. Waking her teacher shows that age and responsibility are distinct. Their different sense of time creates both humour and emotional tension.",
          "Fern lernt Magie von Frieren, organisiert aber häufig den Alltag. Dass sie ihre Lehrerin weckt, trennt Alter von Verantwortung. Ihr unterschiedliches Zeitgefühl erzeugt Humor und emotionale Spannung."
        ]
      ],
      [
        [
          "Kendi yolunu çizen bir büyücü",
          "Identity as a mage",
          "Identität als Magierin"
        ],
        [
          "Fern'in manasını gizleyebilmesi ve temel saldırı büyülerini hızla kullanabilmesi, yıllar süren disiplinli eğitimin sonucudur. Birinci sınıf büyücü sınavında kendi kararlarıyla ilerler. Ödül olarak günlük hayatını kolaylaştıracak bir büyüyü seçmesi, Frieren'den öğrendiklerinin kendi kişiliğinde nasıl yer bulduğunu gösterir.",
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
          "Bir sayfada geçen yıllar",
          "Time jumps",
          "Zeitsprünge"
        ],
        [
          "Frieren'in ilk cildinde yıllar bazen birkaç sayfada geçip gider. Tanıdık yerler değişirken insanların yaşlandığını, elf kahramanımızın ise neredeyse aynı kaldığını görürüz. Yamada ve Abe, zamanı bize uzun uzun tarif etmek yerine sayfalar arasında hissettirir.",
          "Volume one passes years in a few pages, formally reflecting Frieren’s sense of time. Human ageing is read alongside changing views of familiar places. The narrative makes duration felt rather than merely explained.",
          "Band eins lässt Jahre in wenigen Seiten vergehen und spiegelt Frierens Zeitgefühl formal. Alternde Menschen stehen neben veränderten vertrauten Orten. Dauer wird erfahrbar statt nur erklärt."
        ]
      ],
      [
        [
          "Geçmiş, yolculuğun bir parçası",
          "Purpose of flashbacks",
          "Funktion der Rückblenden"
        ],
        [
          "Bugünkü bir karşılaşma ansızın eski maceralardan bir anıyı geri getirir. Himmel'in yıllar önce söylediği bir söz ya da küçük bir davranış, Frieren için ancak şimdi anlam kazanabilir. Manga boyunca tekrar karşımıza çıkan ayrıntılara dikkat etmek, onun değişimini takip etmeyi çok daha güzel kılıyor.",
          "Scenes from the former adventure are triggered by present encounters. A gesture can acquire meaning years later. Repeated visual details between past and present help reveal character development.",
          "Szenen der früheren Reise werden durch heutige Begegnungen ausgelöst. Eine Geste kann Jahre später Bedeutung gewinnen. Wiederkehrende visuelle Details verbinden Vergangenheit und Gegenwart."
        ]
      ],
      [
        [
          "Sessizliğin iki farklı dili",
          "Reading approach",
          "Leseansatz"
        ],
        [
          "Mangayı cilt sırasıyla okumak anıların ne zaman ortaya çıktığını koruyor. Anime ise aynı sahnelerin duygusunu müzik, seslendirme ve hareketle zenginleştirebiliyor. İki yapımı karşılaştırırken yalnızca hangi olayların uyarlandığına değil, bir bakışın ya da sessizliğin ne kadar şey anlattığına da dikkat edin.",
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
          "Kuzeye açılan kapı",
          "Purpose of the exam",
          "Zweck der Prüfung"
        ],
        [
          "Frieren, Fern ve Stark kuzeye ilerlemek ister; ancak Kuzey Platosu'na geçiş için birinci sınıf büyücünün eşliği gerekir. Karşılarına çıkan sınav bu yüzden bir güç yarışından fazlasıdır. Yolculuklarına devam edebilmek için adaylarla işbirliği kurmaları ve zor kararlar vermeleri gerekir.",
          "Travel through the Northern Plateau requires a first-class mage. The exam is a practical condition of travel as well as an assessment. Teamwork and decisions reveal the social side of magic.",
          "Für die Reise über das Nordplateau ist ein Magier erster Klasse erforderlich. Die Prüfung ist deshalb eine praktische Reisebedingung. Zusammenarbeit und Entscheidungen zeigen die gesellschaftliche Seite der Magie."
        ]
      ],
      [
        [
          "Serie'nin karşısında Fern",
          "Serie and Fern",
          "Serie und Fern"
        ],
        [
          "Serie, karşısındaki büyücülere kendi uzun deneyiminin süzgecinden bakar. Fern sınavı geçtikten sonra ödül olarak günlük yaşamda işe yarayan bir büyü seçer. Frieren'in sıradan görünen büyülere duyduğu sevginin öğrencisine de geçtiğini görmek, sınavın en anlamlı ayrıntılarından biridir.",
          "Serie judges potential through her own experience. Fern’s success and reward choice underline that magic is not solely for combat. Frieren’s appreciation of everyday spells survives in her pupil in a distinct form.",
          "Serie beurteilt Potenzial anhand eigener Erfahrungen. Ferns Erfolg und Belohnungswahl zeigen, dass Magie nicht nur dem Kampf dient. Frierens Wertschätzung alltäglicher Zauber lebt in ihrer Schülerin weiter."
        ]
      ],
      [
        [
          "Yolculuk henüz bitmedi",
          "Preparing for the journey",
          "Vorbereitung der Reise"
        ],
        [
          "Kuzeye doğru ilerleyen üçlüyü yalnızca yeni düşmanlar beklemiyor. Yeni yerleşimler, geçmişten kalan anılar ve yol boyunca gelişen dostluklar da bu hikâyenin parçası. Yeni sezona hazırlanırken önceki yolculukta Fern, Stark ve Frieren'in birbirlerine nasıl alıştıklarını hatırlamak iyi olabilir. Manga ilerisine ait gelişmeleri ise animeyle karıştırmadan ele almak gerekiyor.",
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
          "Zırhın içinde ne var?",
          "Monsters as living organisms",
          "Monster als Lebewesen"
        ],
        [
          "Laios bir canavar gördüğünde yalnızca onu nasıl yeneceğini düşünmüyor; nasıl yaşadığını ve neyle beslendiğini de merak ediyor. Hareket eden zırhların içinde yumuşakçalar keşfetmesi bunun güzel bir örneği. Bir anda karşımızdaki fantastik düşman, anatomisi olan ve yaşadığı ortama uyum sağlamış bir canlıya dönüşüyor.",
          "Laios treats monsters as organisms with behaviour, diets and habitats rather than merely enemies. Discovering molluscs inside living armour exemplifies biological reinterpretation of fantasy creatures.",
          "Laios betrachtet Monster als Lebewesen mit Verhalten, Nahrung und Lebensraum. Die Entdeckung von Weichtieren in lebenden Rüstungen zeigt eine biologische Neuinterpretation fantastischer Wesen."
        ]
      ],
      [
        [
          "Senshi'nin zindan mutfağı",
          "Senshi and resource balance",
          "Senshi und Ressourcengleichgewicht"
        ],
        [
          "Senshi'nin işi arkadaşlarının karnını doyurmaktan ibaret değil. Golemleri kullanarak kurduğu üretim düzeni, zindanın kaynaklarından onları tüketmeden yararlanabileceğini gösteriyor. Ona göre hangi yaratığın neyle beslendiğini bilmek, bir sonraki öğünü hazırlamak kadar önemli.",
          "Senshi’s cooking does more than satisfy hunger. His cultivation using golems illustrates benefiting from dungeon resources without exhausting them. Understanding relationships among creatures matters as much as obtaining food safely.",
          "Senshis Kochen stillt nicht nur Hunger. Sein Anbau mithilfe von Golems zeigt Ressourcennutzung ohne Erschöpfung. Beziehungen zwischen Kreaturen zu verstehen ist ebenso wichtig wie sichere Nahrungssuche."
        ]
      ],
      [
        [
          "Büyünün karıştığı besin zinciri",
          "Magic and food webs",
          "Magie und Nahrungsnetze"
        ],
        [
          "Ekip derinlere indikçe zindanın sıradan bir ekosistem olmadığını anlıyor. Diriltme, ruhların zindana bağlanması ve buranın nasıl yönetildiği büyüyle örülmüş bu düzenin parçaları. İlk başta sadece komik görünen yemek maceraları, zamanla kimin neyi tükettiği ve arzuların insanı nasıl değiştirdiği üzerine daha büyük bir hikâyeye dönüşüyor.",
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
          "Meraklı savaşçı ve temkinli büyücü",
          "Laios and Marcille",
          "Laios und Marcille"
        ],
        [
          "Laios'un canavarlara duyduğu ilgi ekibin hayatını kurtarabilecek bilgiler sağlıyor; ama arkadaşlarının rahatsızlığını her zaman fark edemiyor. Marcille ise büyü eğitimiyle ekibi güvende tutmaya çalışıyor. Önüne gelen sıra dışı yemeklere verdiği tepkiler, arkadaşlarının alışkanlıklarını öğrenmenin de ayrı bir macera olduğunu hatırlatıyor.",
          "Laios’s fascination with monsters supplies knowledge but can make him miss social cues. Marcille’s magical education supports safety. Her initial food reservations reveal the difficulty of accepting unfamiliar ways of life.",
          "Laios’ Monsterbegeisterung liefert Wissen, erschwert aber soziale Signale. Marcilles Ausbildung unterstützt die Sicherheit. Ihre anfänglichen Essensvorbehalte zeigen die Schwierigkeit fremder Lebensweisen."
        ]
      ],
      [
        [
          "Her maceranın görünmeyen işleri",
          "Chilchuck and Senshi",
          "Chilchuck und Senshi"
        ],
        [
          "Kilitli bir kapıyla karşılaşıldığında Chilchuck'ın becerilerine, yemek vakti geldiğinde Senshi'nin bilgisine ihtiyaç duyuluyor. Biri tuzaklar ve güvenli geçişlerle, diğeri beslenme, dinlenme ve ekipmanla ilgileniyor. Büyük dövüşlerin arasındaki bu küçük işler olmadan ekip zindanda fazla ilerleyemezdi.",
          "Chilchuck specialises in traps and locks, and professional boundaries matter to group safety. Senshi focuses on nutrition, rest and maintenance. They embody the invisible everyday labour behind adventures.",
          "Chilchuck spezialisiert sich auf Fallen und Schlösser; berufliche Grenzen sichern die Gruppe. Senshi achtet auf Ernährung, Ruhe und Pflege. Beide verkörpern die unsichtbare Alltagsarbeit des Abenteuers."
        ]
      ],
      [
        [
          "Birlikte yemek, birlikte yol almak",
          "Different values within the party",
          "Unterschiedliche Werte der Gruppe"
        ],
        [
          "Canavarın yenilip yenilmeyeceği konusunda herkesin fikri aynı değil. Bu tartışmalar eğlenceli olduğu kadar ekibin güvenlik, merak ve etik konusundaki farklı bakışlarını da ortaya çıkarıyor. Birlikte hazırladıkları her yemek, birbirlerinin ihtiyaçlarını biraz daha iyi anlamalarına vesile oluyor.",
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
          "Ejderhadan sonra ne yenir?",
          "The initial goal",
          "Das anfängliche Ziel"
        ],
        [
          "Kızıl ejderhayla karşılaşan ekip Falin'i kaybeder ve yüzeye dönmek zorunda kalır. Onu kurtarmak için acele etmeleri gerekir, fakat yeterli erzakları yoktur. Zindandaki canavarları yemek, ilk bakışta tuhaf bir fikir olsa da maceranın koşullarından doğar.",
          "The Red Dragon encounter separates Falin from the party and forces the others to the surface. Time pressure and limited supplies lead them to forage within the dungeon. Cooking emerges from the adventure’s conditions rather than random comedy.",
          "Die Begegnung mit dem Roten Drachen trennt Falin von der Gruppe und zwingt die anderen an die Oberfläche. Zeitdruck und knappe Vorräte führen zur Nahrungssuche. Kochen entsteht aus den Bedingungen des Abenteuers."
        ]
      ],
      [
        [
          "Ryoko Kui'nin ayrıntılarla kurduğu dünya",
          "Ryoko Kui’s worldbuilding",
          "Ryoko Kuis Weltenbau"
        ],
        [
          "Bir yaratığın nasıl kesildiğini veya pişirildiğini anlatan çizimler, aynı zamanda onun anatomisini tanıtıyor. Karakterlerin farklı fiziksel özellikleri ve alışkanlıkları da halkların yaşam biçimi hakkında ipucu veriyor. Ryoko Kui bu ayrıntıları maceranın içine yerleştirerek evreni uzun açıklamalara gerek kalmadan tanıtıyor.",
          "Monster drawings, recipes and physical differences build the world. Preparing a meal can reveal anatomy; a habit can explain a culture. Visual storytelling conveys information without relying on lengthy exposition.",
          "Monsterzeichnungen, Rezepte und körperliche Unterschiede gestalten die Welt. Eine Mahlzeit erklärt Anatomie, eine Gewohnheit Kultur. Visuelles Erzählen vermittelt Wissen ohne lange Erklärtexte."
        ]
      ],
      [
        [
          "On dört ciltlik bir keşif",
          "A completed main story",
          "Eine abgeschlossene Haupthandlung"
        ],
        [
          "Ana manga 14 ciltten oluşuyor. Baştaki küçük yemek maceralarının giderek zindanın daha büyük sırrına bağlanmasını görmek için ciltleri sırayla okumak en iyi yöntem. Tarifleri hikâyeden ayrı düşünmeyin: yemek, ihtiyaç ve arzu ilerleyen bölümlerde maceranın kalbine yerleşiyor.",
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
          "Bir canavar, bir keşif, bir öğün",
          "Rhythm of an episode",
          "Rhythmus einer Episode"
        ],
        [
          "Ekip yeni bir yaratıkla karşılaşır, nasıl yaşadığını anlamaya çalışır ve çoğu zaman ondan bir yemek çıkarır. Birçok bölümün eğlencesi bu döngüden geliyor. Ancak her öğünde yalnızca yeni bir tarif öğrenmiyoruz; arkadaşların birbirlerine biraz daha alıştıklarını da görüyoruz.",
          "Encountering a creature, learning how it lives and preparing food establish the rhythm of many episodes. The structure rewards discovery and each meal makes a small change in the party’s relationships.",
          "Begegnung, Erforschung und Zubereitung einer Kreatur prägen viele Folgen. Die Struktur belohnt Entdeckung, und jede Mahlzeit verändert Beziehungen ein wenig."
        ]
      ],
      [
        [
          "Studio Trigger'ın mutfağı",
          "Studio Trigger’s adaptation",
          "Studio Triggers Adaption"
        ],
        [
          "Canavarların hareketleri, pişen yemeklerin dokusu ve karakterlerin yüz ifadeleri animasyonla daha da belirginleşiyor. Bir an önceki tehlikeli dövüşün ardından gelen yemek hazırlığı hem komik bir geçiş hem de zindanın nasıl işlediğini gösteren bir sahne hâline geliyor.",
          "Animation highlights monster motion, food textures and expressions. The contrast between action and cooking strengthens comedy while revealing the dungeon’s physical logic.",
          "Die Animation betont Monsterbewegungen, Texturen und Mimik. Der Kontrast zwischen Action und Kochen verstärkt die Komik und zeigt die physische Logik des Dungeons."
        ]
      ],
      [
        [
          "Animeyi bitirdikten sonra",
          "Viewing and reading route",
          "Seh- und Leseweg"
        ],
        [
          "İlk sezonu bölüm sırasıyla izlemek yeterli. Ana manga tamamlandığı için sonraki olayları erkenden öğrenmek istemeyen izleyiciler spoiler uyarılarına dikkat etmeli. İki yapımı karşılaştırırken küçük açıklamaların çıkarılmasıyla hikâyeyi değiştiren daha büyük uyarlama tercihlerini birbirinden ayırmak faydalı.",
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
          "Yeni dizi ne zaman başlıyor?",
          "Release schedule",
          "Veröffentlichungsplan"
        ],
        [
          "HBO'nun 8 Aralık 2026 tarihli fragman duyurusuna göre sekiz bölümlük ilk sezon, 25 Aralık'ta ilk iki bölümüyle başlayacak. Şimdilik elimizde duyurular ve fragman var; dizinin kendisini değerlendirebilmek için yayımlanmış bölümleri görmemiz gerekiyor.",
          "HBO's December 8, 2026 trailer announcement confirms that the first two episodes of the eight-episode season are scheduled for December 25. As the series has not yet premiered, this is a report on the announced schedule and adaptation, not a season review.",
          "Laut HBOs Trailer-Ankündigung vom 8. Dezember 2026 sollen die ersten beiden Folgen der achtteiligen Staffel am 25. Dezember erscheinen. Da die Serie noch nicht gestartet ist, handelt es sich um eine Meldung zum Zeitplan, nicht um eine Staffelrezension."
        ]
      ],
      [
        [
          "Felsefe Taşı'na yeniden dönüyoruz",
          "What does the new adaptation cover?",
          "Was erzählt die neue Adaption?"
        ],
        [
          "İlk sezon, Harry'nin Hogwarts'la tanıştığı Felsefe Taşı romanını anlatacak. Tek bir kitaba bütün bir sezon ayrılması, okul hayatını ve filmlerde kısa süre gördüğümüz karakterleri daha yakından tanımamıza olanak verebilir. Hangi sahnelerin gerçekten yer alacağını ise henüz bilmiyoruz.",
          "The first season adapts Philosopher's Stone. A full season for one book may allow more time for school life and supporting characters than the film format. The treatment of individual scenes cannot be established before release.",
          "Die erste Staffel adaptiert Stein der Weisen. Eine Staffel pro Buch könnte mehr Raum für Schulalltag und Nebenfiguren bieten. Die Umsetzung einzelner Szenen lässt sich vor der Veröffentlichung nicht abschließend beurteilen."
        ]
      ],
      [
        [
          "İzlemeye nereden başlamalı?",
          "Before watching",
          "Vor dem Anschauen"
        ],
        [
          "Diziye başlamak için eski filmleri izlemiş olmanız gerekmiyor. Ama Felsefe Taşı'nı yeniden okumak isterseniz Harry'nin Dursley ailesinin yanındaki hayatından Hogwarts'taki ilk yılına geçişini takip etmek güzel bir hazırlık olabilir. Yeni bölümler geldikçe kitap, film ve dizi arasındaki farkları somut örneklerle değerlendirmek daha anlamlı olacak.",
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
