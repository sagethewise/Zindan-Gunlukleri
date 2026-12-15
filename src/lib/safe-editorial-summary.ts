import type {Locale} from "@/lib/i18n";
type Copy=[string,string,string];
const profiles:Record<string,Copy>={
 "character-yuno":["Hage köyünde büyüyen genç bir büyücü; Asta ile aynı hedefi paylaşır.","A young mage raised in Hage who shares Asta’s ambition.","Ein junger Magier aus Hage, der Astas Ziel teilt."],
 "character-asta":["Büyücü Kral olmayı hedefleyen Hage köyünden genç bir maceracı.","A young adventurer from Hage who dreams of becoming the Wizard King.","Ein junger Abenteurer aus Hage, der König der Magier werden möchte."],
 "character-harry":["Hogwarts’ta büyücülük eğitimi alan genç bir öğrenci.","A young student learning magic at Hogwarts.","Ein junger Schüler, der in Hogwarts Zauberei lernt."],
 "character-frieren":["Uzun ömürlü bir elf büyücü; yolculukları hikâyenin merkezindedir.","A long-lived elven mage whose journeys are central to the story.","Eine langlebige Elfenmagierin, deren Reisen im Mittelpunkt der Geschichte stehen."]
};
export function safeCharacterSummary(slug:string,locale:Locale){
 return profiles[slug]?.[{tr:0,en:1,de:2}[locale]]??({tr:"Karakterin hikâyedeki yeri, geçmişi ve ilişkileri bu profilde ele alınır.",en:"This profile explores the character’s role, background and relationships.",de:"Dieses Profil beleuchtet die Rolle, Vergangenheit und Beziehungen der Figur."}[locale]);
}
export function safeLoreSummary(locale:Locale){
 return {tr:"Bu rehber konunun evrendeki yerini ve hikâyeyle bağlantılarını ele alır.",en:"This guide explores the subject’s place in the universe and its connections to the story.",de:"Dieser Beitrag erläutert die Bedeutung des Themas im Universum und seine Bezüge zur Geschichte."}[locale];
}
