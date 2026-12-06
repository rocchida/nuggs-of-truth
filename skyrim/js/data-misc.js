/* Books, unique items, Creation Club content and mod support. */
window.SK = window.SK || {};


/* Unique items: [name, type, where, location ids, description, museum?] */
SK.uniques = [
  ['Chillrend','One-handed sword','Mercer Frey\'s house, Riften (display case)',['riften'],'Glass sword with frost and paralysis.'],
  ['Dawnbreaker','One-handed sword','The Break of Dawn',['kilkreath'],'Meridia\'s sword: fire damage and bursts that destroy undead.'],
  ['Dragonbane','One-handed sword','Sky Haven Temple',['skyhaven'],'Akaviri katana that deals extra damage to dragons.'],
  ['Ebony Blade','Two-handed sword','The Whispering Door',['whiterun'],'Mephala\'s blade; absorbs health and grows by killing friends.'],
  ['Mace of Molag Bal','Mace','The House of Horrors',['abhouse'],'Drains stamina and magicka and soul traps.'],
  ['Mehrunes\' Razor','Dagger','Pieces of the Past',['dagonshrine'],'Chance to instantly kill.'],
  ['Volendrung','Warhammer','The Cursed Tribe',['largashbur'],'Malacath\'s hammer; absorbs stamina.'],
  ['Wabbajack','Staff','The Mind of Madness',['pelagius'],'Random transformations and effects.'],
  ['Skull of Corruption','Staff','Waking Nightmare',['nightcaller'],'Stores dreams to deal heavy damage.'],
  ['Sanguine Rose','Staff','A Night to Remember',['mistygrove'],'Summons a Dremora Lord.'],
  ['Spellbreaker','Shield','The Only Cure',['bthardamz'],'Dwarven shield that wards against spells when blocking.'],
  ['Ebony Mail','Heavy cuirass','Boethiah\'s Calling',['sacellum'],'Poison cloak and muffled movement.'],
  ['Masque of Clavicus Vile','Helmet','A Daedra\'s Best Friend',['haemar'],'Better prices and Speech.'],
  ['Savior\'s Hide','Light cuirass','Ill Met by Moonlight',['bloatedman'],'Magic and poison resistance.'],
  ['Ring of Hircine','Ring','Ill Met by Moonlight',['bloatedman'],'Extra werewolf transformations.'],
  ['Ring of Namira','Ring','The Taste of Death',['reachcliff'],'Stamina boost; feed on corpses.'],
  ['Azura\'s Star','Soul gem','The Black Star',['azura'],'Reusable grand soul gem.'],
  ['The Black Star','Soul gem','The Black Star (Nelacar\'s path)',['winterhold'],'Reusable black soul gem.'],
  ['Oghma Infinium','Book','Discerning the Transmundane',['septimus'],'Read once for +5 in six skills of one path.'],
  ['Gauldur Amulet','Amulet','Forbidden Legend',['reachwater'],'+30 health, magicka and stamina.'],
  ['Nightingale Blade','Sword','Blindsighted',['irkngthand'],'Absorbs health and stamina.'],
  ['Nightingale Bow','Bow','Darkness Returns',['twilight'],'Frost and shock damage.'],
  ['Staff of Magnus','Staff','The Staff of Magnus',['labyrinthian'],'Absorbs magicka, then health.'],
  ['Wuuthrad','Battleaxe','Glory of the Dead',['ysgramor'],'Ysgramor\'s axe; extra damage to elves.'],
  ['Pale Blade','Sword','The Pale Lady',['frostmere'],'Frost damage and fear.'],
  ['Grimsever','Sword','Mzinchaleft (Mjoll\'s quest)',['mzinchaleft'],'Mjoll\'s lost family sword.'],
  ['Jagged Crown','Helmet','The Jagged Crown',['korvanjund'],'Crown of the ancient Nord kings.'],
  ['Konahrik','Dragon Priest mask','Labyrinthian shrine (all 8 masks)',['labyrinthian'],'Chance to heal and summon a dragon priest when low on health.'],
  ['Morokei','Dragon Priest mask','Labyrinthian',['labyrinthian'],'Magicka regenerates 100% faster.'],
  ['Nahkriin','Dragon Priest mask','Skuldafn',['skuldafn'],'+50 magicka, cheaper Destruction and Restoration.'],
  ['Otar','Dragon Priest mask','Ragnvald',['ragnvald'],'+30% resistance to fire, frost and shock.'],
  ['Rahgot','Dragon Priest mask','Forelhost',['forelhost'],'+70 stamina.'],
  ['Volsung','Dragon Priest mask','Volskygge',['volskygge'],'Better prices, carry weight and waterbreathing.'],
  ['Vokun','Dragon Priest mask','High Gate Ruins',['highgate'],'Cheaper Conjuration, Illusion and Alteration.'],
  ['Hevnoraak','Dragon Priest mask','Valthume',['valthume'],'Immune to disease and poison.'],
  ['Krosis','Dragon Priest mask','Shearpoint',['shearpoint'],'Better lockpicking, archery and alchemy.'],
  ['Auriel\'s Bow','Bow','Touching the Sky (Dawnguard)',['forgottenvale'],'Sunlight damage; can blot out the sun.'],
  ['Aetherial Crown','Helmet','Lost to the Ages (Dawnguard)',['arkngthamz'],'Keep two Standing Stone powers.'],
  ['Zephyr','Bow','Arkngthamz (Dawnguard)',['arkngthamz'],'Dwarven bow that fires 30% faster.'],
  ['Bloodskal Blade','Greatsword','Bloodskal Barrow (Dragonborn)',['bloodskal'],'Power attacks release energy blasts.'],
  ['Miraak\'s Sword','Sword','At the Summit of Apocrypha (Dragonborn)',['apocrypha'],'Absorbs stamina.'],
  ['Miraak\'s Staff','Staff','At the Summit of Apocrypha (Dragonborn)',['apocrypha'],'Summons Seekers.']
].map(a=>({ n:a[0], t:a[1], where:a[2], loc:a[3], d:a[4], w:'Skyrim:'+a[0] }));
SK.uniques.forEach(u=>{ if(/Dawnguard/.test(u.where)) u.w='Dawnguard:'+u.n; if(/Dragonborn/.test(u.where)) u.w='Dragonborn:'+u.n; });

/* Player homes, base + DLC + Creation Club */
SK.homes = [
  ['Breezehome','Whiterun','base','5,000 gold from the Jarl after Dragon Rising.','whiterun'],
  ['Honeyside','Riften','base','8,000 gold; requires helping the Jarl of Riften.','riften'],
  ['Proudspire Manor','Solitude','base','25,000 gold after The Man Who Cried Wolf.','solitude'],
  ['Vlindrel Hall','Markarth','base','8,000 gold after helping the Reach.','markarth'],
  ['Hjerim','Windhelm','base','12,000 gold after Blood on the Ice.','windhelm'],
  ['Lakeview Manor','Falkreath Hold','HF','Build it yourself on a plot bought from the Jarl.','lakeview'],
  ['Windstad Manor','Hjaalmarch','HF','Build it yourself on a plot bought from the Jarl.','windstad'],
  ['Heljarchen Hall','The Pale','HF','Build it yourself on a plot bought from the Jarl.','heljarchen'],
  ['Severin Manor','Raven Rock','DB','Reward during the Dragonborn main quest.','ravenrock'],
  ['Tundra Homestead','Whiterun Hold','CC','Creation Club home on the tundra (Anniversary Edition).',''],
  ['Hendraheim','Falkreath Hold','CC','Creation Club Nordic lodge (Anniversary Edition).',''],
  ['Bloodchill Manor','Winterhold','CC','Creation Club mansion in the snow (Anniversary Edition).',''],
  ['Myrwatch','see wiki','CC','Creation Club alchemist\'s tower (Anniversary Edition).',''],
  ['Gallows Hall','see wiki','CC','Creation Club necromancer\'s fortress (Anniversary Edition).',''],
  ['Shadowfoot Sanctum','Riften','CC','Creation Club thief\'s hideout under Riften (Anniversary Edition).','riften'],
  ['Nchuanthumz','see wiki','CC','Creation Club Dwemer home (Anniversary Edition).','']
].map(a=>({ n:a[0], where:a[1], src:a[2], d:a[3], loc:a[4]?[a[4]]:[], w:(a[2]==='HF'?'Hearthfire:':a[2]==='DB'?'Dragonborn:':'Skyrim:')+a[0] }));

SK.fishing = {
  intro:'The Fishing Creation (part of Anniversary Edition) lets you fish in any body of water. Speak to Viriya at the Riften Fishery to get a rod and start fishing quests, including fish bounties and treasure maps.',
  tips:[
    'Equip the fishing rod and activate a fishing spot (ripples on the water) to cast.',
    'Some fish only appear in certain regions, weather or times of day.',
    'Fish can be eaten, used as ingredients, or turned in for bounties.',
    'Fishing maps lead to hidden caches around Skyrim.',
    'Display rare catches in aquariums in supported player homes.'
  ],
  fish:['Abecean Longfin','Arctic Char','Arctic Grayling','Brook Bass','Carp','Catfish','Cyrodilic Spadetail','Direfish','Fallfish','Glass Catfish','Glassfish','Goldfish','Histcarp','Juvenile Mudcrab','Lyretail Anthias','Pearlfish','Pogfish','Pygmy Sunfish','Salmon','Silverside Perch','Spadefish','Tripletail','Vampire Fish']
};

SK.mods = [
  { id:'lotd', n:'Legacy of the Dragonborn', short:'LOTD', url:'https://www.nexusmods.com/skyrimspecialedition/mods/11802',
    d:'Adds the Dragonborn Gallery museum in Solitude, a guild of explorers, new quests and a place to display nearly every unique item in the game.',
    list:['Hall of Heroes','Daedric Gallery','Hall of Secrets','Hall of Oddities','Hall of Lost Empires','Library','Armory','Natural Science','Guildhouse','Safehouse','Hall of Wonders','Dragonborn Hall'],
    listName:'Museum wings' },
  { id:'ia', n:'Immersive Armors', short:'IA', url:'https://www.nexusmods.com/skyrimspecialedition/mods/3479',
    d:'Adds dozens of lore-friendly armour sets, distributed through leveled lists and craftable at forges.',
    list:['Alik\'r Armor','Barbarian Hero','Bosmer Armor','Dragonbone Mail','Dwemer Mail','Ebony Plate','Falmer Hardened','Golden Saint','Hedge Knight','Heavy Leather','Imperial Knight','Nordic Ranger','Orcish Plate','Ranger Armor','Seadog','Shrouded Wanderer','Spellbinder','Stormlord','Telvanni','Thief Armor','Trollbone','Vagabond','Witchplate','Wolf Armor'],
    listName:'Armour sets (selection)' },
  { id:'iw', n:'Immersive Weapons', short:'IW', url:'https://www.nexusmods.com/skyrimspecialedition/mods/3144',
    d:'Adds over 200 new weapons (new types such as katanas, sabres, spears, scimitars and claymores), placed in the world, sold by smiths and craftable.',
    list:['Katanas','Sabres','Scimitars','Spears & pikes','Claymores','Clubs','Hatchets','Crossbows','Unique named weapons'], listName:'Weapon families' },
  { id:'helgen', n:'Helgen Reborn', short:'HR', url:'https://www.nexusmods.com/skyrimspecialedition/mods/5673',
    d:'A quest mod in which you rebuild the ruined town of Helgen, recruit soldiers and residents, and defend it against a new threat.',
    list:['Rebuild Helgen in stages','Recruit guards and residents','New questline and dungeons','Player home in Helgen keep'], listName:'Features' },
  { id:'homes', n:'Player home mods', short:'Homes', url:'https://www.nexusmods.com/skyrimspecialedition/search/?gsearch=player%20home',
    d:'Popular home mods add storage, displays, crafting stations and follower housing. Track the homes you use in your notes.',
    list:['Elysium Estate','Eli\'s Breezehome','(add your own in Notes)'], listName:'Examples' },
  { id:'crf', n:'Cutting Room Floor', short:'CRF', url:'https://www.nexusmods.com/skyrimspecialedition/mods/276',
    d:'Restores content cut from the base game: villages, NPCs, quests, dialogue and items.',
    list:['Settlement: Granite Hill','Settlement: Helarchen Creek','Settlement: Heartwood Mill','Restored NPC dialogue and quests','Restored items and books'], listName:'Restored content' }
];
