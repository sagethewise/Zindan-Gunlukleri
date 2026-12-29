import {screenPages} from "@/lib/realm-episodes";
import type {Locale} from "@/lib/i18n";
import s from "./DuneDiscover.module.css";
type Production={title:string;id:string;cast:string;voice?:string;ratings?:[number,string,number|null,number|null]};
const productions:Record<string,Production>={
 "tt0120915":{"title":"Star Wars I · The Phantom Menace (1999)","id":"tt0120915","cast":"Liam Neeson|Qui-Gon Jinn;Ewan McGregor|Obi-Wan Kenobi;Natalie Portman|Queen Amidala;Jake Lloyd|Anakin Skywalker;Pernilla August|Shmi Skywalker","ratings":[6.5,"m/star_wars_episode_i_the_phantom_menace",54,59]},
 "tt0121765":{"title":"Star Wars II · Attack of the Clones (2002)","id":"tt0121765","cast":"Ewan McGregor|Obi-Wan Kenobi;Natalie Portman|Padmé Amidala;Hayden Christensen|Anakin Skywalker;Christopher Lee|Count Dooku;Samuel L. Jackson|Mace Windu","ratings":[6.6,"m/star_wars_episode_ii_attack_of_the_clones",62,56]},
 "tt0121766":{"title":"Star Wars III · Revenge of the Sith (2005)","id":"tt0121766","cast":"Ewan McGregor|Obi-Wan Kenobi;Natalie Portman|Senator Amidala;Hayden Christensen|Anakin Skywalker;Ian McDiarmid|Palpatine;Samuel L. Jackson|Mace Windu","ratings":[7.7,"m/star_wars_episode_iii_revenge_of_the_sith",79,66]},
 "tt0076759":{"title":"Star Wars IV · A New Hope (1977)","id":"tt0076759","cast":"Mark Hamill|Luke Skywalker;Harrison Ford|Han Solo;Carrie Fisher|Princess Leia Organa;Alec Guinness|Obi-Wan Kenobi;Peter Cushing|Grand Moff Tarkin","ratings":[8.6,"m/star_wars_episode_iv_a_new_hope",93,96]},
 "tt0080684":{"title":"Star Wars V · The Empire Strikes Back (1980)","id":"tt0080684","cast":"Mark Hamill|Luke Skywalker;Harrison Ford|Han Solo;Carrie Fisher|Princess Leia;Billy Dee Williams|Lando Calrissian;Anthony Daniels|C-3PO","ratings":[8.7,"m/star_wars_episode_v_the_empire_strikes_back",93,97]},
 "tt0086190":{"title":"Star Wars VI · Return of the Jedi (1983)","id":"tt0086190","cast":"Mark Hamill|Luke Skywalker;Harrison Ford|Han Solo;Carrie Fisher|Princess Leia;Billy Dee Williams|Lando Calrissian;Anthony Daniels|C-3PO","ratings":[8.3,"m/star_wars_episode_vi_return_of_the_jedi",83,94]},
 "tt2488496":{"title":"Star Wars VII · The Force Awakens (2015)","id":"tt2488496","cast":"Harrison Ford|Han Solo;Mark Hamill|Luke Skywalker;Carrie Fisher|Leia;Adam Driver|Kylo Ren;Daisy Ridley|Rey","ratings":[7.7,"m/star_wars_episode_vii_the_force_awakens",93,84]},
 "tt2527336":{"title":"Star Wars VIII · The Last Jedi (2017)","id":"tt2527336","cast":"Mark Hamill|Luke Skywalker;Carrie Fisher|Leia;Adam Driver|Kylo Ren;Daisy Ridley|Rey;John Boyega|Finn","ratings":[6.8,"m/star_wars_the_last_jedi",91,41]},
 "tt2527338":{"title":"Star Wars IX · The Rise of Skywalker (2019)","id":"tt2527338","cast":"Carrie Fisher|Leia Organa;Mark Hamill|Luke Skywalker;Adam Driver|Kylo Ren;Daisy Ridley|Rey;John Boyega|Finn","ratings":[6.3,"m/star_wars_the_rise_of_skywalker",51,86]},
 "tt3778644":{"title":"Solo: A Star Wars Story (2018)","id":"tt3778644","cast":"Alden Ehrenreich|Han Solo;Emilia Clarke|Qi'ra;Donald Glover|Lando Calrissian;Woody Harrelson|Beckett;Joonas Suotamo|Chewbacca","ratings":[6.9,"m/solo_a_star_wars_story",69,63]},
 "tt3748528":{"title":"Rogue One: A Star Wars Story (2016)","id":"tt3748528","cast":"Felicity Jones|Jyn Erso;Diego Luna|Cassian Andor;Alan Tudyk|K-2SO;Donnie Yen|Chirrut Îmwe;Wen Jiang|Baze Malbus","ratings":[7.8,"m/rogue_one_a_star_wars_story",84,87]},
 "tt9253284":{"title":"Andor (2022)","id":"tt9253284","cast":"Diego Luna|Cassian Andor;Stellan Skarsgård|Luthen Rael;Genevieve O'Reilly|Mon Mothma;Forest Whitaker|Saw Gerrera;Adria Arjona|Bix Caleen","ratings":[8.6,"tv/andor",96,89]},
 "tt8111088":{"title":"The Mandalorian (2019)","id":"tt8111088","cast":"Pedro Pascal|The Mandalorian;Katee Sackhoff|Bo-Katan Kryze;Carl Weathers|Greef Karga;Giancarlo Esposito|Moff Gideon;Omid Abtahi|Dr. Pershing","ratings":[8.6,"tv/the_mandalorian",90,78]},
 "tt13622776":{"title":"Ahsoka (2023)","id":"tt13622776","cast":"Rosario Dawson|Ahsoka Tano;Natasha Liu Bordizzo|Sabine Wren;Mary Elizabeth Winstead|Hera Syndulla;Ray Stevenson|Baylan Skoll;Ivanna Sakhno|Shin Hati","ratings":[7.4,"tv/star_wars_ahsoka",85,64]},
 "tt0458290":{"title":"Star Wars: The Clone Wars · TV (2008)","id":"tt0458290","cast":"Matt Lanter|Anakin Skywalker;Ashley Eckstein|Ahsoka Tano;James Arnold Taylor|Obi-Wan Kenobi","ratings":[8.5,"tv/star-wars-the-clone-wars",93,91],"voice":"en"},
 "tt12708542":{"title":"Star Wars: The Bad Batch (2021)","id":"tt12708542","cast":"Dee Bradley Baker|Clone Troopers;Ming-Na Wen|Fennec Shand;Stephen Stanton|Grand Moff Tarkin;Andrew Kishino|Saw Gerrera","ratings":[7.8,"tv/star_wars_the_bad_batch",88,84],"voice":"en"},
 "tt2930604":{"title":"Star Wars Rebels (2014)","id":"tt2930604","cast":"David Oyelowo|Agent Kallus;Vanessa Marshall|Hera;Tiya Sircar|Sabine;Taylor Gray|Ezra Bridger","ratings":[8.1,"tv/star_wars_rebels",98,85],"voice":"en"},
 "tt20723374":{"title":"Tales of the Jedi (2022)","id":"tt20723374","cast":"Ashley Eckstein|Ahsoka Tano;Corey Burton|Count Dooku;Liam Neeson|Qui-Gon Jinn;Micheál Neeson|Young Qui-Gon Jinn","ratings":[8.1,"tv/star_wars_tales_of_the_jedi",100,92],"voice":"en"},
 "tt32019314":{"title":"Tales of the Empire (2024)","id":"tt32019314","cast":"Diana Lee Inosanto|Morgan Elsbeth;Meredith Salenger|Barriss Offee;Rya Kihlstedt|Lyn;Lars Mikkelsen|Thrawn;Jason Isaacs|Grand Inquisitor","ratings":[7,"tv/star_wars_tales_of_the_empire",88,48],"voice":"en"},
 "tt36414431":{"title":"Tales of the Underworld (2025)","id":"tt36414431","cast":"Nika Futterman|Asajj Ventress;Corey Burton|Cad Bane","ratings":[7.1,"tv/star_wars_tales_of_the_underworld",100,74],"voice":"en"},
 "tt13622982":{"title":"Star Wars: Visions (2021)","id":"tt13622982","cast":"Brian Tee|Ronin;Neil Patrick Harris|Karre;Alison Brie|Am","ratings":[7,"tv/star_wars_visions",98,60],"voice":"en"},
 "tt8336340":{"title":"Star Wars Resistance (2018)","id":"tt8336340","cast":"Christopher Sean|Kazuda Xiono;Suzie McGrath|Tam Ryvora;Scott Lawrence|Jarek Yeager;Myrna Velasco|Torra Doza;Josh Brener|Neeku Vozo","ratings":[5.3,"tv/star_wars_resistance",93,45],"voice":"en"},
 "tt20674124":{"title":"Young Jedi Adventures (2023)","id":"tt20674124","cast":"Jamaal Avery Jr.|Kai Brightstar;Juliet Donenfeld|Lys Solay;Dee Bradley Baker|Nubs","ratings":[5.5,"tv/star_wars_young_jedi_adventures",null,null],"voice":"en"},
 "tt36594331":{"title":"Maul – Shadow Lord (2026)","id":"tt36594331","cast":"Sam Witwer|Maul;Gideon Adlon|Devon Izara;Wagner Moura|Brander Lawson;Richard Ayoade|Two-Boots;Dennis Haysbert|Master Eeko-Dio Daki","ratings":[8.5,"tv/star_wars_maul_shadow_lord",98,93],"voice":"en"},
 "tt0361243":{"title":"Star Wars: Clone Wars (2003)","id":"tt0361243","cast":"Mat Lucas|Anakin Skywalker;James Arnold Taylor|Obi-Wan Kenobi;Tom Kane|Yoda;Grey DeLisle|Padme Amidala;Anthony Daniels|C-3PO;Corey Burton|Count Dooku","ratings":[7.9,"tv/star_wars_clone_wars",null,89],"voice":"en"},
 "tt0088510":{"title":"Droids (1985)","id":"tt0088510","cast":"Anthony Daniels|C-3PO;Don Francks|Jann Tosh;Winston Rekert|Mungo Baobab;Graeme Campbell|Admiral Screed;Peter MacNeill|Jord Dusat","ratings":[5.8,"tv/star_wars_animated_adventures_droids",null,92],"voice":"en"},
 "tt0088515":{"title":"Ewoks (1985)","id":"tt0088515","cast":"Jim Henshaw|Wicket;Denny Delk|Wicket;Cree Summer|Kneesaa","ratings":[5.9,"tv/star_wars_ewoks",null,22],"voice":"en"},
 "tt0241527":{"title":"Harry Potter and the Philosopher’s Stone (2001)","id":"tt0241527","cast":"Daniel Radcliffe|Harry Potter;Rupert Grint|Ron Weasley;Emma Watson|Hermione Granger;John Cleese|Nearly Headless Nick;Robbie Coltrane|Rubeus Hagrid","ratings":[7.7,"m/harry_potter_and_the_sorcerers_stone",80,82]},
 "tt0295297":{"title":"Harry Potter and the Chamber of Secrets (2002)","id":"tt0295297","cast":"Daniel Radcliffe|Harry Potter;Rupert Grint|Ron Weasley;Emma Watson|Hermione Granger;Kenneth Branagh|Gilderoy Lockhart;John Cleese|Nearly Headless Nick","ratings":[7.5,"m/harry_potter_and_the_chamber_of_secrets",82,80]},
 "tt0304141":{"title":"Harry Potter and the Prisoner of Azkaban (2004)","id":"tt0304141","cast":"Daniel Radcliffe|Harry Potter;Rupert Grint|Ron Weasley;Emma Watson|Hermione Granger;Gary Oldman|Sirius Black;David Thewlis|Professor Lupin","ratings":[8,"m/harry_potter_and_the_prisoner_of_azkaban",91,86]},
 "tt0330373":{"title":"Harry Potter and the Goblet of Fire (2005)","id":"tt0330373","cast":"Daniel Radcliffe|Harry Potter;Rupert Grint|Ron Weasley;Emma Watson|Hermione Granger;Robbie Coltrane|Rubeus Hagrid;Ralph Fiennes|Lord Voldemort","ratings":[7.7,"m/harry_potter_and_the_goblet_of_fire",88,74]},
 "tt0373889":{"title":"Harry Potter and the Order of the Phoenix (2007)","id":"tt0373889","cast":"Daniel Radcliffe|Harry Potter;Rupert Grint|Ron Weasley;Emma Watson|Hermione Granger;Helena Bonham Carter|Bellatrix Lestrange;Robbie Coltrane|Hagrid","ratings":[7.5,"m/harry_potter_and_the_order_of_the_phoenix",78,81]},
 "tt0417741":{"title":"Harry Potter and the Half-Blood Prince (2009)","id":"tt0417741","cast":"Daniel Radcliffe|Harry Potter;Rupert Grint|Ron Weasley;Emma Watson|Hermione Granger;Helena Bonham Carter|Bellatrix Lestrange;Jim Broadbent|Horace Slughorn","ratings":[7.6,"m/harry_potter_and_the_half_blood_prince",83,78]},
 "tt0926084":{"title":"Harry Potter and the Deathly Hallows – Part 1 (2010)","id":"tt0926084","cast":"Daniel Radcliffe|Harry Potter;Rupert Grint|Ron Weasley;Emma Watson|Hermione Granger;Ralph Fiennes|Lord Voldemort;Alan Rickman|Prof. Severus Snape","ratings":[7.7,"m/harry_potter_and_the_deathly_hallows_part_1",77,85]},
 "tt1201607":{"title":"Harry Potter and the Deathly Hallows – Part 2 (2011)","id":"tt1201607","cast":"Daniel Radcliffe|Harry Potter;Rupert Grint|Ron Weasley;Emma Watson|Hermione Granger;Ralph Fiennes|Voldemort;Alan Rickman|Severus Snape","ratings":[8.1,"m/harry_potter_and_the_deathly_hallows_part_2",96,89]},
 "tt0120737":{"title":"The Fellowship of the Ring (2001)","id":"tt0120737","cast":"Elijah Wood|Frodo;Ian McKellen|Gandalf;Liv Tyler|Arwen;Viggo Mortensen|Aragorn;Sean Astin|Samwise Gamgee","ratings":[8.9,"m/the_lord_of_the_rings_the_fellowship_of_the_ring",91,95]},
 "tt0167261":{"title":"The Two Towers (2002)","id":"tt0167261","cast":"Elijah Wood|Frodo Baggins;Ian McKellen|Gandalf;Liv Tyler|Arwen;Viggo Mortensen|Aragorn;Sean Astin|Samwise Gamgee","ratings":[8.8,"m/the_lord_of_the_rings_the_two_towers",95,95]},
 "tt0167260":{"title":"The Return of the King (2003)","id":"tt0167260","cast":"Elijah Wood|Frodo Baggins;Ian McKellen|Gandalf;Liv Tyler|Arwen;Viggo Mortensen|Aragorn (Strider);Sean Astin|Samwise 'Sam' Gamgee","ratings":[9,"m/the_lord_of_the_rings_the_return_of_the_king",94,86]},
 "tt0903624":{"title":"The Hobbit: An Unexpected Journey (2012)","id":"tt0903624","cast":"Ian McKellen|Gandalf;Martin Freeman|Bilbo Baggins;Richard Armitage|Thorin Oakenshield;Ken Stott|Balin;Graham McTavish|Dwalin","ratings":[7.8,"m/the_hobbit_an_unexpected_journey",64,83]},
 "tt1170358":{"title":"The Hobbit: The Desolation of Smaug (2013)","id":"tt1170358","cast":"Ian McKellen|Gandalf;Martin Freeman|Bilbo Baggins;Richard Armitage|Thorin Oakenshield;Evangeline Lilly|Tauriel;Lee Pace|Thranduil","ratings":[7.8,"m/the_hobbit_the_desolation_of_smaug",74,85]},
 "tt2310332":{"title":"The Hobbit: The Battle of the Five Armies (2014)","id":"tt2310332","cast":"Ian McKellen|Gandalf;Martin Freeman|Bilbo;Richard Armitage|Thorin Oakenshield;Evangeline Lilly|Tauriel;Lee Pace|Thranduil","ratings":[7.4,"m/the_hobbit_the_battle_of_the_five_armies",59,74]},
 "tt7441658":{"title":"Black Clover (2017)","id":"tt7441658","cast":"Gakuto Kajiwara|Asta;Nobunaga Shimazaki|Yuno;Junichi Suwabe|Yami Sukehiro;Kana Yūki|Noelle Silva","ratings":[8.2,"tv/black_clover",null,89],"voice":"ja"},
 "tt21621494":{"title":"Delicious in Dungeon (2024)","id":"tt21621494","cast":"Kentaro Kumagai|Laios;Sayaka Senbongi|Marcille;Asuna Tomari|Chilchuck;Hiroshi Naka|Senshi;Saori Hayami|Falin","ratings":[8.1,"tv/delicious_in_dungeon",100,94],"voice":"ja"},
 "tt22248376":{"title":"Frieren: Beyond Journey’s End (2023)","id":"tt22248376","cast":"Atsumi Tanezaki|Frieren;Nobuhiko Okamoto|Himmel;Hiroki Touchi|Heiter;Yōji Ueda|Eisen","ratings":[8.9,"tv/frieren_beyond_journeys_end",100,92],"voice":"ja"},
 "tt0803096":{"title":"Warcraft (2016)","id":"tt0803096","cast":"Travis Fimmel|Anduin Lothar;Paula Patton|Garona;Ben Foster|Medivh;Dominic Cooper|Llane Wrynn;Toby Kebbell|Durotan","ratings":[6.7,"m/warcraft",29,76]},
 "tt13668894":{"title":"The Book of Boba Fett (2021)","id":"tt13668894","cast":"Temuera Morrison|Boba Fett;Ming-Na Wen|Fennec Shand","ratings":[7.1,"tv/the_book_of_boba_fett",66,48]},
 "tt30825738":{"title":"The Mandalorian and Grogu (2026)","id":"tt30825738","cast":"Pedro Pascal|The Mandalorian;Sigourney Weaver|Ward;Jeremy Allen White|Rotta the Hutt;Jonathan Coyne|Imperial Warlord","ratings":[6.7,"m/star_wars_the_mandalorian_and_grogu",60,86]},
 "tt13918446":{"title":"Harry Potter · HBO (2026)","id":"tt13918446","cast":"Dominic McLaughlin|Harry Potter;Arabella Stanton|Hermione Granger;Alastair Stout|Ron Weasley;John Lithgow|Albus Dumbledore;Janet McTeer|Minerva McGonagall;Paapa Essiedu|Severus Snape;Nick Frost|Rubeus Hagrid"},
 "tt22868844":{"title":"Black Clover: Sword of the Wizard King (2023)","id":"tt22868844","cast":"Gakuto Kajiwara|Asta;Nobunaga Shimazaki|Yuno;Junichi Suwabe|Yami Sukehiro;Kana Yūki|Noelle Silva;Toshiyuki Morikawa|Julius Novachrono","ratings":[7.4,"m/black_clover_sword_of_the_wizard_king",100,96],"voice":"ja"},
 "tt3183660":{"title":"Fantastic Beasts and Where to Find Them (2016)","id":"tt3183660","cast":"Eddie Redmayne|Newt;Katherine Waterston|Tina;Dan Fogler|Jacob Kowalski;Alison Sudol|Queenie;Ezra Miller|Credence Barebone","ratings":[7.2,"m/fantastic_beasts_and_where_to_find_them",74,79]},
 "tt4123430":{"title":"Fantastic Beasts: The Crimes of Grindelwald (2018)","id":"tt4123430","cast":"Eddie Redmayne|Newt Scamander;Katherine Waterston|Tina Goldstein;Dan Fogler|Jacob Kowalski;Alison Sudol|Queenie Goldstein;Ezra Miller|Credence Barebone","ratings":[6.5,"m/fantastic_beasts_the_crimes_of_grindelwald",36,53]},
 "tt4123432":{"title":"Fantastic Beasts: The Secrets of Dumbledore (2022)","id":"tt4123432","cast":"Eddie Redmayne|Newt Scamander;Jude Law|Albus Dumbledore;Mads Mikkelsen|Gellert Grindelwald;Ezra Miller|Credence Barebone;Dan Fogler|Jacob Kowalski","ratings":[6.2,"m/fantastic_beasts_the_secrets_of_dumbledore",46,83]},
 "tt7631058":{"title":"The Rings of Power (2022)","id":"tt7631058","cast":"Morfydd Clark|Galadriel;Robert Aramayo|Elrond;Markella Kavenagh|Nori Brandyfoot;Charlie Vickers|Halbrand","ratings":[6.8,"tv/the_lord_of_the_rings_the_rings_of_power",85,53]},
 "tt1185834":{"title":"Star Wars: The Clone Wars (2008)","id":"tt1185834","cast":"Matt Lanter|Anakin Skywalker;Ashley Eckstein|Ahsoka Tano;James Arnold Taylor|Obi-Wan Kenobi;Dee Bradley Baker|Clone Troopers;Tom Kane|Yoda","ratings":[6,"m/clone_wars",18,41],"voice":"en"},
 "tt43337681":{"title":"Visions Presents: The Ninth Jedi (2026)","id":"tt43337681","cast":"Chinatsu Akasaki|Lah Kara;Tetsuo Kanao|Juro;Hiromu Mineta|Ethan;Nao Ômori|Nawaam;Maaya Sakamoto|Tafflah","ratings":[6.9,"tv/star_wars_visions_presents_the_ninth_jedi",92,75],"voice":"ja"}
};
const films:Record<string,Production[]>={
 "star-wars/saga":[productions.tt0120915,productions.tt0121765,productions.tt0121766,productions.tt0076759,productions.tt0080684,productions.tt0086190,productions.tt2488496,productions.tt2527336,productions.tt2527338],
 "star-wars/spin-offs":[productions.tt3778644,productions.tt3748528],
 "star-wars/andor":[productions.tt9253284],
 "star-wars/mando":[productions.tt8111088,productions.tt13668894,productions.tt30825738],
 "star-wars/ahsoka":[productions.tt13622776],
 "star-wars/ahsoka-2":[productions.tt13622776],
 "star-wars/clone-wars":[productions.tt0458290,productions.tt1185834],
 "star-wars/bad-batch":[productions.tt12708542],
 "star-wars/rebels":[productions.tt2930604],
 "star-wars/tales":[productions.tt20723374,productions.tt32019314,productions.tt36414431],
 "star-wars/visions":[productions.tt13622982],
 "star-wars/resistance":[productions.tt8336340],
 "star-wars/young-jedi":[productions.tt20674124],
 "star-wars/maul":[productions.tt36594331],
 "star-wars/maul-renewal":[productions.tt36594331],
 "star-wars/clone-wars-2003":[productions.tt0361243],
 "star-wars/droids-ewoks":[productions.tt0088510,productions.tt0088515],
 "star-wars/ninth-jedi":[productions.tt43337681,productions.tt13622982],

 "harry-potter/hbo":[productions.tt13918446],

 "black-clover/anime":[productions.tt7441658],
 "delicious-in-dungeon/anime":[productions.tt21621494],
 "frieren/season-two":[productions.tt22248376],
 "warcraft/film":[productions.tt0803096],
 villeneuve:[
 {title:"Dune (2021)",id:"tt1160419",ratings:[8,"m/dune_2021",83,90],cast:"Timothée Chalamet|Paul Atreides;Rebecca Ferguson|Jessica;Oscar Isaac|Leto Atreides;Zendaya|Chani;Jason Momoa|Duncan Idaho;Josh Brolin|Gurney Halleck;Stellan Skarsgård|Vladimir Harkonnen;Javier Bardem|Stilgar;Sharon Duncan-Brewster|Liet-Kynes;Charlotte Rampling|Gaius Helen Mohiam"},
 {title:"Dune: Part Two (2024)",id:"tt15239678",ratings:[8.4,"m/dune_part_two",92,95],cast:"Timothée Chalamet|Paul Atreides;Zendaya|Chani;Rebecca Ferguson|Jessica;Javier Bardem|Stilgar;Austin Butler|Feyd-Rautha;Florence Pugh|Irulan;Christopher Walken|Shaddam IV;Léa Seydoux|Margot Fenring;Josh Brolin|Gurney Halleck;Dave Bautista|Glossu Rabban"}],
 adaptations:[
 {title:"Dune (1984)",id:"tt0087182",ratings:[6.2,"m/dune_1984",36,65],cast:"Kyle MacLachlan|Paul Atreides;Francesca Annis|Jessica;Jürgen Prochnow|Leto Atreides;Sean Young|Chani;Sting|Feyd-Rautha;Virginia Madsen|Irulan;Patrick Stewart|Gurney Halleck;Kenneth McMillan|Vladimir Harkonnen;Everett McGill|Stilgar"},
 {title:"Frank Herbert’s Dune (2000)",id:"tt0142032",ratings:[6.9,"tv/frank_herberts_dune",null,72],cast:"Alec Newman|Paul Atreides;William Hurt|Leto Atreides;Saskia Reeves|Jessica;Barbora Kodetová|Chani;Julie Cox|Irulan;Uwe Ochsenknecht|Stilgar;Ian McNeice|Vladimir Harkonnen;Matt Keeslar|Feyd-Rautha"},
 {title:"Children of Dune (2003)",id:"tt0287839",ratings:[7.2,"tv/children_of_dune",80,71],cast:"James McAvoy|Leto II;Jessica Brooks|Ghanima;Alec Newman|Paul Atreides;Daniela Amavia|Alia Atreides;Julie Cox|Irulan;Susan Sarandon|Wensicia;Edward Atterton|Duncan Idaho;Steven Berkoff|Stilgar"}],
 prophecy:[{title:"Dune: Prophecy (2024)",id:"tt10466872",ratings:[7.3,"tv/dune_prophecy",64,63],cast:"Emily Watson|Valya Harkonnen;Olivia Williams|Tula Harkonnen;Travis Fimmel|Desmond Hart;Jodhi May|Natalya;Mark Strong|Javicco Corrino;Sarah-Sofie Boussnina|Ynez;Chloe Lea|Lila;Josh Heuston|Constantine Corrino"}],
 "part-three":[{title:"Dune: Part Three (2026)",id:"tt31378509",cast:"Timothée Chalamet|Paul Atreides;Zendaya|Chani;Jason Momoa|Hayt;Florence Pugh|Irulan;Rebecca Ferguson|Jessica;Anya Taylor-Joy|Alia Atreides;Robert Pattinson|Scytale;Josh Brolin|Gurney Halleck;Javier Bardem|Stilgar;Charlotte Rampling|Gaius Helen Mohiam"}]
};
const duneRoleNames:Record<string,string>={"paul-atreides":"Paul Atreides",jessica:"Jessica","leto-atreides":"Leto Atreides","duncan-idaho":"Duncan Idaho","gurney-halleck":"Gurney Halleck",chani:"Chani",stilgar:"Stilgar","liet-kynes":"Liet-Kynes","vladimir-harkonnen":"Vladimir Harkonnen","feyd-rautha":"Feyd-Rautha","shaddam-iv":"Shaddam IV",irulan:"Irulan","leto-ii":"Leto II"};
/** Who plays a Dune character, newest production first. */
export function duneScreenRoles(slug:string):{title:string;actor:string}[]{
 const role=duneRoleNames[slug];if(!role)return [];
 return [...films["part-three"],...films.villeneuve.toReversed(),...films.adaptations.toReversed()].flatMap(({title,cast})=>cast.split(";").map(pair=>pair.split("|")).filter(([,name])=>name===role).map(([actor])=>({title,actor})));
}
/* Role names that would give away the story, since the cast is shown outside the spoiler box. */
const spoilerRoles=["Hayt"];
export default function RealmScreen({slug,locale,world}:{slug:string;locale:Locale;world?:string}){
 const page=screenPages.find(p=>p.world===world&&p.slug===slug);
 const records=page?[productions[page.id]]:films[world?world+'/'+slug:slug];if(!records)return null;
 const t=(tr:string,en:string,de:string)=>({tr,en,de})[locale];
 const date=new Intl.DateTimeFormat(locale,{dateStyle:"long",timeZone:"UTC"}).format(new Date("2026-12-14"));
 const percent=(value:number|null)=>value===null?t("Puan yok","Not rated","Keine Wertung"):locale==="tr"?"%"+value:value+"%";
 return <section className={s.screenSheet} aria-label={t("Yapım bilgileri","Production details","Produktionsdetails")}>{records.map(({title,id,cast,voice,ratings:r},i)=>{
 const imdb="https://www.imdb.com/title/"+id+"/";
 const rt="https://www.rottentomatoes.com/"+r?.[1];
 return <details key={id} open={i===0}><summary>{page?page.titles[{tr:0,en:1,de:2}[locale]]:title} · {r?t("Oyuncular ve puanlar","Cast and ratings","Besetzung und Bewertungen"):t("Oyuncu kadrosu","Cast","Besetzung")}</summary>
 <div className={s.screenBody}>
 {r&&<><div className={s.screenScores}>
 <a href={imdb+"ratings/"} target="_blank" rel="noopener noreferrer">IMDb ↗<strong>{r[0].toLocaleString(locale,{minimumFractionDigits:1})}/10</strong></a>
 <a href={rt} target="_blank" rel="noopener noreferrer">Rotten Tomatoes · {t("Eleştirmen","Critics","Kritik")} ↗<strong>{percent(r[2])}</strong></a>
 <a href={rt} target="_blank" rel="noopener noreferrer">Rotten Tomatoes · {t("İzleyici","Audience","Publikum")} ↗<strong>{percent(r[3])}</strong></a>
 </div><small>{t("Puan kontrolü","Ratings checked","Bewertungen geprüft am")} · {date}</small></>}
 <b>{voice==="ja"?t("Japonca seslendirme","Japanese voices","Japanische Stimmen"):voice==="en"?t("İngilizce seslendirme","English voices","Englische Stimmen"):t("Başlıca oyuncular","Principal cast","Hauptbesetzung")}</b>
 <div className={s.screenCast}>{cast.split(";").map(pair=>{const [actor,role]=pair.split("|");return <div key={actor}><b>{actor}</b><span>{spoilerRoles.includes(role)?t("Rolün adı spoiler içerir","Role name is a spoiler","Rollenname ist ein Spoiler"):role}</span></div>})}</div>
 <a href={imdb+"fullcredits/"} target="_blank" rel="noopener noreferrer">{t("IMDb’de tüm kadroyu gör","Full cast on IMDb","Gesamte Besetzung auf IMDb")} ↗</a>
 </div></details>})}</section>
}