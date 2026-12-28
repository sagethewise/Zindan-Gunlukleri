import type {Locale} from "./i18n";

/**
 * Longer texts for the Dune characters readers search for most. `who`, `facts` and `questions` stay visible,
 * so they must not give the story away; everything else belongs in `spoilers`, one box per entry.
 */
export type DuneCharacterCopy={who:[string,string];factsTitle:string;facts:[string,string][];questions:[string,string][];spoilers:[string,string[]][];more?:[string,string]};
export const duneCharacterCopy:Record<string,Record<Locale,DuneCharacterCopy>>={
 stilgar: {
  tr: {
   who: [
    "Stilgar kimdir?",
    "Stilgar, Arrakis’teki Fremen yerleşimlerinden Sietch Tabr’ın naibi, yani lideridir. Halkının suyundan, güvenliğinden ve kurallarından sorumludur. Paul Atreides ile Leydi Jessica çöle sığındığında onları topluluğuna kabul eden de odur."
   ],
   factsTitle: "Kısa bilgiler",
   facts: [
    [
     "Halkı",
     "Fremen"
    ],
    [
     "Yaşadığı yer",
     "Sietch Tabr, Arrakis"
    ],
    [
     "Görevi",
     "Naib, yani topluluğun lideri"
    ],
    [
     "Ailesi",
     "Romanlarda Chani’nin dayısı; eşlerinden biri Harah"
    ],
    [
     "Romanları",
     "Dune, Dune Mesihi ve Dune Çocukları"
    ],
    [
     "Yeni filmlerdeki oyuncusu",
     "Javier Bardem"
    ]
   ],
   questions: [
    [
     "Naib ne demek?",
     "Naib, bir Fremen topluluğunun lideridir. Bu görev soydan gelmez; topluluğun lidere duyduğu güvene ve onu koruyabilmesine dayanır."
    ],
    [
     "Stilgar ile Chani akraba mı?",
     "Frank Herbert’ın romanlarında evet: Chani, Stilgar’ın yeğenidir. Filmler ise bu bağdan söz etmez. Orada Stilgar’ı Chani’nin ailesinden biri olarak değil, savaşçılarından sorumlu bir lider olarak görürüz."
    ],
    [
     "Stilgar neden Dük Leto’nun önünde tükürür?",
     "Arrakis’te su, canlı kalmanın bedelidir. Tükürmek kendi bedeninin suyundan vermek demektir, bu yüzden bir hakaret değil saygı göstergesidir. Sahne hem romanda hem 2021 yapımı filmde vardır ve Atreides ile Fremenlerin birbirini ne kadar az tanıdığını gösterir."
    ]
   ],
   spoilers: [
    [
     "Kitap ve film arasındaki farklar · Spoiler",
     [
      "Romandaki Stilgar temkinli bir siyasetçidir. Paul’ü hem kehanet hem de halkına sağlayacağı yarar açısından tartar. Zamanla dostluğun yerini hayranlık alır ve Paul bunu bir kayıp olarak yaşar.",
      "Dune: Part Two inancı baştan öne çıkarır. Bu filmde Stilgar, Paul’ün her davranışını, hatta kehaneti reddetmesini bile işaret sayar. Kuşku duyma görevi ise Chani’ye geçer. Romanda Chani, Paul’ün yanında kalır.",
      "Fremen geleneğine göre yeni bir lider, eskisini düelloda öldürerek başa geçer. Paul bunu reddeder, çünkü Stilgar’ı kaybetmek kendi gücünü eksiltmek olur. Bu karar hem romanda hem filmde bir dönüm noktasıdır."
     ]
    ],
    [
     "Stilgar’ın sonraki romanlardaki hikâyesi · Spoiler",
     [
      "Dune Mesihi’nde Stilgar, imparator olan Paul’ün en yakın çevresindedir. Çölün eski kuralları ile sarayın düzeni arasında kalmıştır.",
      "Dune Çocukları’nda Paul’ün ikizleri Leto ile Ghanima, Sietch Tabr’da onun koruması altındadır. Alia’nın yönetimi giderek sertleşir. Stilgar uzun süre tarafsız kalmaya çalışır.",
      "Duncan Idaho, Sietch Tabr’da Alia’nın adamı Javid’i öldürür ve Stilgar’ı kendisini öldürmeye kışkırtır. Böylece tarafsızlık biter. Stilgar, Ghanima ve Irulan’ı da yanına alarak halkıyla çöle çekilir."
     ]
    ],
    [
     "Stilgar’a Dune: Part Three’de ne oluyor? · Spoiler",
     [
      "Filmin başında Stilgar, Muad’Dib adına yürütülen savaşlarda Fremenlere komuta eder. Sonrasında geri çekilmiş bir hayat sürer. Şekil değiştiren Scytale onun kılığına girer ve Paul’ü tuzağa çekmek için bu kimliği kullanır. Stilgar filmin sonunda hayattadır ve Paul’ün geride iki çocuk bıraktığını öğrenir."
     ]
    ]
   ],
   more: [
    "dune-part-three-first-reviews",
    "Dune: Part Three: İlk eleştiriler ve puanlar"
   ]
  },
  en: {
   who: [
    "Who is Stilgar?",
    "Stilgar is the Naib, or leader, of Sietch Tabr, a Fremen community on Arrakis. He answers for its water, safety and laws. When Paul Atreides and Lady Jessica flee into the desert, he is the one who takes them in."
   ],
   factsTitle: "At a glance",
   facts: [
    [
     "People",
     "Fremen"
    ],
    [
     "Home",
     "Sietch Tabr, Arrakis"
    ],
    [
     "Position",
     "Naib, the leader of his community"
    ],
    [
     "Family",
     "Chani’s uncle in the novels; Harah is one of his wives"
    ],
    [
     "Novels",
     "Dune, Dune Messiah and Children of Dune"
    ],
    [
     "Actor in the new films",
     "Javier Bardem"
    ]
   ],
   questions: [
    [
     "What does Naib mean?",
     "A Naib leads a Fremen community. The position is not inherited; it rests on the trust of the people and the ability to protect them."
    ],
    [
     "Are Stilgar and Chani related?",
     "In Frank Herbert’s novels, yes: Chani is Stilgar’s niece. The films never mention it. There he appears as the leader responsible for her and the other fighters, not as a member of her family."
    ],
    [
     "Why does Stilgar spit in front of Duke Leto?",
     "On Arrakis, water is the price of staying alive. To spit is to give away some of your own body’s water, so the gesture is a sign of respect, not an insult. The scene is in both the novel and the 2021 film, and it shows how little the Atreides and the Fremen know about each other."
    ]
   ],
   spoilers: [
    [
     "Differences between the book and the films · Spoilers",
     [
      "In the novel, Stilgar is a careful politician. He weighs Paul both against the prophecy and by what he can do for the Fremen. Friendship slowly turns into awe, and Paul feels that as a loss.",
      "Dune: Part Two puts his faith up front. He reads everything Paul does as a sign, even his denial of the prophecy. The role of the doubter goes to Chani, who stays at Paul’s side in the novel.",
      "By Fremen custom, a new leader takes over by killing the old one in a duel. Paul refuses, because losing Stilgar would only weaken him. That decision is a turning point in both the novel and the film."
     ]
    ],
    [
     "Stilgar in the later novels · Spoilers",
     [
      "In Dune Messiah, Stilgar belongs to the inner circle of Paul, now emperor. He is caught between the old laws of the desert and life at court.",
      "In Children of Dune, Paul’s twins Leto and Ghanima live under his protection in Sietch Tabr. Alia’s rule grows harsher, and for a long time Stilgar tries to stay neutral.",
      "Duncan Idaho kills Alia’s agent Javid in Sietch Tabr and provokes Stilgar into killing him in turn. Neutrality is over. Stilgar leads his people into the desert, taking Ghanima and Irulan with him."
     ]
    ],
    [
     "What happens to Stilgar in Dune: Part Three? · Spoilers",
     [
      "As the film opens, Stilgar commands Fremen forces in the wars fought in Muad’Dib’s name. Later he lives in retirement. The shapeshifter Scytale takes on his appearance and uses it to lure Paul into a trap. Stilgar is alive at the end and learns that Paul has left two children behind."
     ]
    ]
   ],
   more: [
    "dune-part-three-first-reviews",
    "Dune: Part Three: First reviews and scores"
   ]
  },
  de: {
   who: [
    "Wer ist Stilgar?",
    "Stilgar ist der Naib, also der Anführer, von Sietch Tabr, einer Gemeinschaft der Fremen auf Arrakis. Er ist für Wasser, Sicherheit und Regeln seiner Leute verantwortlich. Als Paul Atreides und Lady Jessica in die Wüste fliehen, nimmt er sie auf."
   ],
   factsTitle: "Steckbrief",
   facts: [
    [
     "Volk",
     "Fremen"
    ],
    [
     "Heimat",
     "Sietch Tabr, Arrakis"
    ],
    [
     "Amt",
     "Naib, Anführer seiner Gemeinschaft"
    ],
    [
     "Familie",
     "In den Romanen Chanis Onkel; Harah ist eine seiner Frauen"
    ],
    [
     "Romane",
     "Der Wüstenplanet, Der Herr des Wüstenplaneten und Die Kinder des Wüstenplaneten"
    ],
    [
     "Schauspieler in den neuen Filmen",
     "Javier Bardem"
    ]
   ],
   questions: [
    [
     "Was bedeutet Naib?",
     "Ein Naib führt eine Gemeinschaft der Fremen. Das Amt wird nicht vererbt, sondern beruht auf dem Vertrauen der Menschen und der Fähigkeit, sie zu schützen."
    ],
    [
     "Sind Stilgar und Chani verwandt?",
     "In Frank Herberts Romanen ja: Chani ist Stilgars Nichte. Die Filme erwähnen das nicht. Dort ist er der Anführer, der für sie und die anderen Kämpfer verantwortlich ist, nicht ein Teil ihrer Familie."
    ],
    [
     "Warum spuckt Stilgar vor Herzog Leto auf den Tisch?",
     "Auf Arrakis entscheidet Wasser über Leben und Tod. Wer spuckt, gibt etwas vom Wasser des eigenen Körpers her. Die Geste ist deshalb ein Zeichen von Respekt und keine Beleidigung. Die Szene kommt im Roman und im Film von 2021 vor und zeigt, wie wenig Atreides und Fremen voneinander wissen."
    ]
   ],
   spoilers: [
    [
     "Unterschiede zwischen Buch und Film · Spoiler",
     [
      "Im Roman ist Stilgar ein vorsichtiger Politiker. Er misst Paul an der Prophezeiung, aber auch daran, was er für die Fremen tun kann. Aus Freundschaft wird langsam Ehrfurcht, und Paul empfindet das als Verlust.",
      "Dune: Part Two stellt seinen Glauben von Anfang an in den Vordergrund. Er deutet alles, was Paul tut, als Zeichen, sogar dessen Widerspruch gegen die Prophezeiung. Die Zweifel übernimmt Chani, die im Roman an Pauls Seite bleibt.",
      "Nach dem Brauch der Fremen wird ein neuer Anführer, wer den alten im Zweikampf tötet. Paul weigert sich, denn ohne Stilgar wäre er schwächer. Diese Entscheidung ist in Roman und Film ein Wendepunkt."
     ]
    ],
    [
     "Stilgar in den späteren Romanen · Spoiler",
     [
      "In Der Herr des Wüstenplaneten gehört Stilgar zum engsten Kreis um Paul, der nun Imperator ist. Er steht zwischen den alten Gesetzen der Wüste und dem Leben am Hof.",
      "In Die Kinder des Wüstenplaneten leben Pauls Zwillinge Leto und Ghanima unter seinem Schutz in Sietch Tabr. Alias Herrschaft wird immer härter, und lange versucht Stilgar, neutral zu bleiben.",
      "Duncan Idaho tötet in Sietch Tabr Alias Vertrauten Javid und bringt Stilgar dazu, ihn selbst zu töten. Damit ist die Neutralität vorbei. Stilgar zieht mit seinen Leuten in die Wüste und nimmt Ghanima und Irulan mit."
     ]
    ],
    [
     "Was passiert mit Stilgar in Dune: Part Three? · Spoiler",
     [
      "Zu Beginn des Films befehligt Stilgar Fremen in den Kriegen, die im Namen von Muad’Dib geführt werden. Später lebt er zurückgezogen. Der Gestaltwandler Scytale nimmt sein Aussehen an und lockt Paul damit in eine Falle. Stilgar ist am Ende am Leben und erfährt, dass Paul zwei Kinder hinterlassen hat."
     ]
    ]
   ],
   more: [
    "dune-part-three-first-reviews",
    "Dune: Part Three: Erste Kritiken und Wertungen"
   ]
  }
 },
 "vladimir-harkonnen": {
  tr: {
   who: [
    "Baron Harkonnen kimdir?",
    "Baron Vladimir Harkonnen, Giedi Prime’ı yöneten Harkonnen Hanedanı’nın başı ve Dune’un baş kötüsüdür. Arrakis’i yıllarca o sömürür. İmparator gezegeni Atreides Hanedanı’na verdiğinde geri almak için hazırlanan tuzağın mimarı da odur. Gücünü kaba kuvvetten çok sabırdan, paradan ve insanların zaaflarını bilmesinden alır."
   ],
   factsTitle: "Kısa bilgiler",
   facts: [
    [
     "Hanedanı",
     "Harkonnen"
    ],
    [
     "Gezegeni",
     "Giedi Prime"
    ],
    [
     "Unvanı",
     "Baron"
    ],
    [
     "Yeğenleri",
     "Glossu Rabban ve Feyd-Rautha"
    ],
    [
     "Mentat’ı",
     "Piter de Vries"
    ],
    [
     "Düşmanı",
     "Atreides Hanedanı, özellikle Dük Leto"
    ],
    [
     "Yeni filmlerdeki oyuncusu",
     "Stellan Skarsgård"
    ]
   ],
   questions: [
    [
     "Baron Harkonnen nasıl havada duruyor?",
     "Uçmuyor. Çok ağır olduğu için bedenine bağlı süspansörler ağırlığının büyük bölümünü taşır. Süspansör, Dune evreninde lambaları ve ağır yükleri de havada tutan yerçekimi önleyici bir aygıttır. Romanda Baron bu destekle hafif adımlarla yürür. Denis Villeneuve’ün filmleri fikri büyütür ve onu odanın tavanına kadar yükseltir."
    ],
    [
     "Harkonnenler Atreides’ten neden nefret ediyor?",
     "İki hanedanın düşmanlığı, Dune’daki olaylardan binlerce yıl önceye uzanır. Bir Atreides, Corrin Savaşı’ndan sonra bir Harkonnen’i korkaklıkla suçlayıp sürgüne göndermiştir. Kan davası yani kanly o günden beri sürer. Baron’un buna eklediği kişisel nedenler de var: Leto’nun diğer hanedanlar arasındaki itibarını kıskanır ve Arrakis’in gelirini kaybetmeye dayanamaz."
    ],
    [
     "Mentat Piter de Vries kimdir?",
     "Baron’un hesaplarını yapan insan bilgisayardır. Romanda zekâsı kadar zalimliğiyle de tanınır, Arrakis tuzağının ayrıntılarını o kurar. Baron onu kullanır, ama ona güvenmez ve yerine geçecek kişiyi önceden düşünür."
    ],
    [
     "Baron, Feyd ile Rabban’a neden farklı davranıyor?",
     "Rabban’a Arrakis’i ezme görevini verir, çünkü halkın ondan nefret etmesini ister. Feyd ise sonra gelip gezegeni bu zulümden kurtaran kişi olacaktır. Böylece Baron hem baharatı alır hem de seçtiği varisi sevdirir."
    ]
   ],
   spoilers: [
    [
     "Kitap ve film arasındaki farklar · Spoiler",
     [
      "Roman, Baron’un planını daha ilk bölümlerde açıklar. Hainin kim olduğunu okur bilir, Atreides ise bilmez. Gerilim “ne olacak?” sorusundan değil, “fark edecekler mi?” sorusundan doğar. 2021 yapımı film bu bilgiyi daha geç verir.",
      "Romandaki Baron çok konuşur, övünür ve planlarını yeğenlerine ders gibi anlatır. Stellan Skarsgård’ın canlandırdığı Baron ise az konuşur, sessizliğiyle korkutur.",
      "Romanda Atreides’in Mentat’ı Thufir Hawat esir düşer ve Baron onu kendi hizmetine alır. Villeneuve’ün filmleri bu kısmı atlar. 1984 yapımı filmde Baron’un yüzü yaralarla kaplıdır, romanda böyle bir hastalıktan söz edilmez."
     ]
    ],
    [
     "Baron Harkonnen kimin babası? · Spoiler",
     [
      "Leydi Jessica’nın. Bene Gesserit, soy programı için bu bağı gizli tutmuştur ve Baron da bilmez. Yani Paul Atreides, en büyük düşmanının torunudur.",
      "Romanda bunu Paul, babasının ölümünden sonra çölde geçirdiği ilk gecede sezer ve annesine söyler. Dune: Part Two’da ise gerçek, Hayat Suyu’ndan sonra ortaya çıkar."
     ]
    ],
    [
     "Baron Harkonnen’in sonu · Spoiler",
     [
      "Romanda Baron’u torunu Alia öldürür. Küçük kız, imparatorun çadırında ona gom jabbar denilen zehirli iğneyi batırır. Dune: Part Two’da ise Alia henüz doğmamıştır, bu yüzden Baron’u Paul öldürür ve ona dedesi olarak seslenir.",
      "Hikâyesi ölümüyle bitmez. Dune Çocukları’nda Alia, atalarının anılarını taşımanın bedelini öder: Baron’un sesi zihninde güçlenir ve onu yavaş yavaş ele geçirir."
     ]
    ]
   ]
  },
  en: {
   who: [
    "Who is Baron Harkonnen?",
    "Baron Vladimir Harkonnen rules Giedi Prime as head of House Harkonnen and is the main villain of Dune. For years he drains Arrakis of its wealth. When the emperor hands the planet to House Atreides, he designs the trap that will win it back. His power rests less on brute force than on patience, money and a sharp eye for other people’s weaknesses."
   ],
   factsTitle: "At a glance",
   facts: [
    [
     "House",
     "Harkonnen"
    ],
    [
     "Planet",
     "Giedi Prime"
    ],
    [
     "Title",
     "Baron"
    ],
    [
     "Nephews",
     "Glossu Rabban and Feyd-Rautha"
    ],
    [
     "Mentat",
     "Piter de Vries"
    ],
    [
     "Enemy",
     "House Atreides, above all Duke Leto"
    ],
    [
     "Actor in the new films",
     "Stellan Skarsgård"
    ]
   ],
   questions: [
    [
     "How does Baron Harkonnen float?",
     "He does not fly. Because of his great weight he wears suspensors, which carry most of it. A suspensor is a device in the Dune universe that cancels gravity and also keeps lamps and heavy loads in the air. In the novel it lets the Baron walk with light steps. Denis Villeneuve’s films take the idea further and lift him up to the ceiling."
    ],
    [
     "Why do the Harkonnens hate the Atreides?",
     "The feud goes back thousands of years before the events of Dune. After the Battle of Corrin, an Atreides had a Harkonnen banished for cowardice, and the vendetta, called kanly, has lasted ever since. The Baron adds reasons of his own: he envies Leto’s standing among the other Houses, and he cannot bear to lose the income from Arrakis."
    ],
    [
     "Who is Piter de Vries?",
     "He is the Baron’s Mentat, a human computer. In the novel he is as cruel as he is clever, and he works out the details of the trap on Arrakis. The Baron uses him but does not trust him, and already has a replacement in mind."
    ],
    [
     "Why does the Baron treat Feyd and Rabban differently?",
     "Rabban is sent to crush Arrakis because the Baron wants him to be hated. Feyd is meant to arrive later and free the planet from that cruelty. The Baron would collect the spice and win affection for his chosen heir at the same time."
    ]
   ],
   spoilers: [
    [
     "Differences between the book and the films · Spoilers",
     [
      "The novel reveals the Baron’s plan in its opening chapters. Readers know who the traitor is while the Atreides do not, so the tension lies in whether they will notice in time. The 2021 film holds this back for longer.",
      "The Baron of the novel talks a lot, boasts and explains his schemes to his nephews like lessons. Stellan Skarsgård’s version says little and frightens people with silence.",
      "In the novel, the Atreides Mentat Thufir Hawat is captured and the Baron takes him into his service. Villeneuve’s films leave this out. In the 1984 film the Baron’s face is covered in sores, an illness the novel never mentions."
     ]
    ],
    [
     "Whose father is Baron Harkonnen? · Spoilers",
     [
      "Lady Jessica’s. The Bene Gesserit kept this secret for the sake of their breeding program, and the Baron does not know it either. Paul Atreides is the grandson of his greatest enemy.",
      "In the novel Paul senses it on his first night in the desert after his father’s death and tells his mother. In Dune: Part Two the truth comes out through the Water of Life."
     ]
    ],
    [
     "How does Baron Harkonnen die? · Spoilers",
     [
      "In the novel his granddaughter Alia kills him. In the emperor’s tent the little girl pricks him with a gom jabbar, a poisoned needle. In Dune: Part Two Alia has not been born yet, so Paul kills the Baron himself and calls him grandfather.",
      "Death does not end his story. In Children of Dune, Alia pays the price for carrying her ancestors’ memories: the Baron’s voice grows stronger in her mind and slowly takes control."
     ]
    ]
   ]
  },
  de: {
   who: [
    "Wer ist Baron Harkonnen?",
    "Baron Wladimir Harkonnen, im Original Vladimir, herrscht als Oberhaupt des Hauses Harkonnen über Giedi Primus und ist der große Gegenspieler in Dune. Jahrelang beutet er Arrakis aus. Als der Imperator den Planeten dem Haus Atreides übergibt, entwirft er die Falle, mit der er ihn zurückgewinnen will. Seine Macht beruht weniger auf roher Gewalt als auf Geduld, Geld und einem Blick für die Schwächen anderer."
   ],
   factsTitle: "Steckbrief",
   facts: [
    [
     "Haus",
     "Harkonnen"
    ],
    [
     "Planet",
     "Giedi Primus"
    ],
    [
     "Titel",
     "Baron"
    ],
    [
     "Neffen",
     "Glossu Rabban und Feyd-Rautha"
    ],
    [
     "Mentat",
     "Piter de Vries"
    ],
    [
     "Feind",
     "Haus Atreides, vor allem Herzog Leto"
    ],
    [
     "Schauspieler in den neuen Filmen",
     "Stellan Skarsgård"
    ]
   ],
   questions: [
    [
     "Warum kann Baron Harkonnen schweben?",
     "Er fliegt nicht. Wegen seines enormen Gewichts trägt er Suspensoren, die ihm den größten Teil davon abnehmen. Solche Geräte heben in der Welt von Dune die Schwerkraft auf und halten auch Lampen und schwere Lasten in der Luft. Im Roman geht der Baron dadurch mit leichten Schritten. Die Filme von Denis Villeneuve treiben die Idee weiter und lassen ihn bis unter die Decke steigen."
    ],
    [
     "Warum hassen die Harkonnen die Atreides?",
     "Die Fehde reicht Jahrtausende vor die Ereignisse von Dune zurück. Nach der Schlacht von Corrin ließ ein Atreides einen Harkonnen wegen Feigheit verbannen. Seither herrscht Blutrache, genannt Kanly. Dazu kommen eigene Gründe des Barons: Er neidet Leto das Ansehen bei den anderen Häusern und erträgt es nicht, die Einnahmen von Arrakis zu verlieren."
    ],
    [
     "Wer ist Piter de Vries?",
     "Der Mentat des Barons, also ein menschlicher Computer. Im Roman ist er so grausam wie klug und arbeitet die Falle auf Arrakis im Einzelnen aus. Der Baron benutzt ihn, traut ihm aber nicht und denkt bereits an einen Nachfolger."
    ],
    [
     "Warum behandelt der Baron Feyd und Rabban unterschiedlich?",
     "Rabban soll Arrakis unterdrücken, denn der Baron will, dass man ihn hasst. Feyd soll später kommen und den Planeten von dieser Grausamkeit befreien. So bekäme der Baron das Gewürz und zugleich einen beliebten Erben."
    ]
   ],
   spoilers: [
    [
     "Unterschiede zwischen Buch und Film · Spoiler",
     [
      "Der Roman verrät den Plan des Barons schon in den ersten Kapiteln. Man kennt den Verräter, die Atreides kennen ihn nicht. Spannend ist also, ob sie es rechtzeitig merken. Der Film von 2021 hält dieses Wissen länger zurück.",
      "Im Buch redet der Baron viel, prahlt und erklärt seinen Neffen seine Pläne wie Lektionen. Stellan Skarsgård spielt ihn wortkarg und macht gerade durch Schweigen Angst.",
      "Im Roman gerät Thufir Hawat, der Mentat der Atreides, in Gefangenschaft und muss dem Baron dienen. Villeneuves Filme lassen das weg. Im Film von 1984 ist das Gesicht des Barons voller Geschwüre, von dieser Krankheit steht im Roman nichts."
     ]
    ],
    [
     "Wessen Vater ist Baron Harkonnen? · Spoiler",
     [
      "Der Vater von Lady Jessica. Die Bene Gesserit haben das für ihr Zuchtprogramm geheim gehalten, auch der Baron weiß nichts davon. Paul Atreides ist also der Enkel seines größten Feindes.",
      "Im Roman spürt Paul es in der ersten Nacht in der Wüste nach dem Tod seines Vaters und sagt es seiner Mutter. In Dune: Part Two kommt die Wahrheit durch das Wasser des Lebens ans Licht."
     ]
    ],
    [
     "Wie stirbt Baron Harkonnen? · Spoiler",
     [
      "Im Roman tötet ihn seine Enkelin Alia. Im Zelt des Imperators sticht ihn das kleine Mädchen mit einem Gom Jabbar, einer vergifteten Nadel. In Dune: Part Two ist Alia noch nicht geboren. Dort tötet Paul den Baron selbst und nennt ihn Großvater.",
      "Mit dem Tod endet seine Geschichte nicht. In Die Kinder des Wüstenplaneten zahlt Alia den Preis dafür, dass sie die Erinnerungen ihrer Vorfahren trägt: Die Stimme des Barons wird in ihr stärker und übernimmt langsam die Kontrolle."
     ]
    ]
   ]
  }
 },
 "leto-atreides": {
  tr: {
   who: [
    "Dük Leto Atreides kimdir?",
    "Dük Leto, Caladan’ı yöneten Atreides Hanedanı’nın başı ve Paul’ün babasıdır. Halkı onu Adil Leto olarak anar. İmparatorun emriyle okyanus gezegeni Caladan’ı bırakıp Arrakis’in yönetimini devralır. Bunun bir tuzak olabileceğini bilir, ama reddetmek hanedanını kaçak durumuna düşüreceği için gitmeyi seçer."
   ],
   factsTitle: "Kısa bilgiler",
   facts: [
    [
     "Hanedanı",
     "Atreides"
    ],
    [
     "Gezegeni",
     "Caladan, sonra Arrakis"
    ],
    [
     "Eşi",
     "Leydi Jessica, resmî nikâhı olmayan hayat arkadaşı"
    ],
    [
     "Oğlu",
     "Paul Atreides"
    ],
    [
     "Danışmanları",
     "Thufir Hawat, Gurney Halleck, Duncan Idaho ve Dr. Yueh"
    ],
    [
     "Yeni filmdeki oyuncusu",
     "Oscar Isaac"
    ]
   ],
   questions: [
    [
     "Leto neden Jessica ile evlenmedi?",
     "Bekâr bir dük, diğer hanedanlar için olası bir damattır. Leto bu ihtimali pazarlık gücü olarak açık tutar. Jessica’yı sevmediği için değil, siyaset gereği böyle davranır ve ona eşi gibi değer verir."
    ],
    [
     "Leto tuzağı biliyorsa neden Arrakis’e gidiyor?",
     "İmparatorun emrini reddeden bir hanedan, haklarını kaybedip kaçak durumuna düşer. Leto’nun bir planı da vardır: Fremenlerle ittifak kurmak. Caladan’da gücü denizden ve havadan gelir, Arrakis’te ise “çöl gücü”nü kazanmak ister. Tuzağı bilmenin onu bozmanın ilk adımı olduğunu düşünür, ama hazırlık için zamanı yetmez."
    ],
    [
     "Yemek odasındaki boğa başı ne anlama geliyor?",
     "Leto’nun babası Yaşlı Dük, boğa güreşinde ölmüştür. Onu öldüren boğanın başı ailenin duvarında asılıdır ve Arrakis’e de götürülür. Atreides’in cesareti ile gösteriş için tehlikeye atılma huyunu aynı anda hatırlatır."
    ],
    [
     "İmparator Dük Leto’dan neden çekiniyor?",
     "Leto, büyük hanedanların meclisi Landsraad’da sözü dinlenen biridir. Duncan Idaho ile Gurney Halleck’in yetiştirdiği askerleri de az sayıda olmalarına rağmen imparatorun Sardaukar birliklerine yaklaşır. Hem sevilen hem iyi askeri olan bir dük, taht için tehlikelidir."
    ]
   ],
   spoilers: [
    [
     "Kitap ve film arasındaki farklar · Spoiler",
     [
      "Romanda Baron, Leto’nun yakın çevresine şüphe tohumu eker ve Jessica’yı hain gibi gösterir. Leto buna inanmaz, ama düşmanı yanıltmak için inanmış gibi yapar ve gerçeği yalnızca Paul’e söyler. 2021 yapımı film bu yan hikâyeyi çıkarır.",
      "Romanda Leto yorgun ve zaman zaman sert bir yöneticidir, propagandayı bilerek kullanır. Oscar Isaac’in Leto’su ise daha çok sıcak bir baba olarak öne çıkar. Paul’e, bu görevi istemese bile oğlu olmasının yeterli olduğunu söylediği sahne filme özgüdür."
     ]
    ],
    [
     "Dük Leto nasıl ölüyor? · Spoiler",
     [
      "Hain Dr. Yueh, karısını Harkonnenlerin elinden kurtarabilmek için Leto’yu Baron’a teslim eder. Aynı zamanda Leto’nun ağzına, ısırınca zehirli gaz çıkaran sahte bir diş yerleştirir. Leto dişi kırar ve ölür. Gaz Piter de Vries’i de öldürür, Baron ise kurtulur. Filmde bunu, süspansörleriyle tavana yükselerek başarır.",
      "Yueh, Paul ile Jessica’nın kaçmasını sağlar ve dükün mühür yüzüğünü onlara ulaştırır. Bu yüzük romanda da filmde de Paul’ün babasının yerini almasının simgesidir."
     ]
    ],
    [
     "I. Leto ile II. Leto aynı kişi mi? · Spoiler",
     [
      "Hayır. II. Leto, Paul’ün oğludur ve adını dedesinden alır. Romanlarda bu adı iki çocuk taşır: İlki, Paul ile Chani’nin bebekken öldürülen oğludur. İkincisi, Ghanima’nın ikizi ve Dune Tanrı İmparatoru’nun başkişisidir."
     ]
    ]
   ]
  },
  en: {
   who: [
    "Who is Duke Leto Atreides?",
    "Duke Leto is the head of House Atreides, ruler of Caladan and Paul’s father. His people call him Leto the Just. On the emperor’s order he gives up the ocean world of Caladan and takes over Arrakis. He suspects a trap, but refusing would make his House an outlaw, so he goes."
   ],
   factsTitle: "At a glance",
   facts: [
    [
     "House",
     "Atreides"
    ],
    [
     "Planet",
     "Caladan, later Arrakis"
    ],
    [
     "Partner",
     "Lady Jessica, his companion without a formal marriage"
    ],
    [
     "Son",
     "Paul Atreides"
    ],
    [
     "Advisers",
     "Thufir Hawat, Gurney Halleck, Duncan Idaho and Dr. Yueh"
    ],
    [
     "Actor in the new film",
     "Oscar Isaac"
    ]
   ],
   questions: [
    [
     "Why did Leto never marry Jessica?",
     "An unmarried duke is a possible son-in-law for every other House, and Leto keeps that option open as leverage. The reason is politics, not a lack of love, and he treats her as his wife in everything but name."
    ],
    [
     "Why does Leto go to Arrakis if he knows it is a trap?",
     "A House that refuses the emperor’s order loses its rights and becomes an outlaw. Leto also has a plan: an alliance with the Fremen. On Caladan his strength came from sea and air, and on Arrakis he wants “desert power”. He believes that knowing about a trap is the first step in escaping it, but he runs out of time."
    ],
    [
     "What does the bull’s head in the dining hall mean?",
     "Leto’s father, the Old Duke, died in a bullfight. The head of the bull that killed him hangs on the family’s wall and travels to Arrakis with them. It recalls the courage of the Atreides, and also their habit of courting danger for show."
    ],
    [
     "Why does the emperor fear Duke Leto?",
     "Leto is respected in the Landsraad, the assembly of the great Houses. His soldiers, trained by Duncan Idaho and Gurney Halleck, are few but come close to the emperor’s own Sardaukar. A duke who is both loved and well armed is a danger to the throne."
    ]
   ],
   spoilers: [
    [
     "Differences between the book and the film · Spoilers",
     [
      "In the novel the Baron plants suspicion among Leto’s circle and makes Jessica look like the traitor. Leto does not believe it, but pretends to in order to mislead his enemies, and tells only Paul the truth. The 2021 film drops this subplot.",
      "The Leto of the novel is a tired and sometimes harsh ruler who uses propaganda on purpose. Oscar Isaac’s Leto comes across mainly as a warm father. The scene where he tells Paul that being his son is enough, even if he never wants to lead, was written for the film."
     ]
    ],
    [
     "How does Duke Leto die? · Spoilers",
     [
      "The traitor Dr. Yueh hands Leto over to the Baron in the hope of saving his wife from the Harkonnens. He also plants a false tooth in Leto’s mouth that releases poison gas when bitten. Leto breaks it and dies. The gas kills Piter de Vries too, but the Baron survives. In the film he does so by rising to the ceiling on his suspensors.",
      "Yueh makes sure that Paul and Jessica can flee and gets the ducal signet ring to them. In both the novel and the film the ring stands for Paul taking his father’s place."
     ]
    ],
    [
     "Are Leto I and Leto II the same person? · Spoilers",
     [
      "No. Leto II is Paul’s son, named after his grandfather. Two children carry the name in the novels. The first is the son of Paul and Chani who is killed as a baby. The second is Ghanima’s twin and the central figure of God Emperor of Dune."
     ]
    ]
   ]
  },
  de: {
   who: [
    "Wer ist Herzog Leto Atreides?",
    "Herzog Leto ist das Oberhaupt des Hauses Atreides, Herrscher von Caladan und Pauls Vater. Sein Volk nennt ihn Leto den Gerechten. Auf Befehl des Imperators verlässt er die Ozeanwelt Caladan und übernimmt Arrakis. Er ahnt eine Falle. Eine Weigerung würde sein Haus aber zu Geächteten machen, deshalb geht er."
   ],
   factsTitle: "Steckbrief",
   facts: [
    [
     "Haus",
     "Atreides"
    ],
    [
     "Planet",
     "Caladan, später Arrakis"
    ],
    [
     "Partnerin",
     "Lady Jessica, seine Gefährtin ohne offizielle Ehe"
    ],
    [
     "Sohn",
     "Paul Atreides"
    ],
    [
     "Berater",
     "Thufir Hawat, Gurney Halleck, Duncan Idaho und Dr. Yueh"
    ],
    [
     "Schauspieler im neuen Film",
     "Oscar Isaac"
    ]
   ],
   questions: [
    [
     "Warum hat Leto Jessica nie geheiratet?",
     "Ein unverheirateter Herzog ist für jedes andere Haus ein möglicher Schwiegersohn. Diese Möglichkeit hält sich Leto als Druckmittel offen. Der Grund ist Politik und nicht fehlende Liebe, denn er behandelt Jessica wie seine Frau."
    ],
    [
     "Warum geht Leto nach Arrakis, obwohl er die Falle ahnt?",
     "Ein Haus, das dem Imperator den Gehorsam verweigert, verliert seine Rechte und gilt als geächtet. Leto hat außerdem einen Plan: ein Bündnis mit den Fremen. Auf Caladan stützte er sich auf Macht zu Wasser und in der Luft, auf Arrakis will er die Macht der Wüste gewinnen. Eine Falle zu kennen hält er für den ersten Schritt, ihr zu entgehen. Doch ihm fehlt die Zeit."
    ],
    [
     "Was bedeutet der Stierkopf im Speisesaal?",
     "Letos Vater, der Alte Herzog, starb bei einem Stierkampf. Der Kopf des Stiers, der ihn tötete, hängt bei der Familie an der Wand und reist mit nach Arrakis. Er erinnert an den Mut der Atreides und auch an ihren Hang, sich zur Schau in Gefahr zu begeben."
    ],
    [
     "Warum fürchtet der Imperator Herzog Leto?",
     "Leto genießt im Landsraad, der Versammlung der großen Häuser, hohes Ansehen. Seine Soldaten, ausgebildet von Duncan Idaho und Gurney Halleck, sind wenige, reichen aber fast an die Sardaukar des Imperators heran. Ein beliebter Herzog mit guten Truppen ist eine Gefahr für den Thron."
    ]
   ],
   spoilers: [
    [
     "Unterschiede zwischen Buch und Film · Spoiler",
     [
      "Im Roman sät der Baron Misstrauen in Letos Umfeld und lässt Jessica wie die Verräterin aussehen. Leto glaubt es nicht, tut aber so, um seine Feinde zu täuschen, und sagt nur Paul die Wahrheit. Der Film von 2021 streicht diesen Handlungsstrang.",
      "Im Buch ist Leto ein müder, manchmal harter Herrscher, der Propaganda bewusst einsetzt. Oscar Isaac spielt ihn vor allem als warmherzigen Vater. Die Szene, in der er Paul sagt, es genüge, dass er sein Sohn ist, auch wenn er nie herrschen will, wurde für den Film geschrieben."
     ]
    ],
    [
     "Wie stirbt Herzog Leto? · Spoiler",
     [
      "Der Verräter Dr. Yueh liefert Leto dem Baron aus, weil er seine Frau vor den Harkonnen retten will. Zugleich setzt er Leto einen falschen Zahn ein, der beim Zubeißen Giftgas freigibt. Leto zerbeißt ihn und stirbt. Das Gas tötet auch Piter de Vries, der Baron überlebt. Im Film gelingt ihm das, weil er mit seinen Suspensoren zur Decke steigt.",
      "Yueh ermöglicht Paul und Jessica die Flucht und lässt ihnen den herzoglichen Siegelring zukommen. In Roman und Film steht der Ring dafür, dass Paul an die Stelle seines Vaters tritt."
     ]
    ],
    [
     "Sind Leto I. und Leto II. dieselbe Person? · Spoiler",
     [
      "Nein. Leto II. ist Pauls Sohn und nach seinem Großvater benannt. In den Romanen tragen zwei Kinder diesen Namen. Das erste ist der Sohn von Paul und Chani, der als Säugling getötet wird. Das zweite ist Ghanimas Zwilling und die Hauptfigur in Der Gottkaiser des Wüstenplaneten."
     ]
    ]
   ]
  }
 },
 "feyd-rautha": {
  tr: {
   who: [
    "Feyd-Rautha kimdir?",
    "Feyd-Rautha Harkonnen, Baron Vladimir Harkonnen’in küçük yeğeni ve seçtiği varistir. Paul Atreides ile aynı yaşlardadır, iyi eğitilmiş bir dövüşçüdür ve kalabalığın sevgisini nasıl kazanacağını bilir. Hikâyedeki işlevi Paul’e ayna tutmaktır: ikisi de büyük bir hanedanın varisi, ama bambaşka evlerde büyümüşlerdir."
   ],
   factsTitle: "Kısa bilgiler",
   facts: [
    [
     "Hanedanı",
     "Harkonnen"
    ],
    [
     "Gezegeni",
     "Giedi Prime"
    ],
    [
     "Konumu",
     "Na-Baron, yani baronluğun varisi"
    ],
    [
     "Ailesi",
     "Baron’un yeğeni, Glossu Rabban’ın küçük kardeşi"
    ],
    [
     "Yaşı",
     "Romanın başında yaklaşık on altı"
    ],
    [
     "Oyuncuları",
     "Sting (1984), Matt Keeslar (2000), Austin Butler (2024)"
    ]
   ],
   questions: [
    [
     "Feyd-Rautha 2021 yapımı filmde var mı?",
     "Hayır. İlk film Baron ile Rabban’a odaklanır. Feyd, Dune: Part Two’da ortaya çıkar. Romanda ise Baron, planlarını anlattığı ilk bölümde onu yanında bulundurur."
    ],
    [
     "Feyd-Rautha ile Rabban arasındaki fark ne?",
     "Rabban kaba güçle yönetir ve lakabı Canavar’dır. Feyd ise soğukkanlı, gösterişli ve hesapçıdır. Baron ikisini bilerek farklı kullanır: Rabban’dan nefret edilmesini, Feyd’in ise kurtarıcı olarak sevilmesini ister."
    ],
    [
     "Bene Gesserit neden Feyd-Rautha ile ilgileniyor?",
     "Tarikat, kuşaklar boyunca soyları eşleştirerek Kwisatz Haderach dedikleri kişiyi elde etmeye çalışır. Planlarına göre Jessica bir kız doğuracak, bu kız da Feyd ile evlenip iki düşman hanedanı birleştirecekti. Jessica, Leto için bir oğul doğurunca hesap bozuldu."
    ],
    [
     "Dune: Part Two’da Giedi Prime neden siyah beyaz?",
     "Filmde gezegenin güneşi siyahtır ve dışarıdaki sahnelerde renkleri siler. Bu sahneler kızılötesi görüntüyle çekilmiştir. Romanda böyle bir güneş yoktur, buluş filme aittir."
    ]
   ],
   spoilers: [
    [
     "Kitap ve film arasındaki farklar · Spoiler",
     [
      "Romandaki arena sahnesi bir hiledir. Feyd, on yedinci yaş gününde yüzüncü gladyatörüyle dövüşür. Rakip bu kez uyuşturulmamıştır, ama bunu Feyd ile Thufir Hawat birlikte ayarlamıştır ve Feyd’in elinde gizli bir üstünlük vardır. Amaç hem halkı etkilemek hem de köle efendisini gözden düşürmektir.",
      "Filmde ise uyuşturulmamış rakip Baron’un sürprizidir ve karşısındakiler esir Atreides askerleridir. Feyd bunu dürüst bir dövüş sayar ve hoşuna gider. Böylece roman onu düzenbaz, film ise onurunu kendi ölçüsüyle tartan tehlikeli bir savaşçı olarak gösterir.",
      "Romanda Feyd amcasını öldürtmeye çalışır ve yakalanır. Baron onu cezalandırır, ama ileride tahtı bırakacağına söz vererek uzlaşır. Film bu suikast hikâyesini anlatmaz."
     ]
    ],
    [
     "Feyd-Rautha’nın Paul ile düellosu · Spoiler",
     [
      "Hikâyenin sonunda Paul, imparatorun önünde Feyd ile bıçak dövüşüne çıkar. Romanda Feyd’in kemerinde gizli, zehirli bir iğne vardır. Bene Gesserit, Feyd’e onu bir an için felç edecek bir sözcük yerleştirmiştir. Paul bu sözcüğü bilir ama kullanmak istemez ve dövüşü kendi gücüyle kazanır.",
      "Dune: Part Two’da Feyd, Paul’ü iki kez yaralar. Paul bıçağı bedeninde tutup yaklaşır ve onu öldürür. Feyd’in son sözü rakibinin iyi dövüştüğünü kabul eder."
     ]
    ],
    [
     "Feyd-Rautha’nın çocuğu var mı? · Spoiler",
     [
      "Evet. Leydi Margot Fenring, Bene Gesserit’in emriyle soyu korumak için ondan bir kız çocuğu taşır. Filmde de bu görev açıkça söylenir. Frank Herbert’ın kendi romanları bu çocuğun hikâyesini sürdürmez."
     ]
    ]
   ]
  },
  en: {
   who: [
    "Who is Feyd-Rautha?",
    "Feyd-Rautha Harkonnen is the younger nephew of Baron Vladimir Harkonnen and his chosen heir. He is about as old as Paul Atreides, a trained fighter, and he knows how to win a crowd. In the story he holds up a mirror to Paul: both are heirs of a great House, raised in very different homes."
   ],
   factsTitle: "At a glance",
   facts: [
    [
     "House",
     "Harkonnen"
    ],
    [
     "Planet",
     "Giedi Prime"
    ],
    [
     "Position",
     "Na-Baron, heir to the barony"
    ],
    [
     "Family",
     "The Baron’s nephew, younger brother of Glossu Rabban"
    ],
    [
     "Age",
     "About sixteen when the novel begins"
    ],
    [
     "Actors",
     "Sting (1984), Matt Keeslar (2000), Austin Butler (2024)"
    ]
   ],
   questions: [
    [
     "Is Feyd-Rautha in the 2021 film?",
     "No. The first film concentrates on the Baron and Rabban. Feyd arrives in Dune: Part Two. In the novel he is already at the Baron’s side when his uncle first explains the plan."
    ],
    [
     "What is the difference between Feyd-Rautha and Rabban?",
     "Rabban, nicknamed the Beast, rules by brute force. Feyd is controlled, showy and calculating. The Baron uses them differently on purpose: he wants Rabban to be hated and Feyd to be loved as a liberator."
    ],
    [
     "Why are the Bene Gesserit interested in Feyd-Rautha?",
     "The Sisterhood has paired bloodlines for generations to produce the person it calls the Kwisatz Haderach. Jessica was supposed to have a daughter who would marry Feyd and unite two enemy Houses. When she gave Leto a son instead, the plan fell apart."
    ],
    [
     "Why is Giedi Prime black and white in Dune: Part Two?",
     "In the film the planet has a black sun that wipes out colour outdoors, and the scenes were shot in infrared. The novel has no such sun; the idea belongs to the film."
    ]
   ],
   spoilers: [
    [
     "Differences between the book and the film · Spoilers",
     [
      "The arena fight in the novel is rigged. On his seventeenth birthday Feyd faces his hundredth gladiator. This time the slave has not been drugged, but Feyd arranged that himself with Thufir Hawat, and he has a hidden advantage. The aim is to impress the crowd and disgrace the slavemaster.",
      "In the film, the undrugged opponent is a surprise from the Baron, and the fighters are captured Atreides soldiers. Feyd sees it as an honest fight and enjoys it. The novel makes him a schemer, while the film shows a dangerous warrior with his own idea of honour.",
      "In the novel Feyd tries to have his uncle killed and is found out. The Baron punishes him, then makes peace by promising to step down in his favour one day. The film leaves the assassination plot out."
     ]
    ],
    [
     "Feyd-Rautha’s duel with Paul · Spoilers",
     [
      "At the end Paul fights Feyd with knives in front of the emperor. In the novel Feyd hides a poisoned needle in his belt. The Bene Gesserit have also implanted a word in him that would paralyse him for a moment. Paul knows the word but does not want to use it, and wins on his own strength.",
      "In Dune: Part Two Feyd wounds Paul twice. Paul keeps the blade in his body, gets close and kills him. With his last words Feyd admits that his opponent fought well."
     ]
    ],
    [
     "Does Feyd-Rautha have a child? · Spoilers",
     [
      "Yes. On the orders of the Bene Gesserit, Lady Margot Fenring conceives a daughter with him to preserve the bloodline. The film states this mission openly too. Frank Herbert’s own novels do not follow the child’s story."
     ]
    ]
   ]
  },
  de: {
   who: [
    "Wer ist Feyd-Rautha?",
    "Feyd-Rautha Harkonnen ist der jüngere Neffe von Baron Wladimir Harkonnen und sein erwählter Erbe. Er ist etwa so alt wie Paul Atreides, ein ausgebildeter Kämpfer und versteht es, eine Menge für sich zu gewinnen. In der Geschichte ist er Pauls Spiegelbild: Beide sind Erben eines großen Hauses, aber in ganz verschiedenen Familien aufgewachsen."
   ],
   factsTitle: "Steckbrief",
   facts: [
    [
     "Haus",
     "Harkonnen"
    ],
    [
     "Planet",
     "Giedi Primus"
    ],
    [
     "Stellung",
     "Na-Baron, also Erbe der Baronie"
    ],
    [
     "Familie",
     "Neffe des Barons, jüngerer Bruder von Glossu Rabban"
    ],
    [
     "Alter",
     "Etwa sechzehn zu Beginn des Romans"
    ],
    [
     "Schauspieler",
     "Sting (1984), Matt Keeslar (2000), Austin Butler (2024)"
    ]
   ],
   questions: [
    [
     "Kommt Feyd-Rautha im Film von 2021 vor?",
     "Nein. Der erste Film konzentriert sich auf den Baron und Rabban. Feyd erscheint in Dune: Part Two. Im Roman steht er schon neben dem Baron, als dieser seinen Plan zum ersten Mal erklärt."
    ],
    [
     "Was unterscheidet Feyd-Rautha von Rabban?",
     "Rabban, genannt die Bestie, herrscht mit roher Gewalt. Feyd ist beherrscht, berechnend und liebt den großen Auftritt. Der Baron setzt beide bewusst verschieden ein: Rabban soll gehasst, Feyd als Befreier geliebt werden."
    ],
    [
     "Warum interessieren sich die Bene Gesserit für Feyd-Rautha?",
     "Die Schwesternschaft verbindet seit Generationen Blutlinien, um den sogenannten Kwisatz Haderach hervorzubringen. Jessica sollte eine Tochter bekommen, die Feyd heiraten und zwei verfeindete Häuser vereinen würde. Als sie Leto stattdessen einen Sohn schenkte, war der Plan hinfällig."
    ],
    [
     "Warum ist Giedi Primus in Dune: Part Two schwarz-weiß?",
     "Im Film hat der Planet eine schwarze Sonne, die im Freien alle Farben auslöscht. Gedreht wurden diese Szenen mit Infrarotaufnahmen. Im Roman gibt es keine solche Sonne, die Idee stammt aus dem Film."
    ]
   ],
   spoilers: [
    [
     "Unterschiede zwischen Buch und Film · Spoiler",
     [
      "Der Arenakampf im Roman ist abgesprochen. An seinem siebzehnten Geburtstag tritt Feyd gegen seinen hundertsten Gladiator an. Diesmal steht der Sklave nicht unter Drogen, doch das hat Feyd selbst mit Thufir Hawat eingefädelt, und er hat einen heimlichen Vorteil. Er will die Menge beeindrucken und den Sklavenmeister in Ungnade bringen.",
      "Im Film ist der Gegner ohne Drogen eine Überraschung des Barons, und es kämpfen gefangene Soldaten der Atreides. Feyd hält das für einen ehrlichen Kampf und genießt ihn. Das Buch zeigt einen Intriganten, der Film einen gefährlichen Krieger mit eigener Vorstellung von Ehre.",
      "Im Roman will Feyd seinen Onkel ermorden lassen und wird ertappt. Der Baron bestraft ihn, einigt sich dann aber mit ihm und verspricht, eines Tages zu seinen Gunsten abzutreten. Der Film erzählt davon nichts."
     ]
    ],
    [
     "Feyd-Rauthas Duell mit Paul · Spoiler",
     [
      "Am Ende kämpft Paul vor dem Imperator mit dem Messer gegen Feyd. Im Roman verbirgt Feyd eine vergiftete Nadel im Gürtel. Die Bene Gesserit haben ihm außerdem ein Wort eingepflanzt, das ihn kurz lähmen würde. Paul kennt es, will es aber nicht benutzen und gewinnt aus eigener Kraft.",
      "In Dune: Part Two verwundet Feyd Paul zweimal. Paul lässt die Klinge im Körper, kommt nah heran und tötet ihn. Mit seinen letzten Worten erkennt Feyd an, dass sein Gegner gut gekämpft hat."
     ]
    ],
    [
     "Hat Feyd-Rautha ein Kind? · Spoiler",
     [
      "Ja. Lady Margot Fenring empfängt im Auftrag der Bene Gesserit eine Tochter von ihm, um die Blutlinie zu erhalten. Auch der Film spricht diesen Auftrag offen aus. Frank Herberts eigene Romane erzählen die Geschichte des Kindes nicht weiter."
     ]
    ]
   ]
  }
 }
};
