import en from "./anime/cast-en.json";
import de from "./anime/cast-de.json";
import {meshiCast} from "./meshiCast";
import {cloverCast} from "./cloverCast";
import {profiles} from "./frieren-cast";
import {books} from "./frieren-tr";
import type {Locale} from "./i18n";
type Person={slug:string;name:string;group:string;links:string[];read:string[];copy:string[]};
const people:Record<string,Person[]>={
 "harry-potter": [
  {
   "slug": "character-harry",
   "name": "Harry Potter",
   "group": "Gryffindor",
   "links": [
    "character-ron",
    "character-hermione",
    "character-draco"
   ],
   "read": [
    "stone",
    "phoenix"
   ],
   "copy": [
    "Harry büyü dünyasına girdiğinde herkes onun geçmişini kendisinden iyi bilir. Seçmen Şapka ile konuşurken hayatında ilk kez kim olmak istediğine dair söz hakkı bulur.",
    "Everyone in the wizarding world seems to know Harry’s past better than he does. In his conversation with the Sorting Hat he finally has a say in who he might become.",
    "In der Zauberwelt kennt jeder Harrys Vergangenheit besser als er selbst. Beim Gespräch mit dem Sprechenden Hut kann er erstmals mitbestimmen, wer er werden möchte."
   ]
  },
  {
   "slug": "character-ron",
   "name": "Ron Weasley",
   "group": "Gryffindor",
   "links": [
    "character-harry",
    "character-hermione",
    "character-ginny"
   ],
   "read": [
    "stone",
    "hallows-1"
   ],
   "copy": [
    "Ron, ağabeylerinin başarılarıyla dolu bir evde kendine yer arar. Dev satranç tahtasında arkadaşlarını doğru karelere yerleştirirken oyunun tamamını görebilen tek kişi odur.",
    "Ron struggles to find his place in a family of accomplished older brothers. On the giant chessboard he alone sees where each friend needs to stand.",
    "Neben seinen erfolgreichen Brüdern sucht Ron seinen Platz. Auf dem riesigen Schachbrett erkennt nur er, wohin seine Freunde ziehen müssen."
   ]
  },
  {
   "slug": "character-hermione",
   "name": "Hermione Granger",
   "group": "Gryffindor",
   "links": [
    "character-ron",
    "character-harry",
    "character-luna"
   ],
   "read": [
    "chamber",
    "azkaban"
   ],
   "copy": [
    "Hermione için kütüphane, büyü dünyasında kendine güvenmeyi öğrendiği ilk yerlerden biridir. Sırlar Odası’nda arkadaşlarına bıraktığı bir kitap sayfası, kimsenin göremediği tehlikeyi anlamalarını sağlar.",
    "The library is one of the first places Hermione feels confident in the magical world. A page she leaves behind helps her friends identify the unseen danger in the Chamber of Secrets.",
    "In der Bibliothek gewinnt Hermine Sicherheit in der Zauberwelt. Eine Buchseite hilft ihren Freunden, die unsichtbare Gefahr aus der Kammer des Schreckens zu erkennen."
   ]
  },
  {
   "slug": "character-draco",
   "name": "Draco Malfoy",
   "group": "Slytherin",
   "links": [
    "character-harry",
    "character-snape",
    "character-dumbledore"
   ],
   "read": [
    "prince",
    "hallows-2"
   ],
   "copy": [
    "Draco okulun ilk gününden itibaren soyadının kapıları açmasını bekler. Altıncı yılında ailesine bağlılığını kanıtlamak için üstlendiği görev, bu ismin bedelini ona gösterir.",
    "Draco expects his surname to open doors from his first day at school. A task he accepts in his sixth year reveals the cost of proving his loyalty to that name.",
    "Draco verlässt sich von Anfang an auf seinen Familiennamen. Im sechsten Schuljahr erfährt er, welchen Preis die Treue zu seiner Familie fordert."
   ]
  },
  {
   "slug": "character-ginny",
   "name": "Ginny Weasley",
   "group": "Gryffindor",
   "links": [
    "character-ron",
    "character-harry",
    "character-luna"
   ],
   "read": [
    "chamber",
    "phoenix"
   ],
   "copy": [
    "Ginny ilk yılında anlatamadığı korkularını bir günlüğe emanet eder. Yıllar sonra Harry zihnine bir başkasının girdiğinden korktuğunda bunu yaşamış biri olarak onunla konuşur.",
    "Ginny entrusts her fears to a diary in her first year. Years later, when Harry fears someone has entered his mind, she can speak from experience.",
    "Ginny vertraut ihre Ängste im ersten Jahr einem Tagebuch an. Als Harry später einen fremden Willen in seinem Kopf fürchtet, spricht sie aus Erfahrung."
   ]
  },
  {
   "slug": "character-luna",
   "name": "Luna Lovegood",
   "group": "Ravenclaw",
   "links": [
    "character-ginny",
    "character-harry",
    "character-neville"
   ],
   "read": [
    "phoenix",
    "hallows-2"
   ],
   "copy": [
    "Luna, Hogwarts’ta başkalarının gülüp geçtiği şeyleri ciddiye alır. Harry okul arabalarını çeken yaratıkları ilk gördüğünde onu en çok rahatlatan şey Luna’nın da onları görebilmesidir.",
    "Luna takes seriously what her classmates laugh off. When Harry first sees the creatures pulling the school carriages, it is a relief to hear that Luna sees them too.",
    "Luna nimmt ernst, worüber andere lachen. Als Harry die Wesen vor den Schulkutschen sieht, tröstet es ihn, dass auch Luna sie erkennen kann."
   ]
  },
  {
   "slug": "character-neville",
   "name": "Neville Longbottom",
   "group": "Gryffindor",
   "links": [
    "character-luna",
    "character-harry",
    "character-hermione"
   ],
   "read": [
    "phoenix",
    "hallows-2"
   ],
   "copy": [
    "Neville’in seralarda gösterdiği sabır dersliklerde pek fark edilmez. Dumbledore’un Ordusu’nda tekrar tekrar deneme fırsatı bulunca arkadaşlarının ona bakışı değişir.",
    "Neville’s patience in the greenhouses often goes unnoticed in class. With room to practice in Dumbledore’s Army, he changes the way his classmates see him.",
    "Nevilles Geduld fällt vor allem im Gewächshaus auf. Als er in Dumbledores Armee in Ruhe üben kann, sehen ihn seine Mitschüler mit anderen Augen."
   ]
  },
  {
   "slug": "character-snape",
   "name": "Severus Snape",
   "group": "Slytherin",
   "links": [
    "character-dumbledore",
    "character-harry",
    "character-draco"
   ],
   "read": [
    "prince",
    "hallows-2"
   ],
   "copy": [
    "Snape’in iksir derslerindeki titizliğinin izleri eski bir ders kitabının kenarlarında saklıdır. Harry, sahibini tanımadığı bu notlara sınıftaki öğretmeninden çok daha kolay güvenir.",
    "An old textbook preserves traces of Snape’s precision in Potions. Harry trusts its anonymous notes far more readily than he trusts the teacher in front of him.",
    "Ein altes Lehrbuch bewahrt Spuren von Snapes Genauigkeit. Harry vertraut den anonymen Notizen leichter als seinem Lehrer."
   ]
  },
  {
   "slug": "character-dumbledore",
   "name": "Albus Dumbledore",
   "group": "Hogwarts",
   "links": [
    "character-snape",
    "character-harry",
    "character-draco"
   ],
   "read": [
    "secrets",
    "prince"
   ],
   "copy": [
    "Dumbledore, Harry’ye Tom Riddle’ın geçmişini başkalarının anıları üzerinden anlatır. Harry kendi ailesinin hikâyesinde olduğu gibi müdürünün geçmişinde de büyük boşluklar olduğunu ancak sonradan anlar.",
    "Dumbledore teaches Harry about Tom Riddle through other people’s memories. Only later does Harry discover how little he knows about the headmaster’s own past.",
    "Dumbledore zeigt Harry Tom Riddles Geschichte durch fremde Erinnerungen. Erst später merkt Harry, wie wenig er über die Vergangenheit des Schulleiters weiß."
   ]
  }
 ],
 "lord-of-the-rings": [
  {
   "slug": "character-frodo",
   "name": "Frodo Baggins",
   "group": "Shire",
   "links": [
    "character-sam",
    "character-bilbo",
    "character-gandalf"
   ],
   "read": [
    "ring",
    "fellowship-film"
   ],
   "copy": [
    "Frodo, Bilbo’dan bir evle birlikte küçük bir yüzük devralır. Ayrıkvadi’de yolu bilmediğini açıkça söyleyerek yükü üstlenmesi yolculuğunun en cesur anlarından biridir.",
    "Frodo inherits a house and a small ring from Bilbo. At Rivendell he accepts the burden while admitting he does not know the way.",
    "Frodo erbt von Bilbo ein Haus und einen kleinen Ring. In Bruchtal übernimmt er die Last, obwohl er den Weg nicht kennt."
   ]
  },
  {
   "slug": "character-sam",
   "name": "Samwise Gamgee",
   "group": "Shire",
   "links": [
    "character-frodo",
    "character-merry",
    "character-pippin"
   ],
   "read": [
    "two-towers",
    "return-king"
   ],
   "copy": [
    "Sam yol boyunca eve döndüğünde ne ekeceğini düşünebilen bir bahçıvandır. Mordor’da yıldızların hâlâ parladığını gördüğünde gölgenin erişemediği şeyleri yeniden hatırlar.",
    "Sam is a gardener who can imagine what he will plant back home. A star above Mordor reminds him that some things remain beyond the Shadow’s reach.",
    "Sam überlegt unterwegs, was er daheim pflanzen wird. Ein Stern über Mordor erinnert ihn daran, dass manches außerhalb der Reichweite des Schattens bleibt."
   ]
  },
  {
   "slug": "character-merry",
   "name": "Meriadoc Brandybuck",
   "group": "Shire",
   "links": [
    "character-pippin",
    "character-sam",
    "character-aragorn"
   ],
   "read": [
    "two-towers",
    "return-king"
   ],
   "copy": [
    "Merry, Frodo’nun ayrılışını önceden sezip dostlarının yolculuğunu örgütler. Rohan’da geride bırakılmak istendiğinde de başkalarının onun yerine karar vermesine razı olmaz.",
    "Merry anticipates Frodo’s departure and helps organize the journey. In Rohan he again refuses to let others decide that he should stay behind.",
    "Merry ahnt Frodos Aufbruch und organisiert die Reise mit. Auch in Rohan will er sich nicht vorschreiben lassen, zurückzubleiben."
   ]
  },
  {
   "slug": "character-pippin",
   "name": "Peregrin Took",
   "group": "Shire",
   "links": [
    "character-merry",
    "character-gandalf",
    "character-boromir"
   ],
   "read": [
    "two-towers",
    "return-king"
   ],
   "copy": [
    "Kardeşliğin en genç üyesi Pippin’in merakı onu sık sık tehlikeye yaklaştırır. Minas Tirith’te Boromir’in babasına hizmet sunması, dostuna duyduğu minneti kendi seçtiği bir göreve dönüştürür.",
    "Pippin’s curiosity often leads the youngest companion into trouble. Offering his service to Boromir’s father in Minas Tirith gives his gratitude a purpose.",
    "Die Neugier des jüngsten Gefährten führt Pippin oft in Gefahr. In Minas Tirith stellt er sich aus Dankbarkeit in den Dienst von Boromirs Vater."
   ]
  },
  {
   "slug": "character-gandalf",
   "name": "Gandalf",
   "group": "Istari",
   "links": [
    "character-bilbo",
    "character-frodo",
    "character-aragorn"
   ],
   "read": [
    "unexpected-journey",
    "fellowship-film"
   ],
   "copy": [
    "Gandalf, Orta Dünya’nın büyük güçleriyle görüşürken Shire’daki dostluklarını da sürdürür. Bilbo’nun Gollum’a gösterdiği merhametin değerini Frodo’ya anlatması iki yolculuk arasındaki bağı kurar.",
    "Gandalf keeps his friendships in the Shire while advising the great powers of Middle-earth. His account of Bilbo’s mercy toward Gollum connects the two journeys for Frodo.",
    "Gandalf pflegt neben seinen großen Aufgaben die Freundschaften im Auenland. Als er Frodo von Bilbos Erbarmen mit Gollum erzählt, verbindet er beide Reisen."
   ]
  },
  {
   "slug": "character-aragorn",
   "name": "Aragorn",
   "group": "Dúnedain",
   "links": [
    "character-boromir",
    "character-legolas",
    "character-gandalf"
   ],
   "read": [
    "beren-luthien",
    "return-king"
   ],
   "copy": [
    "Bree’deki hobbitler Aragorn’u önce kuşkulu bir yabancı olarak tanır. Eski kralların soyundan gelen bu kolcunun şifacılığı, Gondor halkına kimliğini kılıcından daha açık anlatır.",
    "The hobbits meet Aragorn as a suspicious stranger in Bree. In Gondor the ranger’s gift for healing reveals his royal heritage to the people.",
    "In Bree begegnen die Hobbits Aragorn als zwielichtigem Fremden. In Gondor erkennen die Menschen an seiner Heilkunst den Erben der Könige."
   ]
  },
  {
   "slug": "character-legolas",
   "name": "Legolas",
   "group": "Mirkwood",
   "links": [
    "character-gimli",
    "character-aragorn",
    "character-gandalf"
   ],
   "read": [
    "fellowship",
    "two-towers"
   ],
   "copy": [
    "Legolas, babasının ülkesinden Ayrıkvadi’ye haber getiren bir elçidir. Gimli’yle birbirlerinin sevdiği yerleri görmeye söz vermeleri, elflerle cücelerin eski anlaşmazlığına kişisel bir cevap olur.",
    "Legolas comes to Rivendell bearing news from his father’s realm. He and Gimli answer an old feud by promising to visit the places each loves.",
    "Legolas bringt Nachrichten aus dem Reich seines Vaters nach Bruchtal. Er und Gimli begegnen dem alten Streit ihrer Völker mit dem Versprechen, die Lieblingsorte des anderen zu besuchen."
   ]
  },
  {
   "slug": "character-gimli",
   "name": "Gimli",
   "group": "Erebor",
   "links": [
    "character-legolas",
    "character-aragorn",
    "character-bilbo"
   ],
   "read": [
    "fellowship",
    "fellowship-film"
   ],
   "copy": [
    "Gimli, Moria’ya kayıp akrabalarından haber alma umuduyla girer. Lothlórien’de Galadriel’in ona kendi dilinde seslenmesi, yasını paylaşan beklenmedik bir dost bulmasını sağlar.",
    "Gimli enters Moria hoping for news of his kin. In Lothlórien Galadriel speaks the names of his homeland in his own tongue and gives his grief an unexpected witness.",
    "Gimli hofft in Moria auf Nachrichten seiner Verwandten. Als Galadriel die Orte seiner Heimat in seiner Sprache nennt, findet er unerwartetes Verständnis für seine Trauer."
   ]
  },
  {
   "slug": "character-boromir",
   "name": "Boromir",
   "group": "Gondor",
   "links": [
    "character-aragorn",
    "character-frodo",
    "character-pippin"
   ],
   "read": [
    "ring",
    "fellowship-film"
   ],
   "copy": [
    "Boromir için Ayrıkvadi’deki tartışmanın arkasında kuşatma altındaki bir ülkenin korkusu vardır. Yüzük’ü halkını korumak için kullanabileceğine inanması, Frodo’yla yollarını ayırır.",
    "Boromir arrives at the council carrying the fears of a country under siege. His belief that the Ring could protect Gondor drives a wedge between him and Frodo.",
    "Boromir bringt die Sorgen eines bedrängten Landes nach Bruchtal. Der Glaube, Gondor mit dem Ring retten zu können, entzweit ihn mit Frodo."
   ]
  },
  {
   "slug": "character-bilbo",
   "name": "Bilbo Baggins",
   "group": "Shire",
   "links": [
    "character-gandalf",
    "character-frodo",
    "character-gimli"
   ],
   "read": [
    "unexpected-journey",
    "desolation-smaug"
   ],
   "copy": [
    "Bilbo’nun sofrasında başlayan beklenmedik toplantı onu Erebor’a götürür. Gollum’la karanlıkta karşılaştığı anın sonuçları, eve dönüp anılarını yazmaya başladıktan çok sonra bile sürer.",
    "An unexpected gathering at Bilbo’s table takes him to Erebor. His encounter with Gollum has consequences long after he returns home to write his memoirs.",
    "Eine unerwartete Gesellschaft an Bilbos Tisch führt ihn zum Erebor. Seine Begegnung mit Gollum wirkt noch nach, als er längst seine Erinnerungen schreibt."
   ]
  },
  {
   "slug": "character-galadriel",
   "name": "Galadriel",
   "group": "Lothlórien",
   "links": [
    "character-frodo",
    "character-gimli",
    "character-gandalf"
   ],
   "read": [
    "eregion",
    "rings-of-power"
   ],
   "copy": [
    "Galadriel, Lothlórien’de Kardeşliğin her üyesini ayrı bir seçimle yüzleştirir. Frodo’nun ona Yüzük’ü sunmasıyla bu kez kendi ülkesinin geleceği uğruna neyi reddedebileceğini göstermesi gerekir.",
    "In Lothlórien Galadriel confronts each companion with a choice. When Frodo offers her the Ring, she must face a test of her own.",
    "In Lothlórien stellt Galadriel jeden Gefährten vor eine Wahl. Als Frodo ihr den Ring anbietet, muss sie selbst eine Prüfung bestehen."
   ]
  }
 ],
 "frieren": [
  {
   "slug": "character-frieren",
   "name": "Frieren",
   "group": "Aureole",
   "links": [
    "character-fern",
    "character-himmel",
    "character-flamme"
   ],
   "read": [
    "arc-farewell",
    "arc-memoirs"
   ],
   "copy": [
    "Frieren’in gözünde on yıl kısa bir yolculuktur. Himmel’in sevdiği çiçeği bulmak için yıllarını vermesi, birlikte geçirdikleri zamanın anlamını sonradan kavrayışını gösterir.",
    "For Frieren a decade is a short trip. Her long search for Himmel’s favorite flower shows how slowly she comes to understand their time together.",
    "Für Frieren sind zehn Jahre eine kurze Reise. Wie viel ihr die gemeinsame Zeit bedeutet, zeigt ihre lange Suche nach Himmels Lieblingsblume."
   ]
  },
  {
   "slug": "character-fern",
   "name": "Fern",
   "group": "Heiter",
   "links": [
    "character-frieren",
    "character-stark",
    "character-heiter"
   ],
   "read": [
    "fern",
    "arc-mage-exam"
   ],
   "copy": [
    "Fern’in her sabah sürdürdüğü büyü çalışmaları Heiter’e kendi başına yaşayabileceğini gösterme isteğiyle başlar. Frieren’in öğrencisi olduğunda yolculuğun günlük düzenini de üstlenir.",
    "Fern practices magic each morning to show Heiter she can live independently. As Frieren’s apprentice she also takes charge of the daily routine.",
    "Fern übt jeden Morgen, um Heiter ihre Selbstständigkeit zu beweisen. Als Frierens Schülerin organisiert sie auch den Reisealltag."
   ]
  },
  {
   "slug": "character-stark",
   "name": "Stark",
   "group": "Eisen",
   "links": [
    "character-fern",
    "character-eisen",
    "character-frieren"
   ],
   "read": [
    "arc-stark",
    "arc-revolte"
   ],
   "copy": [
    "Bir köy Stark’ı kahraman sayarken o kendisini korkak sanır. Eisen’ın öğrencisi, korkusuna rağmen köyü terk etmemesinin ne anlama geldiğini Fern’le tanışınca fark eder.",
    "A village calls Stark a hero while he considers himself a coward. Meeting Fern helps Eisen’s pupil understand why staying mattered.",
    "Ein Dorf verehrt Stark als Helden, während er sich für feige hält. Erst durch Fern versteht Eisens Schüler, was sein Bleiben bedeutet."
   ]
  },
  {
   "slug": "character-himmel",
   "name": "Himmel",
   "group": "Aureole",
   "links": [
    "character-frieren",
    "character-heiter",
    "character-eisen"
   ],
   "read": [
    "meteor",
    "arc-village"
   ],
   "copy": [
    "Himmel’in yol boyunca heykellerini yaptırma merakı Frieren’e önceleri tuhaf gelir. Yıllar sonra bu heykeller, birlikte yürüdüğü insanların gerçekten yaşadığını ona hatırlatır.",
    "Frieren once found Himmel’s fondness for statues odd. Decades later they remind her that the people she traveled with really lived.",
    "Himmels Vorliebe für Statuen befremdet Frieren zunächst. Jahrzehnte später erinnern sie an die Menschen, mit denen sie einst reiste."
   ]
  },
  {
   "slug": "character-heiter",
   "name": "Heiter",
   "group": "Fern",
   "links": [
    "character-fern",
    "character-himmel",
    "character-frieren"
   ],
   "read": [
    "arc-farewell",
    "meteor"
   ],
   "copy": [
    "Heiter, yetim kalan Fern’i büyüten rahiptir. Frieren’e çözmesi yıllar sürecek bir kitap verdiğinde aslında iki büyücünün birbirine alışması için zaman kazanır.",
    "Heiter raises the orphaned Fern. Giving Frieren a book that will take years to decipher buys the two mages time to grow close.",
    "Heiter zieht die Waise Fern auf. Ein Buch, das Frieren jahrelang beschäftigt, verschafft den beiden Magierinnen Zeit, einander kennenzulernen."
   ]
  },
  {
   "slug": "character-eisen",
   "name": "Eisen",
   "group": "Stark",
   "links": [
    "character-stark",
    "character-frieren",
    "character-himmel"
   ],
   "read": [
    "arc-stark",
    "arc-village"
   ],
   "copy": [
    "Eisen eski yol arkadaşlarına hâlâ yol gösterebilen bir savaşçıdır. Frieren’i öğrencisi Stark’a yönlendirmesi iki kuşağın yollarını buluşturur.",
    "Eisen still guides his former companions. Sending Frieren to his pupil Stark brings two generations together.",
    "Eisen weist seinen alten Gefährten weiter den Weg. Als er Frieren zu seinem Schüler Stark schickt, führt er zwei Generationen zusammen."
   ]
  },
  {
   "slug": "character-flamme",
   "name": "Flamme",
   "group": "Aureole",
   "links": [
    "character-frieren",
    "character-himmel"
   ],
   "read": [
    "arc-aura",
    "arc-mage-exam"
   ],
   "copy": [
    "Flamme, Frieren’e gücünü gizlemeyi ve sabırla beklemeyi öğretir. Bir çiçek tarlası yaratan basit büyüsü, ustasının mirasını Frieren’in en kişisel anılarına taşır.",
    "Flamme teaches Frieren to conceal her power and wait. A simple spell that makes a field of flowers carries her legacy into Frieren’s most personal memories.",
    "Flamme lehrt Frieren Geduld und das Verbergen ihrer Macht. Ein Zauber für eine Blumenwiese verbindet ihr Vermächtnis mit Frierens persönlichsten Erinnerungen."
   ]
  },
  {
   "slug": "character-sein",
   "name": "Sein",
   "group": "Aureole",
   "links": [
    "character-fern",
    "character-stark",
    "character-frieren"
   ],
   "read": [
    "arc-sein",
    "arc-northern-road"
   ],
   "copy": [
    "Sein köyünde başkalarının yaralarını iyileştirirken kendi yolculuğunu erteler. Frieren’in ısrarı ona eski bir dostuna verdiği sözü yeniden düşündürür.",
    "Sein tends the village while putting off his own journey. Frieren’s persistence makes him reconsider an old promise to a friend.",
    "Sein heilt die Menschen im Dorf und schiebt seine Reise auf. Frierens Beharrlichkeit erinnert ihn an ein altes Versprechen."
   ]
  }
 ],
 "black-clover": [
  {
   "slug": "character-asta",
   "name": "Asta",
   "group": "Kara Boğalar/Black Bulls/Schwarzer Stier",
   "links": [
    "character-yuno",
    "character-noelle",
    "character-yami"
   ],
   "read": [
    "rivals",
    "grimoires"
   ],
   "copy": [
    "Asta, büyünün statüyü belirlediği bir krallıkta hiç mana taşımadan büyür. Yuno’yla verdiği söz, başkalarının çoktan kapattığı kapıları zorlamasını sağlar.",
    "Asta grows up without mana in a kingdom where magic decides status. A promise to Yuno keeps him knocking at doors others have closed.",
    "Asta wächst ohne Mana in einem Reich auf, in dem Magie den Rang bestimmt. Ein Versprechen an Yuno lässt ihn immer wieder an verschlossene Türen klopfen."
   ]
  },
  {
   "slug": "character-yuno",
   "name": "Yuno",
   "group": "Altın Şafak/Golden Dawn/Goldene Morgendämmerung",
   "links": [
    "character-asta",
    "character-yami",
    "character-noelle"
   ],
   "read": [
    "rivals",
    "arc-dark-triad"
   ],
   "copy": [
    "Yuno’nun dört yapraklı grimoire’ı onu herkesin gözünde ayrıcalıklı kılar. Çocukluk arkadaşının azmini herkesten iyi bildiği için Asta’yı en ciddi rakibi sayar.",
    "Yuno’s four-leaf grimoire marks him out for greatness. Knowing his childhood friend’s resolve, he considers Asta his strongest rival.",
    "Yunos vierblättriges Grimoire zeichnet ihn aus. Weil er den Ehrgeiz seines Jugendfreundes kennt, nimmt er Asta als Rivalen besonders ernst."
   ]
  },
  {
   "slug": "character-noelle",
   "name": "Noelle Silva",
   "group": "Silva",
   "links": [
    "character-asta",
    "character-vanessa",
    "character-yami"
   ],
   "read": [
    "arc-temple",
    "arc-royal-knights"
   ],
   "copy": [
    "Noelle büyük bir büyü gücüyle doğmasına rağmen onu denetleyemediği için ailesi tarafından küçümsenir. Deniz yolunda arkadaşlarının ona güvenmesi, uzun süre kusur saydığı yeteneğini değiştirmesine yardım eder.",
    "Noelle’s family mocks her struggle to control immense power. Her companions’ trust at sea helps her master the gift she once feared.",
    "Noelles Familie verspottet ihre fehlende Kontrolle über enorme Kräfte. Auf See hilft ihr das Vertrauen der Freunde, diese Gabe zu beherrschen."
   ]
  },
  {
   "slug": "character-yami",
   "name": "Yami Sukehiro",
   "group": "Kara Boğalar/Black Bulls/Schwarzer Stier",
   "links": [
    "character-asta",
    "character-vanessa",
    "character-finral"
   ],
   "read": [
    "arc-entrance",
    "arc-spade"
   ],
   "copy": [
    "Yami’nin topladığı insanlar çoğu zaman diğer birliklerin gözden çıkardığı adaylardır. Asta’yı seçerken sınav puanından önce baskı altında verdiği karara bakar.",
    "Yami recruits people other squads overlook. When choosing Asta he pays attention to how the boy responds under pressure.",
    "Yami nimmt Menschen auf, die andere Orden übersehen. Bei Asta interessiert ihn besonders, wie der Junge unter Druck entscheidet."
   ]
  },
  {
   "slug": "character-vanessa",
   "name": "Vanessa Enoteca",
   "group": "Cadılar Ormanı/Witches’ Forest/Hexenwald",
   "links": [
    "character-yami",
    "character-noelle",
    "character-asta"
   ],
   "read": [
    "arc-witches",
    "arc-temple"
   ],
   "copy": [
    "Vanessa için Kara Boğalar kendi seçtiği ailedir. Asta’ya yardım etmek için ormana geri dönmesi, yıllar önce kazandığı özgürlüğü tehlikeye atar.",
    "The Black Bulls are Vanessa’s chosen family. Returning to the forest to help Asta risks the freedom she won years ago.",
    "Der Schwarze Stier ist Vanessas Wahlfamilie. Für Asta kehrt sie in den Wald zurück und riskiert ihre Freiheit."
   ]
  },
  {
   "slug": "character-finral",
   "name": "Finral Roulacase",
   "group": "Kara Boğalar/Black Bulls/Schwarzer Stier",
   "links": [
    "character-yami",
    "character-asta",
    "character-noelle"
   ],
   "read": [
    "arc-royal-knights",
    "arc-temple"
   ],
   "copy": [
    "Finral, açtığı geçitlerle başkalarının doğru anda doğru yerde olmasını sağlar. Kardeşi Langris’le yüzleşmesi, takım arkadaşlarının ona neden ihtiyaç duyduğunu gösterir.",
    "Finral opens paths that put his teammates where they need to be. Facing his brother Langris reveals how much they depend on him.",
    "Finrals Portale bringen seine Gefährten im richtigen Moment ans Ziel. Im Konflikt mit Langris zeigt sich, wie sehr sie ihn brauchen."
   ]
  }
 ],
 "delicious-in-dungeon": [
  {
   "slug": "character-laios",
   "name": "Laios Touden",
   "group": "Touden",
   "links": [
    "character-falin",
    "character-marcille",
    "character-senshi"
   ],
   "read": [
    "arc-first-meals",
    "ecosystem"
   ],
   "copy": [
    "Laios canavarların ne yediğini ve nasıl yaşadığını merak eder. Falin’i kurtarmak için erzak bulması gerektiğinde yıllarca biriktirdiği tuhaf bilgiler grubun hayatta kalmasını sağlar.",
    "Laios wants to know how monsters live and what they eat. When supplies run out on the search for Falin, years of odd observations keep the party alive.",
    "Laios will wissen, wie Monster leben und was sie fressen. Bei der Suche nach Falin sichern seine seltsamen Beobachtungen das Überleben der Gruppe."
   ]
  },
  {
   "slug": "character-falin",
   "name": "Falin Touden",
   "group": "Touden",
   "links": [
    "character-laios",
    "character-marcille",
    "character-chilchuck"
   ],
   "read": [
    "arc-water",
    "arc-red-dragon"
   ],
   "copy": [
    "Falin ruhlarla iletişim kurarken başkalarının korktuğu varlıklara şefkatle yaklaşır. Marcille’in okul anıları, arkadaşının zindanlara duyduğu merakın ne kadar eski olduğunu gösterir.",
    "Falin treats spirits others fear with compassion. Marcille’s school memories reveal how early her friend became curious about dungeons.",
    "Falin begegnet gefürchteten Geistern mit Mitgefühl. Marcilles Schulerinnerungen zeigen, wie früh ihre Freundin sich für Dungeons begeisterte."
   ]
  },
  {
   "slug": "character-marcille",
   "name": "Marcille Donato",
   "group": "Elf/Elf/Elfe",
   "links": [
    "character-falin",
    "character-laios",
    "character-senshi"
   ],
   "read": [
    "arc-water",
    "arc-red-dragon"
   ],
   "copy": [
    "Marcille’in büyü araştırmalarının merkezinde sevdiklerini kaybetme korkusu vardır. Falin’i bulma arzusu onu okulda öğrendiği sınırları yeniden düşünmeye zorlar.",
    "Fear of losing loved ones drives Marcille’s research. Finding Falin forces her to reconsider the boundaries she learned at school.",
    "Die Angst vor Verlust prägt Marcilles Forschung. Auf der Suche nach Falin hinterfragt sie die Grenzen ihrer Ausbildung."
   ]
  },
  {
   "slug": "character-chilchuck",
   "name": "Chilchuck Tims",
   "group": "Half-foot",
   "links": [
    "character-laios",
    "character-senshi",
    "character-izutsumi"
   ],
   "read": [
    "party",
    "arc-chimera"
   ],
   "copy": [
    "Chilchuck iş arkadaşlarıyla özel hayatı arasına kesin sınırlar çizer. Grubun en tehlikeli anlarında kimin neyi göze alabileceğini sorması bu mesafenin ardındaki sorumluluk duygusunu gösterir.",
    "Chilchuck keeps work and private life separate. In a crisis he asks what everyone can afford to risk, revealing the care behind that distance.",
    "Chilchuck trennt Beruf und Privatleben. In Krisen fragt er, welches Risiko jeder tragen kann, und zeigt damit seine Fürsorge."
   ]
  },
  {
   "slug": "character-senshi",
   "name": "Senshi",
   "group": "Cüce/Dwarf/Zwerg",
   "links": [
    "character-laios",
    "character-marcille",
    "character-chilchuck"
   ],
   "read": [
    "ecosystem",
    "arc-griffin"
   ],
   "copy": [
    "Senshi, zindanın dengesini gözeten bir aşçıdır. Ekip erzak sıkıntısı çekerken bile gelecek hasadı ve başka yolcuların yiyeceğini düşünür.",
    "Senshi cooks with the dungeon’s balance in mind. Even when supplies run low he thinks of the next harvest and the travelers who will need it.",
    "Senshi achtet beim Kochen auf das Gleichgewicht des Dungeons. Selbst bei knappen Vorräten denkt er an die nächste Ernte und andere Reisende."
   ]
  },
  {
   "slug": "character-izutsumi",
   "name": "Izutsumi",
   "group": "Şuro’nun ekibi/Shuro’s party/Shuros Gruppe",
   "links": [
    "character-chilchuck",
    "character-senshi",
    "character-marcille"
   ],
   "read": [
    "arc-golden-country",
    "arc-griffin"
   ],
   "copy": [
    "Izutsumi bedenindeki büyüden kurtulmak için kendi yolunu arar. Senshi’nin sofrasında ne yiyeceğine kendisinin karar vermek istemesi bu bağımsızlığın gündelik yüzüdür.",
    "Izutsumi seeks a way to undo the magic affecting her body. Her insistence on choosing what to eat at Senshi’s table is an everyday expression of that independence.",
    "Izutsumi sucht einen Weg, den Zauber auf ihrem Körper zu lösen. Auch an Senshis Tisch will sie selbst entscheiden, was sie isst."
   ]
  }
 ],
 "star-wars": [
  {
   "slug": "character-luke",
   "name": "Luke Skywalker",
   "group": "Tatooine",
   "links": [
    "character-leia",
    "character-han",
    "character-obi-wan"
   ],
   "read": [
    "saga",
    "force"
   ],
   "copy": [
    "Luke, Tatooine’in ufkunda iki güneş batarken çiftliğin ötesinde bir hayat düşler. Leia’nın kaydı onu babasını tanıyan bir adama götürür.",
    "Luke watches two suns set over Tatooine and imagines a life beyond the farm. Leia’s recording leads him to a man who knew his father.",
    "Unter zwei Sonnen träumt Luke vom Leben jenseits der Farm. Leias Nachricht führt ihn zu einem Mann, der seinen Vater kannte."
   ]
  },
  {
   "slug": "character-leia",
   "name": "Leia Organa",
   "group": "Alderaan",
   "links": [
    "character-luke",
    "character-han",
    "character-padme"
   ],
   "read": [
    "rebellion",
    "saga"
   ],
   "copy": [
    "Leia, Alderaan sarayında öğrendiği diplomasiyi İsyan’ın hizmetine verir. Ölüm Yıldızı planlarını bir droide emanet ederek birbirini hiç tanımayan insanların yollarını birleştirir.",
    "Leia brings the diplomacy she learned on Alderaan to the Rebellion. Entrusting the Death Star plans to a droid brings strangers together across the galaxy.",
    "Leia stellt ihre auf Alderaan erlernte Diplomatie in den Dienst der Rebellion. Mit den Plänen im Speicher eines Droiden verbindet sie fremde Schicksale."
   ]
  },
  {
   "slug": "character-han",
   "name": "Han Solo",
   "group": "Corellia",
   "links": [
    "character-leia",
    "character-luke",
    "character-chewie"
   ],
   "read": [
    "spin-offs",
    "saga"
   ],
   "copy": [
    "Han’ın gözünde Mos Eisley’deki yolcuları başlangıçta borçlarını kapatacak bir iştir. Yavin’de geri dönme kararı, kendi ailesini nerede bulduğunu gösterir.",
    "Han first sees his passengers in Mos Eisley as a way out of debt. His decision to return at Yavin shows where he has found a family.",
    "Han sieht in seinen Passagieren zunächst einen Ausweg aus den Schulden. Seine Rückkehr bei Yavin zeigt, wo er eine Familie gefunden hat."
   ]
  },
  {
   "slug": "character-chewie",
   "name": "Chewbacca",
   "group": "Kashyyyk",
   "links": [
    "character-han",
    "character-leia",
    "character-luke"
   ],
   "read": [
    "spin-offs",
    "saga"
   ],
   "copy": [
    "Millennium Falcon’un yardımcı pilotu Chewbacca, Han’la tanışmadan önce de savaş görmüştür. Kashyyyk’teki geçmişi iki üçleme arasında sessiz bir bağ kurar.",
    "The Falcon’s copilot knows war long before meeting Han. His past on Kashyyyk quietly connects two trilogies.",
    "Chewbacca kennt den Krieg schon vor seiner Begegnung mit Han. Seine Vergangenheit auf Kashyyyk verbindet zwei Trilogien."
   ]
  },
  {
   "slug": "character-anakin",
   "name": "Anakin Skywalker",
   "group": "Tatooine",
   "links": [
    "character-padme",
    "character-obi-wan",
    "character-ahsoka"
   ],
   "read": [
    "clone-wars",
    "saga"
   ],
   "copy": [
    "Anakin’in çocukluğunda özgürlük, annesiyle birlikte Tatooine’den ayrılabilmek demektir. Jedi olduktan sonra sevdiklerini kaybetme korkusu Palpatine’in ona ulaşacağı yolu açar.",
    "To young Anakin freedom means leaving Tatooine with his mother. As a Jedi his fear of losing loved ones gives Palpatine a way into his confidence.",
    "Für Anakin bedeutet Freiheit zunächst, mit seiner Mutter Tatooine zu verlassen. Später nutzt Palpatine seine Verlustangst, um sein Vertrauen zu gewinnen."
   ]
  },
  {
   "slug": "character-padme",
   "name": "Padmé Amidala",
   "group": "Naboo",
   "links": [
    "character-anakin",
    "character-leia",
    "character-palpatine"
   ],
   "read": [
    "republic",
    "saga"
   ],
   "copy": [
    "Padmé çok genç yaşta Naboo adına konuşmak zorunda kalır. Senatör olduğunda Cumhuriyet’in kendisini savunurken neye dönüştüğünü sorgular.",
    "Padmé speaks for Naboo from an early age. As a senator she questions what the Republic is becoming in its own defense.",
    "Padmé spricht schon früh für Naboo. Als Senatorin fragt sie, wie die Verteidigung der Republik diese selbst verändert."
   ]
  },
  {
   "slug": "character-obi-wan",
   "name": "Obi-Wan Kenobi",
   "group": "Jedi",
   "links": [
    "character-anakin",
    "character-luke",
    "character-yoda"
   ],
   "read": [
    "saga",
    "clone-wars"
   ],
   "copy": [
    "Obi-Wan, ustasının son isteğini yerine getirerek Anakin’in eğitimini üstlenir. Yıllar sonra aynı ailenin bir başka üyesini Tatooine’de uzaktan korur.",
    "Obi-Wan honors his master’s last request by training Anakin. Years later he watches over another member of the family on Tatooine.",
    "Obi-Wan erfüllt den letzten Wunsch seines Meisters und bildet Anakin aus. Jahre später wacht er auf Tatooine über ein weiteres Familienmitglied."
   ]
  },
  {
   "slug": "character-ahsoka",
   "name": "Ahsoka Tano",
   "group": "Togruta",
   "links": [
    "character-anakin",
    "character-obi-wan",
    "character-din"
   ],
   "read": [
    "clone-wars",
    "ahsoka"
   ],
   "copy": [
    "Ahsoka, Anakin’in yanında savaşın ortasında yetişir. Jedi Konseyi’nden ayrıldıktan sonra da kime yardım edeceğine kendi vicdanıyla karar verir.",
    "Ahsoka grows up beside Anakin in wartime. After leaving the Order she continues to follow her conscience when choosing whom to help.",
    "Ahsoka wächst an Anakins Seite im Krieg auf. Nach dem Abschied vom Orden folgt sie bei ihren Entscheidungen ihrem Gewissen."
   ]
  },
  {
   "slug": "character-yoda",
   "name": "Yoda",
   "group": "Dagobah",
   "links": [
    "character-luke",
    "character-obi-wan",
    "character-palpatine"
   ],
   "read": [
    "force",
    "saga"
   ],
   "copy": [
    "Yoda, Cumhuriyet’in son yıllarında Jedi Konseyi’nin en deneyimli üyelerindendir. Dagobah’ta Luke’un sabırsızlığına verdiği ilk yanıt bir ders olduğunu bile belli etmez.",
    "Yoda is among the most experienced Jedi on the Council. On Dagobah Luke’s first lesson in patience begins before he recognizes his teacher.",
    "Yoda gehört zu den erfahrensten Mitgliedern des Rates. Auf Dagobah beginnt Lukes erste Geduldsprobe, bevor er seinen Lehrer erkennt."
   ]
  },
  {
   "slug": "character-palpatine",
   "name": "Palpatine",
   "group": "Naboo",
   "links": [
    "character-anakin",
    "character-padme",
    "character-yoda"
   ],
   "read": [
    "republic",
    "saga"
   ],
   "copy": [
    "Naboo senatörü Palpatine kriz anlarında vazgeçilmez görünmeyi başarır. Senato’nun geçici olarak devrettiği yetkiler kalıcı bir iktidarın temeline dönüşür.",
    "The senator from Naboo makes himself indispensable in a crisis. Powers the Senate grants temporarily become the foundation of permanent rule.",
    "Der Senator von Naboo macht sich in Krisen unentbehrlich. Vorübergehende Vollmachten des Senats werden zum Fundament dauerhafter Herrschaft."
   ]
  },
  {
   "slug": "character-din",
   "name": "Din Djarin",
   "group": "Mandalore",
   "links": [
    "character-grogu",
    "character-ahsoka",
    "character-luke"
   ],
   "read": [
    "mando",
    "rebellion"
   ],
   "copy": [
    "Din Djarin geçimini ödül avcılığından sağlar. Bir görevde karşılaştığı çocuğa sahip çıkınca kendisini büyüten topluluğun kurallarını yeniden yorumlaması gerekir.",
    "Din Djarin makes a living collecting bounties. Protecting a child he finds on a job makes him reconsider the rules of the community that raised him.",
    "Din Djarin lebt von Kopfgeldern. Als er ein Kind unter seinen Schutz nimmt, muss er die Regeln seiner Gemeinschaft neu auslegen."
   ]
  },
  {
   "slug": "character-grogu",
   "name": "Grogu",
   "group": "Jedi",
   "links": [
    "character-din",
    "character-luke",
    "character-ahsoka"
   ],
   "read": [
    "mando",
    "force"
   ],
   "copy": [
    "Grogu’nun yolculuğu Din’le karşılaşmasından çok önce Jedi Tapınağı’nda başlar. Eğitimine dönme fırsatı, ona kimin yanında büyümek istediğini sorar.",
    "Grogu’s journey begins in the Jedi Temple long before he meets Din. An opportunity to resume training raises the question of where he belongs.",
    "Grogus Weg beginnt lange vor Din im Jedi-Tempel. Die Rückkehr zur Ausbildung stellt ihn vor die Frage, wo er zu Hause ist."
   ]
  },
  {
   "slug": "character-cassian",
   "name": "Cassian Andor",
   "group": "Kenari",
   "links": [
    "character-leia",
    "character-han",
    "character-palpatine"
   ],
   "read": [
    "andor",
    "spin-offs"
   ],
   "copy": [
    "Cassian’ın kayıp kız kardeşini araması onu İmparatorluk düzeniyle karşı karşıya getirir. Ferrix sokaklarında öğrendiği dayanışma, yıllar sonra Scarif’te alacağı kararı hazırlar.",
    "Cassian’s search for his sister brings him into conflict with imperial authority. The solidarity he learns on Ferrix shapes a decision he will make on Scarif.",
    "Die Suche nach seiner Schwester bringt Cassian mit der imperialen Ordnung in Konflikt. Die Gemeinschaft auf Ferrix prägt seine spätere Entscheidung auf Scarif."
   ]
  },
  {
   "slug": "character-rey",
   "name": "Rey",
   "group": "Jakku",
   "links": [
    "character-luke",
    "character-leia",
    "character-han"
   ],
   "read": [
    "saga",
    "force"
   ],
   "copy": [
    "Rey, Jakku’da eski savaşların enkazından geçimini sağlar. BB-8’i koruması, ailesini beklediği yerden ilk kez kendi isteğiyle uzaklaşmasını sağlar.",
    "Rey makes a living among the wrecks of old wars on Jakku. Protecting BB-8 takes her away from the place where she has waited for her family.",
    "Rey lebt auf Jakku von den Wracks vergangener Kriege. Um BB-8 zu schützen, verlässt sie den Ort, an dem sie auf ihre Familie gewartet hat."
   ]
  }
 ]
};
export function characters(world:string,locale:Locale){
 if(locale==="tr"||!Object.hasOwn(en,world))return baseCharacters(world,locale);
 const source=new Map(baseCharacters(world,"tr").map(p=>[p.slug,p]));
 return {en,de}[locale][world as keyof typeof en].map(p=>{
  const {links,read}=source.get(p.slug)!;
  return {...p,links,read};
 });
}

function baseCharacters(world:string,locale:Locale){
 const lang={tr:0,en:1,de:2}[locale];
 const original=(people[world]??[]).map(p=>{
 const line=p.copy[lang],i=line.indexOf(". ")+1;
 return {slug:p.slug,title:p.name,affiliation:p.group.split("/")[lang]??p.group,links:p.links,read:p.read,body:line.slice(0,i),more:line.slice(i).trim()};
 });
 if(world==="delicious-in-dungeon"&&locale==="tr")return meshiCast.map(p=>{
 const old=original.find(x=>x.slug===p.slug);
 return {...p,affiliation:p.group+" · "+p.role,links:old?.links??meshiCast.filter(x=>x.group===p.group&&x.slug!==p.slug).slice(0,3).map(x=>x.slug),read:[...p.read,...(old?.read??[])]};
 });
 if(world==="black-clover"&&locale==="tr")return cloverCast.map(p=>{
 const old=original.find(x=>x.slug===p.slug);
 const peers=cloverCast.filter(x=>x.group===p.group&&x.slug!==p.slug).map(x=>x.slug);
 return {slug:p.slug,title:p.slug==="character-yuno"?"Yuno":p.title,affiliation:(p.slug==="character-yuno"?p.title+" · ":"")+p.group+" · "+p.role,body:p.body,more:p.more,
 links:[...new Set([...(old?.links??[]),...peers])].slice(0,3),read:[...new Set([...p.read,...(old?.read??[])])]};
 });
 if(world!=="frieren"||locale!=="tr")return original;
 return profiles.map(p=>{
 const old=original.find(x=>x.slug===p.slug);
 return {...p,links:old?.links??[],read:[books[p.index].slug,...(old?.read??[])],more:p.more+(old?" "+old.body+" "+old.more:"")};
 });
}
