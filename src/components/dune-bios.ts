import type {Locale} from "@/lib/i18n";
const biographies:Record<string,string[][]>={
  "paul-atreides": [
    [
      "Bir varisin iki adı",
      "Caladan’da Paul’e bir gün yöneteceği insanları tanıması öğretilir. Arrakis’e vardığında ise çölde nasıl yürüneceğini bile bilmez. Bir dükün oğluyla Fremenlerin arasında duran mesafeyi ilk kapatan şey, damıtıcı giysisini kimse göstermeden doğru biçimde bağlamasıdır. Liet-Kynes bu küçük ayrıntıda eski bir kehanetin izini görür.",
      "Stilgar ona sietch içinde Usul adını verir. Paul ise herkesin önünde taşıyacağı adı çöl faresinden alır. Yıllar sonra ordular Muad’Dib diye haykırırken, Chani’nin ona Usul diye seslenmesi ikisinin paylaştığı hayatı hatırlatır."
    ],
    [
      "Two names for an heir",
      "On Caladan Paul learns to understand the people he will govern. On Arrakis he has to learn how to walk on sand. The distance between a duke’s son and the Fremen first narrows when he fits his stillsuit correctly without instruction. Liet-Kynes recognizes a detail from an old prophecy.",
      "Stilgar gives him the private name Usul. Paul chooses the desert mouse for his public name. Years later, as armies cry out for Muad’Dib, Chani’s use of Usul recalls the life they share away from his followers."
    ],
    [
      "Zwei Namen für einen Erben",
      "Auf Caladan lernt Paul, die Menschen zu verstehen, die er einmal regieren soll. Auf Arrakis muss er selbst das Gehen im Sand lernen. Als der Herzogssohn seinen Destillanzug ohne Anleitung richtig anlegt, erkennt Liet-Kynes darin ein Zeichen aus einer alten Prophezeiung.",
      "Stilgar gibt ihm im Sietch den Namen Usul. Für seinen öffentlichen Namen wählt Paul die Wüstenmaus. Als später ganze Heere Muad’Dib rufen, erinnert Chanis vertrautes Usul an das Leben, das nur ihnen gehört."
    ]
  ],
  "jessica": [
    [
      "Mapes’in yarım kalan cümlesi",
      "Arrakeen’de yeni evinin görevlisi Mapes’le karşılaşan Jessica, kadının kendisinden belirli bir yanıt beklediğini sezer. Bir sözcük söyler, Mapes’in tepkisini dinler ve susar. Rahibe Anaların yüzyıllar önce çöle bıraktığı bir inanç, o duraksamanın içinde anneyle oğluna sığınacak bir yer açar.",
      "Jessica, Sietch Tabr’da Rahibe Ana’nın anılarını devralırken hamiledir. Henüz doğmamış Alia da bu anılara uyanır. Jessica’nın topluluğa kabul edilmesini sağlayan tören, kızının bir çocuk gibi büyüme şansını elinden alır."
    ],
    [
      "The word Mapes supplied",
      "In Arrakeen, Jessica senses that her new housekeeper Mapes expects a particular answer. She begins a phrase, hears Mapes react and stops. In that pause, a belief planted generations earlier by the Sisterhood begins to offer refuge to a mother and son.",
      "Jessica is pregnant when she inherits the Reverend Mother’s memories at Sietch Tabr. Her unborn daughter Alia awakens to them too. The rite that wins Jessica a place in the community costs Alia an ordinary childhood."
    ],
    [
      "Das Wort, das Mapes ergänzte",
      "In Arrakeen spürt Jessica, dass ihre neue Haushälterin Mapes eine bestimmte Antwort erwartet. Sie beginnt einen Satz, hört die Reaktion und schweigt. In dieser Pause eröffnet ein vor Generationen verbreiteter Glaube Mutter und Sohn Aussicht auf Zuflucht.",
      "Als Jessica im Sietch Tabr die Erinnerungen der Ehrwürdigen Mutter übernimmt, ist sie schwanger. Auch die ungeborene Alia erwacht mit diesen Erinnerungen. Das Ritual sichert Jessica einen Platz in der Gemeinschaft und nimmt Alia die Möglichkeit einer gewöhnlichen Kindheit."
    ]
  ],
  "leto-atreides": [
    [
      "Baharat tarlasındaki karar",
      "Bir baharat hasadını izlerken Dük Leto, yaklaşan solucanı ve hasat makinesini kaldıracak taşıyıcının kaybolduğunu öğrenir. Kendi hava araçlarında işçilere yer açtırır. Baharatı geride bırakma kararına en çok şaşıran kişi, uzun yıllar Harkonnen yönetimini izlemiş olan Kynes’tır.",
      "Leto’nun Jessica’yla evlenmemesi başka bir hanedanla ittifak ihtimalini açık tutar. Arrakis’te işler tersine dönerken en ağır pişmanlıklarından biri, hayatını paylaştığı kadına kendi adını vermemiş olmasıdır."
    ],
    [
      "A choice in the spice fields",
      "During a spice harvest, Leto learns that a worm is approaching and the carryall has vanished. He makes room for the workers aboard his own aircraft. His willingness to abandon the spice astonishes Kynes, who has spent years watching Harkonnen rule.",
      "Remaining unmarried keeps a dynastic alliance possible. As his position on Arrakis crumbles, Leto deeply regrets never having given Jessica his name."
    ],
    [
      "Eine Entscheidung im Gewürzfeld",
      "Bei einer Gewürzernte erfährt Leto, dass ein Wurm naht und der Transporter verschwunden ist. Er lässt in seinen eigenen Fluggeräten Platz für die Arbeiter schaffen. Besonders Kynes, der die Harkonnen jahrelang erlebt hat, überrascht es, wie bereitwillig Leto das Gewürz aufgibt.",
      "Als unverheirateter Herzog bleibt Leto für ein Bündnis durch Heirat verfügbar. Als seine Herrschaft auf Arrakis zerfällt, bereut er zutiefst, Jessica nie geheiratet zu haben."
    ]
  ],
  "duncan-idaho": [
    [
      "İki sadakat",
      "Duncan, Atreides ailesinden önce Arrakis’e gider. Stilgar onu kendi halkı arasında kabul etmek ister. Dükün önüne gelen ilginç teklif, Duncan’ın hem Fremenlere hem de Atreideslere hizmet edebilmesidir. Leto’nun bu düzenlemeye razı olması iki tarafın birbirine güvenmeyi öğrendiği ilk anlardan biridir.",
      "Dune Mesihi’nde Paul’ün karşısına Hayt adıyla çıkan ghola, Duncan’ın yüzünü taşır. Paul’ün dostuna duyduğu özlem, Hayt’ın kendi geçmişine ilişkin kuşkularıyla iç içe geçer."
    ],
    [
      "Two loyalties",
      "Duncan reaches Arrakis ahead of the family. Stilgar wants to welcome him among his people. The duke receives an unusual proposal allowing Duncan to serve both the Fremen and House Atreides. Leto’s agreement is an early act of mutual trust.",
      "In Dune Messiah a ghola called Hayt appears before Paul wearing Duncan’s face. Paul’s longing for his friend becomes entangled with Hayt’s doubts about his own past."
    ],
    [
      "Zweifache Treue",
      "Duncan erreicht Arrakis vor der Familie. Stilgar möchte ihn bei seinem Volk aufnehmen. Dem Herzog wird vorgeschlagen, Duncan zugleich den Fremen und den Atreides dienen zu lassen. Letos Zustimmung ist ein erstes Zeichen gegenseitigen Vertrauens.",
      "Im zweiten Roman tritt der Ghola Hayt mit Duncans Gesicht vor Paul. Pauls Sehnsucht nach seinem Freund verbindet sich mit Hayts Zweifeln an der eigenen Vergangenheit."
    ]
  ],
  "gurney-halleck": [
    [
      "Balisetin dokuz teli",
      "Gurney, Paul’ün derslerine bazen bir şarkıyla, bazen de hiç beklenmedik bir ciddiyetle girer. Genç veliahtın ruh hâline bakıp dersi ertelemeye niyeti yoktur. Giedi Prime’da ailesini kaybeden Gurney için bir gün hazırlıksız yakalanmanın bedeli fazlasıyla tanıdıktır.",
      "Kaçakçılar arasında geçirdiği yıllarda Jessica’nın Dük’e ihanet ettiğine inanır. Paul’ü yeniden bulduğunda Gurney’nin eski ailesine duyduğu sadakat, Jessica’nın hayatını tehlikeye atacak kadar katılaşmıştır."
    ],
    [
      "Nine strings of the baliset",
      "Gurney sometimes greets Paul with a song and sometimes with alarming seriousness. The heir’s mood is no reason to postpone a lesson. Having lost his family on Giedi Prime, Gurney knows what a single unguarded day can cost.",
      "Among the smugglers he clings to the belief that Jessica betrayed the duke. By the time he finds Paul again, his loyalty to the family has hardened into a conviction that threatens Jessica’s life."
    ],
    [
      "Neun Saiten des Balisets",
      "Mal begrüßt Gurney Paul mit einem Lied, mal mit erschreckendem Ernst. Schlechte Laune ist für ihn kein Grund, eine Unterrichtsstunde zu verschieben. Seit dem Verlust seiner Familie auf Giedi Prime weiß er, was ein unachtsamer Tag kosten kann.",
      "Bei den Schmugglern hält er an dem Glauben fest, Jessica habe den Herzog verraten. Als er Paul wiederfindet, ist seine Treue zur Familie zu einer Überzeugung erstarrt, die Jessica in Gefahr bringt."
    ]
  ],
  "thufir-hawat": [
    [
      "Bir Mentat’ın kör noktası",
      "Üç kuşak Atreides’e hizmet eden Hawat, Arrakeen’deki evin duvarlarından personelin geçmişine kadar her ayrıntıyı inceler. Buna karşın Suk Okulu’nun koşullandırmasını tartışılmaz kabul eder. Düşmanlarının planında en önemli yeri, Hawat’ın bir daha sınamaya gerek duymadığı bu varsayım tutar.",
      "Baron’un hizmetine girdiğinde bile Atreideslere bağlı kalır. Son karşılaşmalarında Paul’ün ona hâlâ güvenmesi, Hawat’ın kendi başarısızlığıyla yüzleştiği anı ağırlaştırır."
    ],
    [
      "A Mentat’s blind spot",
      "After serving three generations of Atreides, Hawat examines everything from the walls of the Arrakeen residence to the staff’s past. Yet he takes Suk conditioning for granted. His enemies build their plan around the very assumption he sees no reason to test again.",
      "Even in the Baron’s service he remains loyal to the Atreides. At their final meeting Paul’s continued trust makes Hawat’s reckoning with his failure all the more painful."
    ],
    [
      "Der blinde Fleck eines Mentaten",
      "Hawat hat drei Generationen der Atreides gedient. In Arrakeen prüft er die Mauern der Residenz ebenso wie die Vergangenheit des Personals. Die Konditionierung der Suk-Schule hält er für unfehlbar. Genau auf diese Annahme bauen seine Gegner.",
      "Selbst im Dienst des Barons bleibt er den Atreides treu. Bei ihrer letzten Begegnung macht Pauls ungebrochenes Vertrauen Hawat das eigene Versagen besonders schmerzlich."
    ]
  ],
  "chani": [
    [
      "Rüyalardaki yabancı",
      "Paul onu daha Caladan’dayken rüyalarında görür. Chani’nin karşısında bulduğu genç ise çölde bir geceyi nasıl geçireceğini bile yeni öğrenmektedir. Jamis’in Paul’e meydan okuduğu gün Chani’nin ona verdiği küçük bir öğüt, ikisinin geleceğini değiştirir.",
      "Paul tahta çıktığında Chani’nin saraydaki yeri bir anlaşmanın dışında kalır. Dune Mesihi’nde çocuk sahibi olma isteği, Atreides soyunu kimin sürdüreceğine karar vermek isteyenlerin müdahalesiyle yıllarca ertelenir."
    ],
    [
      "The stranger from the dreams",
      "Paul dreams of her on Caladan. The young man Chani actually meets is still learning how to spend a night in the desert. On the day Jamis challenges Paul, a small piece of advice from Chani changes both their futures.",
      "When Paul takes the throne, the political settlement leaves Chani without a formal title as his wife. In Dune Messiah those who wish to control the Atreides succession have spent years frustrating her hopes for a child."
    ],
    [
      "Die Fremde aus den Träumen",
      "Schon auf Caladan träumt Paul von ihr. Der junge Mann, dem Chani begegnet, lernt gerade erst, wie man eine Nacht in der Wüste übersteht. Als Jamis Paul herausfordert, verändert ein kurzer Rat von Chani beider Zukunft.",
      "Als Paul den Thron besteigt, bleibt Chani der Titel seiner Ehefrau verwehrt. Im zweiten Roman zeigt sich, wie Menschen, die über die Nachfolge bestimmen wollen, ihren Kinderwunsch jahrelang hintertrieben haben."
    ]
  ],
  "stilgar": [
    [
      "Bir damla suyun değeri",
      "Stilgar, Dük Leto’nun huzurunda masaya tükürdüğünde odadakiler hakarete uğradıklarını sanır. Duncan Idaho araya girip bu hareketin çölde neye mal olduğunu açıklar. Stilgar, henüz tanımadığı bir hanedana kendi bedeninin suyundan vermiştir.",
      "Paul, Stilgar’ın kendisine eskisi gibi karşı çıkmadığını fark ettiğinde bir dostunu kaybettiğini düşünür. Yıllar sonra Paul’ün çocuklarını koruma sorumluluğu, Stilgar’ı yeniden kendi hükmüne güvenmek zorunda bırakır."
    ],
    [
      "The worth of a drop of water",
      "When Stilgar spits on the table before Duke Leto, the room takes offense. Duncan Idaho intervenes to explain the cost of that gesture in the desert. Stilgar has given a house he barely knows some of his body’s own water.",
      "When Stilgar stops challenging him as he once did, Paul feels he has lost a friend. Years later, responsibility for Paul’s children forces Stilgar to trust his own judgment again."
    ],
    [
      "Der Wert eines Tropfens Wasser",
      "Als Stilgar vor Herzog Leto auf den Tisch spuckt, fühlen sich die Anwesenden beleidigt. Duncan Idaho erklärt, was diese Geste in der Wüste kostet. Stilgar hat einem kaum vertrauten Haus etwas vom Wasser seines eigenen Körpers geschenkt.",
      "Als Stilgar ihm nicht mehr wie früher widerspricht, glaubt Paul, einen Freund verloren zu haben. Jahre später muss Stilgar beim Schutz von Pauls Kindern wieder seinem eigenen Urteil vertrauen."
    ]
  ],
  "liet-kynes": [
    [
      "İki adı olan gezegenbilimci",
      "Atreideslerin karşısına çıkan Dr. Kynes, Arrakis’in el değiştirmesini denetlemekle görevli bir imparatorluk yetkilisidir. Fremenlerin sözünü ettiği Liet ise çölde kuşaklar boyunca sürecek bir çalışmayı yönetir. Pardot Kynes’ın oğluna bıraktığı miras, bir gün torunlarının açık havada su görebileceği fikridir.",
      "Çölde tek başına kaldığında Kynes babasının sesini duyar. Altındaki kumda bir baharat patlamasının işaretlerini herkesten iyi okur. Yıllarca anlamaya çalıştığı gezegenin son dersini de böyle alır."
    ],
    [
      "A planetologist with two names",
      "Dr. Kynes is the imperial official overseeing the transfer of Arrakis. The Fremen speak of Liet, who directs a project spanning generations. The legacy Pardot Kynes left his son is the idea that their descendants might one day see open water in the desert.",
      "Alone in the desert, Kynes hears his father’s voice. He can read the signs of a spice blow beneath him better than anyone. The planet he spent his life studying gives him one last lesson."
    ],
    [
      "Ein Planetologe mit zwei Namen",
      "Dr. Kynes überwacht im Auftrag des Imperators die Übergabe von Arrakis. Die Fremen sprechen von Liet, der ein Vorhaben über Generationen hinweg leitet. Pardot Kynes hinterließ seinem Sohn die Vorstellung, dass ihre Nachkommen einmal offenes Wasser in der Wüste sehen könnten.",
      "Allein in der Wüste hört Kynes die Stimme seines Vaters. Die Anzeichen eines Gewürzausbruchs unter sich versteht er besser als jeder andere. Der Planet, den er sein Leben lang erforscht hat, erteilt ihm eine letzte Lektion."
    ]
  ],
  "mapes": [
    [
      "Jessica’nın sustuğu an",
      "Mapes, Arrakeen’deki konutta Jessica’nın karşısına bir sınavla çıkar. Yanında getirdiği armağanın anlamını bu yabancı kadının bilip bilmediğini öğrenmek ister. Jessica’nın başladığı cümleyi sevinçle karşılayan Mapes, duymayı beklediği cevabın bir bölümünü kendisi tamamlar. Okur böylece eski bir Fremen inancının nasıl canlı kaldığını görür.",
      "Paul hayatını kurtardığında Mapes borcunu bir uyarıyla öder. Atreideslerin arasında bir hain vardır. Kim olduğunu bilmemesi, bu bilginin aileyi kurtarmaya yetmeyeceği anlamına gelir."
    ],
    [
      "When Jessica fell silent",
      "At the Arrakeen residence Mapes puts Jessica to a test. Does this stranger understand the meaning of her gift? Delighted by the first words of Jessica’s reply, Mapes supplies part of the answer herself. In that exchange an old Fremen belief comes alive.",
      "When Paul saves her life, Mapes repays him with a warning. There is a traitor among the Atreides. She cannot name the person, and the warning alone cannot save the family."
    ],
    [
      "Als Jessica schwieg",
      "In der Residenz von Arrakeen stellt Mapes Jessica auf die Probe. Versteht diese Fremde die Bedeutung ihres Geschenks? Über die ersten Worte von Jessicas Antwort ist Mapes so erfreut, dass sie den Gedanken selbst ergänzt. In diesem Gespräch wird ein alter Glaube der Fremen lebendig.",
      "Als Paul ihr das Leben rettet, begleicht Mapes ihre Schuld mit einer Warnung. Unter den Atreides gibt es einen Verräter. Sie kennt seinen Namen nicht, und die Warnung allein kann die Familie nicht retten."
    ]
  ],
  "vladimir-harkonnen": [
    [
      "Bir gezegenin hesabı",
      "Baron için Arrakis’in devri bir muhasebe meselesidir. Yıllarca biriktirdiği baharat servetini tek bir hamleye yatırır. Hesabının en pahalı kalemi de askerlerini gezegenler arasında taşıyacak Lonca’nın talep ettiği ücrettir. Zafer kazansa bile borcu çölün insanları ödeyecektir.",
      "Rabban’a üretimi artırmak için tanıdığı serbestliğin ikinci bir amacı vardır. Baron, sömürü dayanılmaz hâle geldiğinde Feyd’i halkın gözünde kurtarıcı olarak sahneye çıkarmayı düşünür."
    ],
    [
      "The price of a planet",
      "The Baron treats the transfer of Arrakis as a question of accounts. He stakes years of spice profits on a single move. His greatest expense is the Guild’s price for transporting troops between worlds. Even if he wins, the people of the desert will pay the bill.",
      "Rabban’s freedom to extract more spice serves another purpose. Once his rule becomes unbearable, the Baron intends to present Feyd as a liberator."
    ],
    [
      "Der Preis eines Planeten",
      "Für den Baron ist die Übergabe von Arrakis eine Frage der Bilanz. Er setzt die Gewürzgewinne vieler Jahre auf einen Zug. Den höchsten Preis verlangt die Gilde für den Transport seiner Truppen. Selbst bei einem Sieg wird die Bevölkerung der Wüste die Rechnung bezahlen.",
      "Die freie Hand, die er Rabban bei der Ausbeutung lässt, hat einen zweiten Zweck. Sobald die Herrschaft unerträglich wird, will der Baron Feyd als Befreier präsentieren."
    ]
  ],
  "feyd-rautha": [
    [
      "Giedi Prime’ın seyircileri",
      "Feyd’in yetişkinliğe adım attığı gün arenadaki gösteriyi izleyenler arasında Lady Margot Fenring de vardır. Kalabalığın gözünde Feyd geleceğin baronudur. Margot ise aynı gençte Bene Gesserit’in kuşaklar boyu korumak istediği bir soyun devamını görür.",
      "Feyd ve Paul imparatorun huzurunda karşılaştıklarında, kardeşliğin bir zamanlar evlilikle birleştirmek istediği iki soyun geleceği o karşılaşmaya bağlanır."
    ],
    [
      "An audience on Giedi Prime",
      "Lady Margot Fenring is in the audience for Feyd’s coming-of-age spectacle in the arena. The crowd sees a future baron. Margot sees the continuation of a bloodline the Bene Gesserit have spent generations preserving.",
      "When Feyd and Paul meet before the emperor, the encounter decides the fate of two bloodlines the Sisterhood once intended to unite through marriage."
    ],
    [
      "Das Publikum auf Giedi Prime",
      "Lady Margot Fenring beobachtet das Schauspiel zu Feyds Volljährigkeit in der Arena. Die Menge sieht einen künftigen Baron. Margot sieht in ihm die Fortsetzung einer Blutlinie, die die Bene Gesserit seit Generationen bewahren.",
      "Als sich Feyd und Paul vor dem Imperator begegnen, entscheidet sich das Schicksal zweier Blutlinien, die die Schwesternschaft einst durch Heirat vereinen wollte."
    ]
  ],
  "shaddam-iv": [
    [
      "Tahtın görünmeyen sınırı",
      "Şaddam’ın en büyük kaygısı Landsraad’daki hanedanların aynı anda kendisine karşı dönmesidir. Dük Leto’nun diğer soylular arasında gördüğü saygı bu ihtimali güçlendirir. Bu yüzden imparatorun Atreideslere verebileceği en tehlikeli görev, dışarıdan bakıldığında büyük bir terfiye benzer.",
      "Arrakis’e bizzat geldiğinde Şaddam’ın yanında bütün bir saray vardır. Buna rağmen tahtın geleceğini belirleyen şey Paul’ün baharat akışını durdurabileceğine Lonca’yı ikna etmesidir."
    ],
    [
      "The limits of the throne",
      "Shaddam fears the Houses of the Landsraad turning against him together. Duke Leto’s standing among his peers makes that prospect credible. The most dangerous assignment the emperor can give the Atreides therefore looks like an extraordinary promotion.",
      "Shaddam brings his court to Arrakis. Yet the throne’s fate turns on Paul convincing the Guild that he can stop the flow of spice."
    ],
    [
      "Die Grenzen des Throns",
      "Shaddam fürchtet einen gemeinsamen Aufstand der Häuser im Landsraad. Herzog Letos Ansehen unter den Adeligen macht diese Gefahr greifbar. So wirkt der gefährlichste Auftrag für die Atreides nach außen wie eine außerordentliche Beförderung.",
      "Shaddam bringt seinen Hofstaat nach Arrakis. Über die Zukunft des Throns entscheidet jedoch Pauls Fähigkeit, die Gilde von seiner Kontrolle über den Gewürzfluss zu überzeugen."
    ]
  ],
  "irulan": [
    [
      "Hikâyeyi ilk anlatan kişi",
      "Okur Irulan’ın kalemiyle, kendisi olayların içine girmeden çok önce tanışır. Bölüm başlarında onun kitaplarından alınan parçalar Paul’ün ileride hangi adla anılacağını fısıldar. Bir yanda geleceğin büyük hükümdarı, diğer yanda odasında sınanmayı bekleyen tedirgin bir çocuk vardır.",
      "Paul’le evliliği iki hanedanı birbirine bağlar. İlerleyen yıllarda Chani’nin çocuklarının yetişmesinde sorumluluk alması, Irulan’ın Atreides ailesindeki yerini bu siyasi evlilikten daha kalıcı biçimde değiştirir."
    ],
    [
      "The first voice in the story",
      "Readers encounter Irulan’s writing long before she enters the action. Excerpts from her books at the start of chapters hint at the name by which Paul will be remembered. Her portrait of a great ruler sits beside the sight of an anxious boy awaiting a test.",
      "Her marriage to Paul binds two dynasties. Later, helping raise Chani’s children changes her place in the Atreides family more profoundly than the marriage ever did."
    ],
    [
      "Die erste Stimme der Geschichte",
      "Irulans Texte begegnen uns lange vor ihrem persönlichen Auftritt. Auszüge aus ihren Büchern verraten zu Kapitelbeginn, unter welchem Namen Paul bekannt werden wird. Neben ihrem Bild eines großen Herrschers steht ein verunsicherter Junge, dem eine Prüfung bevorsteht.",
      "Ihre Ehe mit Paul verbindet zwei Dynastien. Später übernimmt sie Verantwortung für Chanis Kinder. Das verändert ihren Platz in der Familie tiefer, als es die Ehe je vermochte."
    ]
  ],
  "leto-ii": [
    [
      "İkizlerin ortak sırrı",
      "Sietch Tabr’daki yetişkinler Leto ile Ghanima’nın geleceğini tartışırken ikizler kendi içlerinde çok daha eski sesleri dinler. Doğumlarından önce uyandıkları ata hafızası sayesinde, hiç tanımadıkları atalarının hayatlarını içeriden tanırlar. Birbirlerine duydukları güven bu kalabalığın içinde kendi seslerini ayırt etmelerine yardım eder.",
      "Leto, Altın Yol’u seçtiğinde kum alabalıklarıyla kurduğu bağ bedenini dönüştürmeye başlar. Bu kararın bedeli binlerce yıllık bir hükümdarlık boyunca insanlara yaklaşma biçiminde, hatta birine dokunabilme ihtimalinde hissedilir."
    ],
    [
      "The secret the twins share",
      "While the adults at Sietch Tabr debate their future, Leto and Ghanima listen to much older voices within. Ancestral memories awakened before birth let them know the lives of ancestors they never met from the inside. Trust in each other helps them distinguish their own voices in the crowd.",
      "When Leto chooses the Golden Path, his bond with the sandtrout begins to transform his body. Across millennia of rule, the cost of that choice reaches into the simplest possibility of human contact."
    ],
    [
      "Das Geheimnis der Zwillinge",
      "Während die Erwachsenen im Sietch Tabr über ihre Zukunft beraten, lauschen Leto und Ghanima viel älteren Stimmen in sich. Durch die vorgeburtlich erwachten Ahnenerinnerungen kennen sie das Leben längst verstorbener Vorfahren von innen. Ihr gegenseitiges Vertrauen hilft ihnen, die eigene Stimme herauszuhören.",
      "Als Leto den Goldenen Pfad wählt, beginnt die Verbindung mit den Sandforellen seinen Körper zu verändern. Über Jahrtausende der Herrschaft zeigt sich der Preis dieser Entscheidung selbst in der Frage, ob er einen Menschen berühren kann."
    ]
  ]
};
export function biography(slug:string,locale:Locale){
 const [heading,story,spoiler]=biographies[slug][{tr:0,en:1,de:2}[locale]];
 return {heading,story,spoiler};
}