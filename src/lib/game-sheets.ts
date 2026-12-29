import type {Locale} from "./i18n";
type L=[string,string,string];
type Sheet={heading:L;facts:[L,L|string][];notes:L[];intro:L[]};
const li={tr:0,en:1,de:2};
/* Introduction and fact sheet for the overview tab of a game hub. Nothing here gives the story away. */
const sheets:Record<string,Sheet>={
 "baldurs-gate-3":{
  heading:["Faerûn’da kendi hikâyen","Your own story in Faerûn","Deine eigene Geschichte in Faerûn"],
  facts:[
   [["Tür","Genre","Genre"],["Hikâye odaklı rol yapma oyunu, sıra tabanlı savaş","Story-driven role-playing game with turn-based combat","Storylastiges Rollenspiel mit rundenbasierten Kämpfen"]],
   [["Geliştirici","Developer","Entwickler"],"Larian Studios"],
   [["Çıkış","Released","Erschienen"],["PC: 3 Ağustos 2023, PS5: 6 Eylül 2023, Xbox Series: 7 Aralık 2023","PC: 3 August 2023, PS5: 6 September 2023, Xbox Series: 7 December 2023","PC: 3. August 2023, PS5: 6. September 2023, Xbox Series: 7. Dezember 2023"]],
   [["Kural sistemi","Rules","Regelwerk"],["Dungeons & Dragons 5. sürüm","Dungeons & Dragons, fifth edition","Dungeons & Dragons, 5. Edition"]],
   [["Oyuncu sayısı","Players","Spielerzahl"],["Tek kişilik ya da 4 kişiye kadar co-op","Single-player or co-op for up to four","Einzelspieler oder Koop für bis zu vier Personen"]],
   [["Sınıflar","Classes","Klassen"],["Barbarian’dan Wizard’a 12 sınıf","12 classes, from Barbarian to Wizard","12 Klassen, vom Barbaren bis zum Magier"]]],
  notes:[
   ["Önceki iki oyunu oynaman gerekmez. Hikâye Baldur’s Gate II’den yüz yıldan fazla sonra geçer.","You do not need the first two games. The story takes place more than a hundred years after Baldur’s Gate II.","Die beiden Vorgänger musst du nicht kennen. Die Geschichte spielt über hundert Jahre nach Baldur’s Gate II."],
   ["Kendi karakterini yaratabilir ya da geçmişi hazır yedi karakterden biriyle başlayabilirsin.","Create your own character or begin as one of seven with a ready-made past.","Erstelle eine eigene Figur oder beginne mit einer von sieben, die ihre Vorgeschichte schon mitbringen."],
   ["Üç perdeden oluşur. Kararların, yol arkadaşlarının kaderini ve sonraki bölümleri etkiler.","The game has three acts. Your decisions shape the fate of your companions and what comes later.","Das Spiel hat drei Akte. Deine Entscheidungen prägen das Schicksal deiner Gefährten und den weiteren Verlauf."],
   ["Son büyük güncelleme olan Patch 8, Nisan 2025’te her sınıfa bir yeni alt sınıf ekledi.","Patch 8, the last major update, added one new subclass for every class in April 2025.","Patch 8, das letzte große Update, brachte im April 2025 für jede Klasse eine neue Unterklasse."]],
  intro:[
   ["Baldur’s Gate 3, bir zihin yiyicinin gemisinde gözünü açmanla başlar. Kafanda bir parazit vardır ve onu taşıyan tek kişi sen değilsindir. Kurtulmanın yolunu ararken birbirine pek güvenmeyen yol arkadaşlarıyla Faerûn’un ormanlarından, yer altından ve Baldur’s Gate şehrinin kapılarından geçersin. Nereye gideceğini oyun söyler, oraya nasıl varacağını ise sen seçersin.","Baldur’s Gate 3 opens as you wake aboard a mind flayer ship. There is a parasite in your head, and you are not the only one carrying one. Looking for a cure, you travel with companions who barely trust one another, through the forests of Faerûn, below the ground and on to the gates of Baldur’s Gate. The game tells you where to go, but how you get there is up to you.","Baldur’s Gate 3 beginnt, als du an Bord eines Schiffs der Gedankenschinder erwachst. In deinem Kopf sitzt ein Parasit, und du bist nicht die einzige Person, der es so geht. Auf der Suche nach Heilung ziehst du mit Gefährten, die einander kaum trauen, durch die Wälder Faerûns, unter die Erde und bis vor die Tore von Baldur’s Gate. Das Spiel gibt dir das Ziel vor, den Weg dorthin bestimmst du."],
   ["Oyunun gücü bu özgürlükten gelir. Bir muhafızı ikna edebilir, arkasından dolaşabilir ya da üzerine bir avize düşürebilirsin. Zar atışı bazen planını bozar, ama başarısızlık çoğu zaman başka bir hikâyenin kapısını açar. Zindan Günlükleri’nin bu köşesinde Baldur’s Gate 3 haberlerini, güncellemeleri ve karakterlerin dünyasını topluyoruz. Hikâyeyi ele veren ayrıntılar spoiler olarak işaretlidir.","That freedom is the game’s strength. You can talk a guard round, sneak past or drop a chandelier on them. A bad roll may ruin your plan, but failure often opens the door to a different story. In this corner of Dungeon Diaries we gather Baldur’s Gate 3 news, updates and the world of its characters. Details that reveal the story are marked as spoilers.","Diese Freiheit ist die Stärke des Spiels. Du kannst eine Wache überreden, dich vorbeischleichen oder einen Kronleuchter auf sie fallen lassen. Ein schlechter Wurf durchkreuzt manchmal deinen Plan, doch ein Fehlschlag öffnet oft die Tür zu einer anderen Geschichte. In diesem Bereich von Dungeon Diaries sammeln wir Neuigkeiten, Updates und die Welt der Figuren von Baldur’s Gate 3. Details, die die Handlung verraten, sind als Spoiler markiert."]]}
};
export function gameSheet(id:string,locale:Locale){
 const sheet=sheets[id],i=li[locale];
 return sheet?{heading:sheet.heading[i],facts:sheet.facts.map(([n,v])=>[n[i],typeof v==="string"?v:v[i]]),notes:sheet.notes.map(n=>n[i]),intro:sheet.intro.map(p=>p[i])}:null;
}
