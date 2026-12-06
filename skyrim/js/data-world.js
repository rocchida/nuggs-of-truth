/* World data: holds, map locations and quests.
   Map positions are pixel positions on img/skyrim-map.webp (1600 x 1175) and are approximate.
   Solstheim sits in an inset at the top left. Hold polygons are kept only for their names.
   w = UESP page title (namespace:Page). If omitted, "Skyrim:<name>" is used. */
window.SK = window.SK || {};

SK.holds = [
  { id:'haaf',  n:'Haafingar',  cap:'Solitude',   pts:'150,70 330,60 345,150 300,230 200,235 150,180' },
  { id:'hjaal', n:'Hjaalmarch', cap:'Morthal',    pts:'300,230 345,150 420,140 430,260 360,290' },
  { id:'pale',  n:'The Pale',   cap:'Dawnstar',   pts:'420,140 440,70 660,55 650,180 610,300 520,310 430,260' },
  { id:'wint',  n:'Winterhold', cap:'Winterhold', pts:'660,55 870,60 880,180 800,230 650,180' },
  { id:'east',  n:'Eastmarch',  cap:'Windhelm',   pts:'650,180 800,230 880,180 900,420 760,450 650,410 610,300' },
  { id:'reach', n:'The Reach',  cap:'Markarth',   pts:'40,220 150,180 200,235 300,230 360,290 300,420 260,520 60,500' },
  { id:'white', n:'Whiterun Hold', cap:'Whiterun', pts:'360,290 430,260 520,310 610,300 650,410 600,450 420,470 300,420' },
  { id:'falk',  n:'Falkreath Hold', cap:'Falkreath', pts:'260,520 300,420 420,470 600,450 560,650 300,660' },
  { id:'rift',  n:'The Rift',   cap:'Riften',     pts:'600,450 650,410 760,450 900,420 920,640 560,650' },
  { id:'solst', n:'Solstheim',  cap:'Raven Rock', pts:'910,40 975,30 990,120 960,200 915,190 900,110', dlc:'DB' }
];

SK.locTypes = {
  city:'City', town:'Town', dungeon:'Dungeon', ruin:'Nordic ruin', dwemer:'Dwemer ruin', shrine:'Daedric shrine',
  fort:'Fort / stronghold', mine:'Mine', camp:'Camp / landmark', home:'Player home', guild:'Guild hall', offmap:'Other realm'
};

/* [id, name, type, hold, x, y, description, uespOverride?] */
SK.locs = [
  ['solitude','Solitude','city','haaf',578,238,'Capital of Haafingar and seat of the High King. Built on a stone arch over the Karth estuary; home of the Blue Palace, Castle Dour and the Bards College.'],
  ['morthal','Morthal','city','hjaal',680,378,'A small, misty town in the Hjaalmarch marshes, ruled by Jarl Idgrod the Elder, a seer. Haunted by a recent house fire.'],
  ['dawnstar','Dawnstar','city','pale',905,240,'Northern port town in the Pale. Its people suffer shared nightmares; nearby is Nightcaller Temple.'],
  ['winterhold','Winterhold','city','wint',1157,255,'Once a great city, mostly lost to the sea in the Great Collapse. The College of Winterhold stands on a crag above it.'],
  ['windhelm','Windhelm','city','east',1220,455,'Ancient capital of the first Nords and base of Ulfric Stormcloak. Contains the Palace of the Kings and the Grey Quarter.'],
  ['markarth','Markarth','city','reach',228,562,'Stone city built into Dwemer ruins, controlled by the Silver-Blood family. Home of Cidhna Mine and Understone Keep.'],
  ['whiterun','Whiterun','city','white',873,578,'Trade hub in the centre of Skyrim. Dragonsreach, the Companions\' hall Jorrvaskr and the Gildergreen are here.'],
  ['falkreath','Falkreath','city','falk',700,872,'A forest town known for its huge graveyard. The Dark Brotherhood sanctuary hides nearby.'],
  ['riften','Riften','city','rift',1368,892,'Lakeside canal town in autumnal forest. Base of the Thieves Guild (the Ratway) and the Black-Briar family.'],
  ['riverwood','Riverwood','town','falk',835,735,'Small lumber village south of Whiterun; often the first town you reach after Helgen.'],
  ['helgen','Helgen','town','falk',845,850,'Fortified town where the game begins, destroyed by Alduin during your execution.'],
  ['ivarstead','Ivarstead','town','rift',1045,788,'Village at the foot of the Throat of the World and start of the 7,000 Steps.'],
  ['rorikstead','Rorikstead','town','white',520,562,'Farming village on the western plains of Whiterun Hold.'],
  ['dragonbridge','Dragon Bridge','town','haaf',400,312,'Village named after its ancient dragon-carved bridge across the Karth.'],
  ['karthwasten','Karthwasten','town','reach',290,452,'Mining settlement in the Reach, beside Sanuarach Mine.'],
  ['shorstone','Shor\'s Stone','town','rift',1318,782,'Small mining village north of Riften.'],
  ['kynesgrove','Kynesgrove','town','east',1139,507,'Mining village south of Windhelm, beside a dragon burial mound.'],
  ['darkwater','Darkwater Crossing','town','east',1176,626,'Mining hamlet in southern Eastmarch, near Goldenrock Mine.'],
  ['oldhroldan','Old Hroldan','town','reach',412,522,'An inn where Tiber Septim is said to have stayed. Home of the ghost of Hjalti Early-Beard.'],
  ['bleakfalls','Bleak Falls Barrow','ruin','falk',779,707,'Nordic ruin above Riverwood. Holds the Dragonstone and the Golden Claw.'],
  ['westwatch','Western Watchtower','fort','white',809,615,'Watchtower outside Whiterun where you kill your first dragon.'],
  ['throat','Throat of the World','camp','white',965,700,'Tallest mountain in Tamriel. Paarthurnax waits at its summit.'],
  ['highhroth','High Hrothgar','guild','white',992,725,'Monastery of the Greybeards, reached by the 7,000 Steps from Ivarstead.'],
  ['ustengrav','Ustengrav','ruin','hjaal',669,312,'Marsh ruin holding the tomb of Jurgen Windcaller.'],
  ['thalmor','Thalmor Embassy','fort','haaf',398,339,'Mountain estate of the Aldmeri Dominion\'s envoy, Elenwen.'],
  ['skyhaven','Sky Haven Temple','fort','reach',338,712,'Ancient Blades temple carved into the mountains above Karthspire. Contains Alduin\'s Wall.'],
  ['karthspire','Karthspire','camp','reach',312,690,'Forsworn camp guarding the entrance to Sky Haven Temple.'],
  ['alftand','Alftand','dwemer','wint',1049,390,'Dwarven ruin buried in the glacier; one way down to Blackreach.'],
  ['blackreach','Blackreach','dwemer','pale',947,415,'Vast underground cavern of the Dwemer. Glowing mushrooms, Falmer, and the Tower of Mzark.'],
  ['korvanjund','Korvanjund','ruin','pale',928,508,'Nordic ruin holding the Jagged Crown.'],
  ['dustman','Dustman\'s Cairn','ruin','white',671,501,'Ruin where the Companions recover a fragment of Wuuthrad.'],
  ['ysgramor','Ysgramor\'s Tomb','ruin','wint',1035,212,'Resting place of Ysgramor and the old Harbingers on the northern coast.'],
  ['saarthal','Saarthal','ruin','wint',1144,286,'Ancient Atmoran city near Winterhold where the Eye of Magnus is found.'],
  ['labyrinthian','Labyrinthian','ruin','hjaal',538,478,'Huge ruin of Bromjunaar. Holds the Staff of Magnus and the dragon priest Morokei.'],
  ['mzinchaleft','Mzinchaleft','dwemer','pale',987,336,'Dwarven ruin in the Pale. Grimsever and a College quest target are here.'],
  ['snowveil','Snow Veil Sanctum','ruin','east',1321,443,'Ruin where Mercer Frey hides the Nightingale secrets.'],
  ['irkngthand','Irkngthand','dwemer','east',1072,429,'Dwemer ruin and site of the Thieves Guild\'s pursuit of Mercer Frey.'],
  ['nightingale','Nightingale Hall','guild','rift',1244,932,'Secret refuge of the Nightingales, reached through a cave near Riften.'],
  ['goldenglow','Goldenglow Estate','camp','rift',1318,922,'Island apiary that supplies Black-Briar Meadery.'],
  ['dbsanc','Dark Brotherhood Sanctuary','guild','falk',653,907,'Hidden sanctuary behind the Black Door, northwest of Falkreath.'],
  ['azura','Shrine of Azura','shrine','wint',1107,352,'Towering statue of Azura on a mountain south of Winterhold.'],
  ['bthardamz','Shrine of Peryite','shrine','reach',325,417,'Shrine near Bthardamz where the Afflicted gather.'],
  ['sacellum','Sacellum of Boethiah','shrine','east',1396,636,'Mountain shrine where Boethiah\'s cult gathers.'],
  ['largashbur','Largashbur','fort','rift',1086,954,'Orc stronghold suffering Malacath\'s curse.'],
  ['reachcliff','Reachcliff Cave','dungeon','reach',340,637,'Cave of the Namira cannibal cult.'],
  ['bloatedman','Bloated Man\'s Grotto','dungeon','falk',551,771,'Hunting ground where Hircine\'s white stag is chased.'],
  ['dagonshrine','Shrine of Mehrunes Dagon','shrine','pale',883,347,'Mountain shrine where the Mehrunes\' Razor quest ends.'],
  ['kilkreath','Kilkreath Ruins','ruin','haaf',420,371,'Ruins below the Statue to Meridia on Mount Kilkreath.'],
  ['abhouse','The Abandoned House','dungeon','reach',244,580,'A haunted house in Markarth where Molag Bal makes his demands.'],
  ['twilight','Twilight Sepulcher','ruin','falk',792,957,'Tomb of the Nightingales and temple of Nocturnal.'],
  ['haemar','Haemar\'s Shame','dungeon','falk',844,934,'Vampire-infested cave with a shrine to Clavicus Vile.'],
  ['witchmist','Witchmist Grove','camp','white',998,656,'Hagraven hut near where A Night to Remember ends; Misty Grove lies beyond.'],
  ['nightcaller','Nightcaller Temple','ruin','pale',921,266,'Temple of Vaermina above Dawnstar.'],
  ['septimus','Septimus Signus\'s Outpost','camp','wint',1167,168,'Ice cave on the Sea of Ghosts, home of the scholar Septimus Signus.'],
  ['pelagius','Pelagius Wing','dungeon','haaf',584,223,'Sealed wing of the Blue Palace, gateway to the Mind of Pelagius.'],
  ['fortdawn','Fort Dawnguard','fort','rift',1455,938,'Fortress of the vampire-hunting Dawnguard in the Rift\'s eastern hills.','Dawnguard:Fort Dawnguard'],
  ['volkihar','Castle Volkihar','fort','haaf',240,189,'Island castle of Harkon\'s vampire court, west of Solitude.','Dawnguard:Castle Volkihar'],
  ['dimhollow','Dimhollow Crypt','ruin','pale',818,409,'Crypt where Serana is found sealed in a sarcophagus.','Dawnguard:Dimhollow Crypt'],
  ['forgottenvale','Forgotten Vale','camp','pale',721,257,'Hidden snowbound valley reached through Darkfall Cave. Auriel\'s Bow is here.','Dawnguard:Forgotten Vale'],
  ['ancestorglade','Ancestor Glade','camp','falk',632,845,'Sacred glade of ancestor moths near Falkreath.','Dawnguard:Ancestor Glade'],
  ['ravenrock','Raven Rock','city','solst',141,213,'Dunmer mining colony on Solstheim and the Dragonborn DLC\'s main town.','Dragonborn:Raven Rock'],
  ['skaal','Skaal Village','town','solst',187,76,'Nordic village on Solstheim that follows the All-Maker.','Dragonborn:Skaal Village'],
  ['telmithryn','Tel Mithryn','town','solst',244,129,'Mushroom tower of the Telvanni wizard Neloth.','Dragonborn:Tel Mithryn'],
  ['miraaktemple','Temple of Miraak','ruin','solst',152,150,'Ruin at the centre of Solstheim where the cultists build for Miraak.','Dragonborn:Temple of Miraak'],
  ['bloodskal','Bloodskal Barrow','ruin','solst',118,181,'Nordic barrow outside Raven Rock holding the Bloodskal Blade.','Dragonborn:Bloodskal Barrow'],
  ['forelhost','Forelhost','ruin','rift',1224,824,'Mountain fortress of the dragon priest Rahgot.'],
  ['ragnvald','Ragnvald','ruin','reach',405,443,'Ruin where the dragon priest Otar the Mad is sealed.'],
  ['volskygge','Volskygge','ruin','haaf',341,286,'Ruin of the dragon priest Volsung.'],
  ['highgate','High Gate Ruins','ruin','wint',1085,264,'Ruin of the dragon priest Vokun.'],
  ['valthume','Valthume','ruin','hjaal',721,431,'Ruin of the dragon priest Hevnoraak.'],
  ['shearpoint','Shearpoint','ruin','pale',962,462,'Dragon lair where the dragon priest Krosis guards a word wall.'],
  ['frostmere','Frostmere Crypt','ruin','pale',833,390,'Crypt where the Pale Lady haunts and the Pale Blade lies.'],
  ['rebelscairn','Rebel\'s Cairn','ruin','reach',443,635,'Tomb of the rebel Red Eagle.'],
  ['reachwater','Reachwater Rock','ruin','reach',488,703,'Final resting place of Gauldur, end of Forbidden Legend.'],
  ['folgunthur','Folgunthur','ruin','hjaal',562,319,'Ruin holding one of the Gauldur amulet fragments.'],
  ['arkngthamz','Arkngthamz','dwemer','reach',358,608,'Dwarven ruin holding the Tonal Architecture puzzle and the bow Zephyr.','Dawnguard:Arkngthamz'],
  ['embershard','Embershard Mine','mine','falk',807,785,'Bandit-held iron mine on the road from Helgen to Riverwood.'],
  ['haltedstream','Halted Stream Camp','mine','white',714,501,'Bandit camp in an old iron mine north-west of Whiterun.'],
  ['ironbreaker','Iron-Breaker Mine','mine','pale',887,225,'Iron mine in Dawnstar.'],
  ['quicksilver','Quicksilver Mine','mine','pale',916,226,'Dawnstar\'s quicksilver mine.'],
  ['kolskeggr','Kolskeggr Mine','mine','reach',377,491,'Gold mine overrun by Forsworn; Pavo Attius asks for help.'],
  ['cidhna','Cidhna Mine','mine','reach',212,546,'Silver mine and prison under Markarth.'],
  ['sanuarach','Sanuarach Mine','mine','reach',276,440,'Silver mine at Karthwasten.'],
  ['goldenrock','Goldenrock Mine','mine','east',1191,641,'Corundum mine at Darkwater Crossing.'],
  ['gloombound','Gloombound Mine','mine','east',1286,537,'Ebony mine of the Narzulbur orcs.'],
  ['dushnikh','Dushnikh Mine','mine','reach',377,676,'Orichalcum mine of the Dushnikh Yal orcs.'],
  ['soljund','Soljund\'s Sinkhole','mine','reach',405,662,'Moonstone mine overrun by draugr.'],
  ['ravenmine','Raven Rock Mine','mine','solst',164,223,'Ebony mine below Raven Rock, reopened during Dragonborn.','Dragonborn:Raven Rock Mine'],
  ['lakeview','Lakeview Manor','home','falk',737,803,'Hearthfire build-your-own home on a plot above Lake Ilinalta.','Hearthfire:Lakeview Manor'],
  ['windstad','Windstad Manor','home','hjaal',629,310,'Hearthfire home plot on the Hjaalmarch coast.','Hearthfire:Windstad Manor'],
  ['heljarchen','Heljarchen Hall','home','pale',954,538,'Hearthfire home plot on the tundra of the Pale.','Hearthfire:Heljarchen Hall'],
  ['skuldafn','Skuldafn','offmap','off',0,0,'Temple in the Velothi Mountains reached by dragon; guards the portal to Sovngarde.'],
  ['sovngarde','Sovngarde','offmap','off',0,0,'Nordic afterlife, where you face Alduin with the heroes of old.'],
  ['soulcairn','Soul Cairn','offmap','off',0,0,'Realm of the Ideal Masters, visited during Dawnguard.','Dawnguard:Soul Cairn'],
  ['apocrypha','Apocrypha','offmap','off',0,0,'Hermaeus Mora\'s plane of forbidden knowledge, entered through Black Books.','Dragonborn:Apocrypha'],
  ['mistygrove','Misty Grove','offmap','off',0,0,'Sanguine\'s pocket realm at the end of A Night to Remember.']
].map(a => ({ id:a[0], n:a[1], t:a[2], h:a[3], x:a[4], y:a[5], d:a[6], w:a[7] }));

/* Quests. cat: main | side | misc. g = questline/group. loc = location ids. it = rewards or key items. */
SK.quests = [];
(function(){
  const Q = (cat,g,ns,list) => list.forEach(q => SK.quests.push({
    id:(g+'-'+q[0]).toLowerCase().replace(/[^a-z0-9]+/g,'-'), n:q[0], cat, g, loc:q[1]||[], it:q[2]||[], d:q[3]||'',
    w: q[4] || (ns + ':' + q[0])
  }));

  Q('main','Main Quest','Skyrim',[
    ['Unbound',['helgen'],[],'Escape Helgen as Alduin attacks.'],
    ['Before the Storm',['riverwood','whiterun'],[],'Warn the Jarl of Whiterun about the dragon.'],
    ['Bleak Falls Barrow',['bleakfalls'],['Dragonstone','Golden Claw'],'Recover the Dragonstone for Farengar.','Skyrim:Bleak Falls Barrow (quest)'],
    ['Dragon Rising',['westwatch','whiterun'],['Dragon Soul'],'Kill the dragon at the Western Watchtower and learn you are Dragonborn.'],
    ['The Way of the Voice',['ivarstead','highhroth'],['Shout: Unrelenting Force'],'Climb the 7,000 Steps to meet the Greybeards.'],
    ['The Horn of Jurgen Windcaller',['ustengrav','riverwood'],['Horn of Jurgen Windcaller'],'Retrieve the horn from Ustengrav and meet Delphine.'],
    ['A Blade in the Dark',['kynesgrove'],[],'Watch a dragon rise from its burial mound with Delphine.'],
    ['Diplomatic Immunity',['thalmor','solitude'],['Thalmor Dossier'],'Infiltrate the Thalmor Embassy party.'],
    ['A Cornered Rat',['riften'],[],'Find Esbern in the Ratway Warrens.'],
    ['Alduin\'s Wall',['karthspire','skyhaven'],['Dragonbane'],'Reopen Sky Haven Temple and read Alduin\'s Wall.'],
    ['The Throat of the World',['highhroth','throat'],['Shout: Clear Skies'],'Meet Paarthurnax at the summit.'],
    ['Elder Knowledge',['alftand','blackreach'],['Elder Scroll (Dragon)'],'Find the Elder Scroll in Blackreach.'],
    ['Alduin\'s Bane',['throat'],['Shout: Dragonrend'],'Read the Elder Scroll at the Time-Wound.'],
    ['The Fallen',['whiterun'],[],'Trap the dragon Odahviing in Dragonsreach.'],
    ['Paarthurnax',['skyhaven','throat'],[],'Optional: the Blades demand Paarthurnax\'s death.','Skyrim:Paarthurnax (quest)'],
    ['Season Unending',['highhroth','whiterun'],[],'Negotiate a truce between the Imperials and Stormcloaks.'],
    ['The World-Eater\'s Eyrie',['skuldafn'],['Nahkriin (mask)'],'Fly to Skuldafn and pass the portal.'],
    ['Sovngarde',['sovngarde'],[],'Find the heroes in the Hall of Valor.','Skyrim:Sovngarde (quest)'],
    ['Dragonslayer',['sovngarde','throat'],[],'Defeat Alduin.']
  ]);
  Q('main','Dawnguard','Dawnguard',[
    ['Dawnguard',['fortdawn'],[],'Join the Dawnguard at Fort Dawnguard.','Dawnguard:Dawnguard (quest)'],
    ['Awakening',['dimhollow'],[],'Investigate Dimhollow Crypt and free Serana.'],
    ['Bloodline',['volkihar'],['Choice: Vampire or Dawnguard'],'Bring Serana home to Castle Volkihar.'],
    ['A New Order',['fortdawn'],[],'Dawnguard path: recruit Sorine and Gunmar.'],
    ['Prophet',['volkihar','dimhollow'],['Elder Scroll (Blood)'],'Find a Moth Priest and read the Elder Scrolls.'],
    ['Chasing Echoes',['volkihar'],[],'Search Castle Volkihar\'s courtyard for Valerica\'s clues.'],
    ['Beyond Death',['soulcairn'],['Elder Scroll'],'Enter the Soul Cairn to find Valerica.'],
    ['Seeking Disclosure',['ancestorglade','fortdawn'],['Drain Vitality'],'Learn the scrolls\' prophecy at Ancestor Glade.'],
    ['Touching the Sky',['forgottenvale'],['Auriel\'s Bow'],'Cross the Forgotten Vale to Auriel\'s Chapel.'],
    ['Kindred Judgment',['volkihar'],[],'Confront Lord Harkon.']
  ]);
  Q('main','Dragonborn','Dragonborn',[
    ['Dragonborn',['ravenrock'],[],'Cultists attack; sail to Solstheim.','Dragonborn:Dragonborn (quest)'],
    ['The Temple of Miraak',['miraaktemple'],[],'Find the source of the cultists.'],
    ['The Path of Knowledge',['telmithryn','apocrypha'],['Shout: Bend Will'],'Read the Black Book Epistolary Acumen.'],
    ['The Fate of the Skaal',['skaal','apocrypha'],[],'Free the Skaal and learn the last word of Bend Will.'],
    ['At the Summit of Apocrypha',['apocrypha'],['Miraak\'s Sword','Miraak\'s Staff'],'Defeat Miraak.']
  ]);

  Q('side','Companions','Skyrim',[
    ['Take Up Arms',['whiterun'],[],'Prove yourself to the Companions in Jorrvaskr.'],
    ['Proving Honor',['dustman'],['Wuuthrad fragment'],'Recover a fragment of Wuuthrad.'],
    ['The Silver Hand',['whiterun'],[],'Strike back at the Silver Hand.'],
    ['Blood\'s Honor',['whiterun'],[],'Hunt Silver Hand fighters with Aela.'],
    ['Purity of Revenge',['whiterun'],[],'Avenge Kodlak.'],
    ['Glory of the Dead',['ysgramor'],['Wuuthrad'],'Cleanse Kodlak\'s spirit at Ysgramor\'s Tomb.']
  ]);
  Q('side','College of Winterhold','Skyrim',[
    ['First Lessons',['winterhold'],[],'Join the College and learn the ropes.'],
    ['Under Saarthal',['saarthal'],['Saarthal Amulet'],'Excavate Saarthal with the apprentices.'],
    ['Hitting the Books',['winterhold'],[],'Find books on the Eye of Magnus.'],
    ['Good Intentions',['septimus'],[],'Visit Septimus Signus.'],
    ['Revealing the Unseen',['mzinchaleft'],['Augur key'],'Retrieve a lexicon from Mzinchaleft.'],
    ['Containment',['winterhold'],[],'Drive back the magic anomalies.'],
    ['The Staff of Magnus',['labyrinthian'],['Staff of Magnus'],'Recover the staff from Morokei.'],
    ['The Eye of Magnus',['winterhold'],['Archmage\'s Robes'],'Stop Ancano and become Arch-Mage.']
  ]);
  Q('side','Thieves Guild','Skyrim',[
    ['A Chance Arrangement',['riften'],[],'Plant a ring on Madesi for Brynjolf.'],
    ['Taking Care of Business',['riften'],[],'Collect debts for the Guild.'],
    ['Loud and Clear',['goldenglow'],[],'Burn the beehives at Goldenglow Estate.'],
    ['Dampened Spirits',['riften'],[],'Sabotage Honningbrew Meadery in Whiterun.'],
    ['Scoundrel\'s Folly',['riften'],[],'Track down Gulum-Ei in Solitude.'],
    ['Speaking With Silence',['snowveil'],[],'Find Karliah and the truth about Gallus.'],
    ['Hard Answers',['winterhold'],[],'Have Enthir translate Gallus\'s journal.'],
    ['Trinity Restored',['nightingale'],['Nightingale Armor'],'Become a Nightingale.'],
    ['Blindsighted',['irkngthand'],['Nightingale Blade'],'Chase Mercer through Irkngthand.'],
    ['Darkness Returns',['twilight'],['Nightingale Bow'],'Return the Skeleton Key to the Twilight Sepulcher.']
  ]);
  Q('side','Dark Brotherhood','Skyrim',[
    ['Innocence Lost',['windhelm'],[],'Answer Aventus Aretino\'s Black Sacrament.'],
    ['With Friends Like These...',['falkreath','dbsanc'],[],'Choose your victim in the shack.'],
    ['Sentenced to Death',['dbsanc'],[],'Begin contracts for Nazir.'],
    ['Whispers in the Dark',['dbsanc'],[],'Meet the Night Mother and Cicero.'],
    ['Bound Until Death',['solitude'],[],'Kill Vittoria Vici at her wedding.'],
    ['Breaching Security',['solitude'],[],'Kill Gaius Maro.'],
    ['Death Incarnate',['dawnstar'],[],'Escape the burning sanctuary.'],
    ['Hail Sithis!',['solitude'],['Blade of Woe (upgrade)'],'Assassinate the Emperor.']
  ]);
  Q('side','Civil War','Skyrim',[
    ['Joining the Stormcloaks',['windhelm'],[],'Enlist with Ulfric.'],
    ['Joining the Legion',['solitude'],[],'Enlist with General Tullius.'],
    ['The Jagged Crown',['korvanjund'],['Jagged Crown'],'Recover the ancient crown of the Nord kings.'],
    ['Message to Whiterun',['whiterun'],[],'Deliver an ultimatum to Jarl Balgruuf.'],
    ['Battle for Whiterun',['whiterun'],[],'Fight for control of Whiterun.'],
    ['Battle for Solitude',['solitude'],[],'Stormcloak finale.'],
    ['Battle for Windhelm',['windhelm'],[],'Imperial finale.']
  ]);
  Q('side','Daedric','Skyrim',[
    ['The Black Star',['azura','winterhold'],['Azura\'s Star or The Black Star'],'Azura (or Nelacar) and the corrupted star.'],
    ['The Only Cure',['bthardamz'],['Spellbreaker'],'Peryite and the Afflicted.'],
    ['The Whispering Door',['whiterun'],['Ebony Blade'],'Mephala\'s voice behind a door in Dragonsreach.'],
    ['Boethiah\'s Calling',['sacellum'],['Ebony Mail'],'Sacrifice a follower to Boethiah.'],
    ['The Cursed Tribe',['largashbur'],['Volendrung'],'Help Malacath\'s orcs at Largashbur.'],
    ['The Taste of Death',['markarth','reachcliff'],['Ring of Namira'],'Namira\'s cannibal cult.'],
    ['Ill Met by Moonlight',['falkreath','bloatedman'],['Ring of Hircine or Savior\'s Hide'],'Hircine and the werewolf Sinding.'],
    ['Pieces of the Past',['dawnstar','dagonshrine'],['Mehrunes\' Razor'],'Collect the Razor\'s pieces for Silus.'],
    ['The Break of Dawn',['kilkreath'],['Dawnbreaker'],'Cleanse Meridia\'s temple.'],
    ['The House of Horrors',['abhouse'],['Mace of Molag Bal'],'Molag Bal\'s prisoner in Markarth.'],
    ['A Night to Remember',['whiterun','rorikstead','witchmist','mistygrove'],['Sanguine Rose'],'A drinking contest gone wrong.'],
    ['The Mind of Madness',['pelagius'],['Wabbajack'],'Enter Pelagius\'s mind with Sheogorath.'],
    ['Waking Nightmare',['dawnstar','nightcaller'],['Skull of Corruption'],'Vaermina and Dawnstar\'s nightmares.'],
    ['A Daedra\'s Best Friend',['falkreath','haemar'],['Masque of Clavicus Vile'],'Reunite Barbas with Clavicus Vile.'],
    ['Discerning the Transmundane',['septimus','blackreach'],['Oghma Infinium'],'Open the Dwemer lockbox for Hermaeus Mora.']
  ]);
  Q('side','Other side quests','Skyrim',[
    ['The Golden Claw',['riverwood','bleakfalls'],['Golden Claw'],'Return Lucan\'s stolen claw.'],
    ['The Blessings of Nature',['whiterun'],['Nettlebane'],'Restore the Gildergreen.'],
    ['The Book of Love',['riften'],['Amulet of Mara'],'Matchmaking for the Temple of Mara.'],
    ['The Heart of Dibella',['markarth'],['Agent of Dibella'],'Find the new Sybil of Dibella.'],
    ['Forbidden Legend',['folgunthur','reachwater'],['Gauldur Amulet'],'Reunite the Gauldur amulet.'],
    ['The Forsworn Conspiracy',['markarth'],[],'Uncover the Forsworn in Markarth.'],
    ['No One Escapes Cidhna Mine',['cidhna'],[],'Escape with or betray Madanach.'],
    ['Blood on the Ice',['windhelm'],[],'Track the Butcher of Windhelm.'],
    ['Laid to Rest',['morthal'],[],'Solve the burning of Hroggar\'s house.'],
    ['The Wolf Queen Awakened',['solitude'],[],'Stop Potema\'s return.'],
    ['The Pale Lady',['frostmere'],['Pale Blade'],'Destroy the Pale Lady in Frostmere Crypt.'],
    ['The Man Who Cried Wolf',['solitude'],[],'Investigate Wolfskull Cave for Falk.'],
    ['The White Phial',['windhelm'],['The White Phial'],'Find the White Phial for Nurelion.'],
    ['Rise in the East',['solitude'],[],'Clear pirates for the East Empire Company.'],
    ['Promises to Keep',['riften'],[],'Steal the horse Frost for Maven Black-Briar.'],
    ['The Bonds of Matrimony',['riften'],[],'Get married at the Temple of Mara.'],
    ['In My Time of Need',['whiterun'],[],'Saadia and the Alik\'r warriors.'],
    ['Tending the Flames',['solitude'],[],'Revive the Burning of King Olaf festival.'],
    ['Kyne\'s Sacred Trials',['ivarstead'],[],'Hunt the guardian spirits for Froki.'],
    ['No Stone Unturned',['riften'],['Crown of Barenziah'],'Gather the 24 Stones of Barenziah.']
  ]);
  Q('side','Dawnguard side','Dawnguard',[
    ['Lost to the Ages',['arkngthamz','blackreach'],['Aetherial Crown, Shield or Staff','Zephyr'],'Follow Katria\'s ghost through the Dwemer ruins to the Aetherium Forge.'],
    ['Scroll Scholar',['winterhold'],[],'Return the Elder Scrolls to Urag gro-Shub.']
  ]);
  Q('side','Dragonborn side','Dragonborn',[
    ['Deathbrand',['ravenrock'],['Deathbrand armor'],'Find the treasure of the pirate Haknir Death-Brand.'],
    ['The Final Descent',['ravenrock'],[],'Help Ralis Sedarys excavate Kolbjorn Barrow.'],
    ['March of the Dead',['ravenrock'],[],'Help Raven Rock\'s guard against the ash spawn.'],
    ['A New Source of Stalhrim',['skaal'],['Stalhrim'],'Unlock stalhrim smithing.'],
    ['Black Book: Untold Legacy',['apocrypha'],['Black Book perk'],'Hermaeus Mora\'s Black Books.']
  ]);
  /* notable misc objectives and collections */
  Q('misc','Thanehood','Skyrim',[
    ['Thane of Whiterun',['whiterun'],['Housecarl Lydia'],'Help the Jarl and buy Breezehome.','Skyrim:Thane'],
    ['Thane of Solitude',['solitude'],['Housecarl Jordis'],'Help Haafingar and buy Proudspire Manor.','Skyrim:Thane'],
    ['Thane of Markarth',['markarth'],['Housecarl Argis'],'Help the Reach and buy Vlindrel Hall.','Skyrim:Thane'],
    ['Thane of Riften',['riften'],['Housecarl Iona'],'Help the Rift and buy Honeyside.','Skyrim:Thane'],
    ['Thane of Windhelm',['windhelm'],['Housecarl Calder'],'Help Eastmarch and buy Hjerim.','Skyrim:Thane'],
    ['Thane of Falkreath',['falkreath'],['Housecarl Rayya'],'Help Falkreath and buy a Lakeview plot.','Skyrim:Thane'],
    ['Thane of Morthal',['morthal'],['Housecarl Valdimar'],'Help Hjaalmarch and buy a Windstad plot.','Skyrim:Thane'],
    ['Thane of Dawnstar',['dawnstar'],['Housecarl Gregor'],'Help the Pale and buy a Heljarchen plot.','Skyrim:Thane'],
    ['Thane of Winterhold',['winterhold'],[],'Help Winterhold\'s Jarl.','Skyrim:Thane']
  ]);
  Q('misc','Hearthfire','Hearthfire',[
    ['Build Lakeview Manor',['lakeview'],[],'Buy the land from the Jarl of Falkreath and build.','Hearthfire:Lakeview Manor'],
    ['Build Windstad Manor',['windstad'],[],'Buy the land from the Jarl of Morthal and build.','Hearthfire:Windstad Manor'],
    ['Build Heljarchen Hall',['heljarchen'],[],'Buy the land from the Jarl of Dawnstar and build.','Hearthfire:Heljarchen Hall'],
    ['Adopt a child',['riften','windhelm','whiterun'],[],'Adopt from Honorhall Orphanage or a street child.','Hearthfire:Adoption']
  ]);
  Q('misc','Collections','Skyrim',[
    ['Masks of the Dragon Priests',['labyrinthian','forelhost','ragnvald','volskygge','highgate','valthume','shearpoint','skuldafn'],['Konahrik'],'Collect all eight masks, then claim Konahrik at Labyrinthian.','Skyrim:Dragon Priest'],
    ['Bards College instruments',['solitude'],['Finn\'s Lute','Pantea\'s Flute','Rjorn\'s Drum'],'Return the three lost instruments.','Skyrim:Bards College'],
    ['Learn all Shouts',['highhroth'],[],'Find every Word Wall.','Skyrim:Shouts'],
    ['Complete the Standing Stones',[],[],'Visit all 13 Standing Stones.','Skyrim:Standing Stones'],
    ['Unusual Gems',['riften'],['Crown of Barenziah'],'Collect all 24 Stones of Barenziah (see No Stone Unturned).','Skyrim:Unusual Gem'],
    ['Find all Aetherium Shards',['blackreach'],[],'Part of Lost to the Ages.','Dawnguard:Lost to the Ages']
  ]);
  Q('misc','Odd jobs','Skyrim',[
    ['Whiterun misc quests',['whiterun'],[],'Favours and odd jobs for Whiterun\'s residents.','Skyrim:Whiterun Miscellaneous Quests'],
    ['Riverwood misc quests',['riverwood'],[],'Favours and odd jobs for Riverwood\'s residents.','Skyrim:Riverwood Miscellaneous Quests'],
    ['Free Ivarstead\'s ghost',['ivarstead'],[],'Ivarstead misc quests incl. the Shroud Hearth Barrow ghost.','Skyrim:Ivarstead Miscellaneous Quests'],
    ['Riften misc quests',['riften'],[],'Many favours for Riften\'s residents.','Skyrim:Riften Miscellaneous Quests'],
    ['Solitude misc quests',['solitude'],[],'Many favours for Solitude\'s residents.','Skyrim:Solitude Miscellaneous Quests'],
    ['Windhelm misc quests',['windhelm'],[],'Many favours for Windhelm\'s residents.','Skyrim:Windhelm Miscellaneous Quests'],
    ['Markarth misc quests',['markarth'],[],'Many favours for Markarth\'s residents.','Skyrim:Markarth Miscellaneous Quests'],
    ['Raven Rock misc quests',['ravenrock'],[],'Favours for Raven Rock\'s residents.','Dragonborn:Raven Rock']
  ]);
})();

