import type {Locale} from "./i18n";

export type EditorialDates = {publishedAt?: string; updatedAt?: string};
export const reviewSlug = "dune-part-three-first-reviews";
export const reviewDates: Required<Pick<EditorialDates,"publishedAt">> & EditorialDates = {
  publishedAt: "2026-12-21",
};
export const legacyDuneNewsDate = "2026-12-14";
export function editorialUpdate(dates: EditorialDates) {
  return dates.publishedAt && dates.updatedAt && Date.parse(dates.updatedAt) > Date.parse(dates.publishedAt) ? dates.updatedAt : undefined;
}
export function newsDate(dates: EditorialDates) {
  return editorialUpdate(dates) ?? dates.publishedAt ?? "";
}
export function newestEditorialFirst(a: EditorialDates,b: EditorialDates) {
  return newsDate(b).localeCompare(newsDate(a));
}
export function formatEditorialDate(date: string,locale: Locale) {
  return new Date(date).toLocaleDateString(locale,{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"});
}
export const reviewArt = {
  cover: "https://www.dunemovie.com/assets/images/fullbanner.jpg",
  poster: "https://cdn.moviefone.com/admin-uploads/highlights/images/dune-part-three-official-poster_1783537689.webp",
};
export const reviewSources = {
  dune: "https://www.rottentomatoes.com/m/dune_2021",
  partTwo: "https://www.rottentomatoes.com/m/dune_part_two",
  partThree: "https://www.rottentomatoes.com/m/dune_part_three",
  imdb: "https://www.imdb.com/title/tt31378509/",
  metacritic: "https://www.metacritic.com/movie/dune-part-three/",
  cinema: "https://www.slashfilm.com/2351408/dune-part-three-cinemascore-grade/",
  reviewRoundup: "https://www.yahoo.com/entertainment/movies/article/dune-part-three-reviews-robert-pattinson-earns-praise-but-the-darker-finale-is-dividing-critics-080028004.html",
  official: "https://www.dunemovie.com/synopsis/",
  poster: "https://www.moviefone.com/movie/dune-part-three/Pxt18Jw7zmtazBCTzSPmI5/main/",
};
// Keep the launch snapshot. Append a fresh verified snapshot here when updating the article.
export const reviewSnapshots = [
  {asOf:"2026-12-21",critic:77,criticCount:304,audience:90,verifiedAudienceMinimum:1000,imdb:7.9,imdbVotesApprox:61000,metascore:67,cinemaScore:"A−"},
];
export const currentReview = reviewSnapshots[reviewSnapshots.length-1];
export const trilogyRatings = [
  {title:"Dune (2021)",critic:83,audience:90,source:reviewSources.dune},
  {title:"Dune: Part Two (2024)",critic:92,audience:95,source:reviewSources.partTwo},
  {title:"Dune: Part Three (2026)",critic:currentReview.critic,audience:currentReview.audience,source:reviewSources.partThree},
];

export const reviewCopy = {
 tr:{
  title:"Dune: Part Three vizyonda: İlk eleştiriler ve izleyici puanları",
  summary:"Denis Villeneuve’ün üçlemesinin finali eleştirmenlerden daha temkinli, izleyicilerden ise güçlü bir karşılık aldı. İlk hafta sonunun puanları ve üç filmin karşılaştırması.",
  seo:"Dune: Part Three’ün ilk Rotten Tomatoes, IMDb, Metacritic ve CinemaScore sonuçları; Dune üçlemesinin karşılaştırması ve spoilersız eleştiri özeti.",
  intro:"18 Aralık 2026’da Kuzey Amerika’da vizyona giren Dune: Part Three, Denis Villeneuve’ün üçlemesini tamamlıyor. Frank Herbert’in Dune Messiah romanından hareket eden film, kahramanlık anlatısının ardındaki iktidar, inanç ve sorumluluk meselelerine yöneliyor. Bu haber hikâyenin sürprizlerini açıklamadan ilk değerlendirmeleri inceliyor.",
  scores:"İlk üç günün puanları", director:"Yönetmen", release:"Kuzey Amerika vizyonu", runtime:"150 dakika",
  critics:"Eleştirmenler", audience:"Doğrulanmış izleyiciler", reviews:"inceleme", verifiedRatings:"doğrulanmış oy", votes:"oy (yaklaşık)", viaImdb:"IMDb’de listelenen Metascore", openingNight:"Açılış gecesi izleyicileri", snapshot:"Veri tarihi", provisional:"Puanlar değişebilir. Rotten Tomatoes yüzdeleri olumlu değerlendirme oranını gösterir; IMDb kullanıcı ortalaması, Metascore ise eleştirmen değerlendirmelerinden oluşturulan farklı bir ölçüttür.",
  comparison:"Üçlemenin puan karşılaştırması", difference:"21 Aralık tarihli ilk ölçümde üçüncü filmin izleyici ve eleştirmen olumlu değerlendirme oranları arasında 13 yüzde puan fark vardı. Eleştirmen oranı ilk iki filmin altında; izleyici oranı 2021 yapımıyla aynı seviyedeydi. Önceki filmler daha uzun süredir değerlendirme aldığı için bu bir açılış haftası karşılaştırması değil, mevcut puanların karşılaştırmasıdır.",
  reception:"Eleştirmenler ne söylüyor?", receptionText:"İlk eleştirilerde Villeneuve’ün görsel anlatımı, sinematik ölçek, ses dünyası ve oyunculuk öne çıkıyor. Özellikle Robert Pattinson’ın performansı olumlu yorumlar alırken daha ağır ilerleyen politik anlatının ve karakterler arasındaki duygusal bağın etkisi konusunda görüşler ayrılıyor.",
  editorial:"Dungeon Diaries editoryal değerlendirmesi", editorialText:"Üçüncü filmin mesihçilik ve gücün bedeli gibi temalara ağırlık vermesi, önceki filmlerin aksiyon ve yükseliş anlatısından farklı bir deneyim sunuyor. İlk izleyici sonuçları bu yaklaşımın birçok sinemaseverde karşılık bulduğunu gösteriyor; ancak ilk hafta sonuna dayanarak nihai bir yargıya varmak için erken.",
  sources:"Kaynaklar", official:"Resmî film sitesi", roundup:"Yahoo Entertainment · İlk eleştiriler (19 Aralık)", cinemaSource:"/Film · CinemaScore (19 Aralık)", artCredit:"Afiş: Warner Bros. / Legendary, Moviefone üzerinden", coverCredit:"Görsel: resmî film sitesi", more:"Dune haberlerine dön", tags:["Dune","Sinema","Haberler"],
 },
 en:{
  title:"Dune: Part Three opens: First reviews and audience scores",
  summary:"Denis Villeneuve’s trilogy finale has drawn a more measured critical response and strong audience approval. Here are the opening-weekend ratings and the trilogy comparison.",
  seo:"Dune: Part Three’s first Rotten Tomatoes, IMDb, Metacritic and CinemaScore results, a trilogy comparison and a spoiler-free review roundup.",
  intro:"Released across North America on 18 December 2026, Dune: Part Three completes Denis Villeneuve’s trilogy. Drawing on Frank Herbert’s Dune Messiah, the film turns toward questions of power, faith and responsibility behind the heroic narrative. This article examines early reception without revealing story surprises.",
  scores:"Ratings from the first three days", director:"Director", release:"North American release", runtime:"150 minutes",
  critics:"Critics", audience:"Verified audience", reviews:"reviews", verifiedRatings:"verified ratings", votes:"votes (approx.)", viaImdb:"Metascore listed on IMDb", openingNight:"Opening-night audiences", snapshot:"Data as of", provisional:"Scores can change. Rotten Tomatoes reports the share of positive reviews; IMDb is a user rating average, while Metascore is a distinct aggregate of critical reviews.",
  comparison:"How the trilogy compares", difference:"In the 21 December snapshot, the third film’s audience and critics’ approval rates differed by 13 percentage points. Its critical approval was below the first two films, while audience approval matched 2021’s Dune. The earlier films have accumulated reviews over much longer periods, so this compares available scores rather than equivalent opening weekends.",
  reception:"What are critics saying?", receptionText:"Early reviews highlight Villeneuve’s visual storytelling, cinematic scale, sound and performances. Robert Pattinson’s work has received particular praise, while the pace of the political narrative and the emotional connection between characters have divided opinion.",
  editorial:"Dungeon Diaries editorial perspective", editorialText:"By emphasizing messianism and the cost of power, the third film offers a different experience from the rise-to-power narrative and action of its predecessors. Early audience scores suggest the approach has resonated with many moviegoers, but opening-weekend figures are too preliminary for a definitive verdict.",
  sources:"Sources", official:"Official film website", roundup:"Yahoo Entertainment · Review roundup (19 Dec)", cinemaSource:"/Film · CinemaScore (19 Dec)", artCredit:"Poster: Warner Bros. / Legendary, via Moviefone", coverCredit:"Image: official film website", more:"Back to Dune news", tags:["Dune","Film","News"],
 },
 de:{
  title:"Dune: Part Three im Kino: Erste Kritiken und Publikumsscores",
  summary:"Das Finale von Denis Villeneuves Trilogie stößt bei der Fachkritik auf mehr Zurückhaltung und beim Publikum auf große Zustimmung. Die ersten Bewertungen und der Vergleich der drei Filme.",
  seo:"Die ersten Bewertungen zu Dune: Part Three bei Rotten Tomatoes, IMDb, Metacritic und CinemaScore, Trilogievergleich und spoilerfreier Überblick.",
  intro:"Dune: Part Three kam am 18. Dezember 2026 in Nordamerika in die Kinos und schließt Denis Villeneuves Trilogie ab. Auf Grundlage von Frank Herberts Dune Messiah widmet sich der Film Fragen nach Macht, Glauben und Verantwortung hinter der Heldenerzählung. Dieser Beitrag betrachtet die ersten Reaktionen ohne Handlungsspoiler.",
  scores:"Bewertungen der ersten drei Tage", director:"Regie", release:"Kinostart in Nordamerika", runtime:"150 Minuten",
  critics:"Fachkritik", audience:"Verifiziertes Publikum", reviews:"Kritiken", verifiedRatings:"verifizierte Bewertungen", votes:"Stimmen (ca.)", viaImdb:"Bei IMDb angezeigter Metascore", openingNight:"Publikum der Premierenvorstellungen", snapshot:"Datenstand", provisional:"Die Bewertungen können sich ändern. Rotten Tomatoes gibt den Anteil positiver Bewertungen an; IMDb bildet den Durchschnitt der Nutzerstimmen ab, während der Metascore eine eigenständige Zusammenfassung von Kritiken ist.",
  comparison:"Die Trilogie im Vergleich", difference:"Am 21. Dezember lagen die Zustimmungswerte von Publikum und Fachkritik für den dritten Film 13 Prozentpunkte auseinander. Der Kritikerwert lag unter den ersten beiden Filmen, der Publikumswert entsprach dem Film von 2021. Die älteren Filme wurden wesentlich länger bewertet; verglichen werden die verfügbaren Werte, nicht identische Startwochenenden.",
  reception:"Was sagt die Fachkritik?", receptionText:"Erste Rezensionen heben Villeneuves Bildsprache, die filmische Dimension, die Tonwelt und die schauspielerischen Leistungen hervor. Besonders Robert Pattinson erhält Lob; über das Tempo der politischen Handlung und die emotionale Verbindung zwischen den Figuren gehen die Meinungen auseinander.",
  editorial:"Redaktionelle Einordnung von Dungeon Diaries", editorialText:"Mit seinem Fokus auf Messianismus und den Preis der Macht unterscheidet sich der dritte Film von der Aufstiegserzählung und Action der Vorgänger. Die frühen Publikumswerte zeigen, dass dieser Ansatz bei vielen Kinobesuchern ankommt. Für ein endgültiges Urteil ist das erste Wochenende jedoch zu früh.",
  sources:"Quellen", official:"Offizielle Filmwebsite", roundup:"Yahoo Entertainment · Erste Kritiken (19. Dez.)", cinemaSource:"/Film · CinemaScore (19. Dez.)", artCredit:"Plakat: Warner Bros. / Legendary, über Moviefone", coverCredit:"Bild: offizielle Filmwebsite", more:"Zurück zu den Dune-Nachrichten", tags:["Dune","Kino","Nachrichten"],
 },
} satisfies Record<Locale,Record<string,string|string[]>>;
