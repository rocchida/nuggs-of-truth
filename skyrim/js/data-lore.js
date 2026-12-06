/* People and powers: followers, races, Daedric Princes, the Nine Divines. */
window.SK = window.SK || {};

/* [name, race, where (text), location id, how to recruit, dlc?] */
SK.followers = [
  ['Lydia','Nord','Dragonsreach, Whiterun','whiterun','Housecarl after Dragon Rising.'],
  ['Jordis the Sword-Maiden','Nord','Proudspire Manor, Solitude','solitude','Housecarl when made Thane of Haafingar.'],
  ['Argis the Bulwark','Nord','Vlindrel Hall, Markarth','markarth','Housecarl when made Thane of the Reach.'],
  ['Iona','Nord','Honeyside, Riften','riften','Housecarl when made Thane of the Rift.'],
  ['Calder','Nord','Hjerim, Windhelm','windhelm','Housecarl when made Thane of Eastmarch.'],
  ['Rayya','Redguard','Falkreath','falkreath','Housecarl when made Thane of Falkreath (Hearthfire).','HF'],
  ['Valdimar','Nord','Morthal','morthal','Housecarl when made Thane of Hjaalmarch (Hearthfire).','HF'],
  ['Gregor','Nord','Dawnstar','dawnstar','Housecarl when made Thane of the Pale (Hearthfire).','HF'],
  ['Aela the Huntress','Nord','Jorrvaskr, Whiterun','whiterun','Complete the Companions questline.'],
  ['Farkas','Nord','Jorrvaskr, Whiterun','whiterun','Complete the Companions questline.'],
  ['Vilkas','Nord','Jorrvaskr, Whiterun','whiterun','Complete the Companions questline.'],
  ['Athis','Dunmer','Jorrvaskr, Whiterun','whiterun','After Proving Honor, finish a radiant quest for him.'],
  ['Njada Stonearm','Nord','Jorrvaskr, Whiterun','whiterun','After Proving Honor, finish a radiant quest for her.'],
  ['Ria','Imperial','Jorrvaskr, Whiterun','whiterun','After Proving Honor, finish a radiant quest for her.'],
  ['Torvar','Nord','Jorrvaskr, Whiterun','whiterun','After Proving Honor, finish a radiant quest for him.'],
  ['Faendal','Bosmer','Riverwood','riverwood','Side with him in the Camilla Valerius love triangle.'],
  ['Sven','Nord','Riverwood','riverwood','Side with him in the Camilla Valerius love triangle.'],
  ['Uthgerd the Unbroken','Nord','The Bannered Mare, Whiterun','whiterun','Beat her in a brawl.'],
  ['Mjoll the Lioness','Nord','Riften','riften','Return Grimsever from Mzinchaleft.'],
  ['Marcurio','Imperial','The Bee and Barb, Riften','riften','Hire for 500 gold.'],
  ['Jenassa','Dunmer','The Drunken Huntsman, Whiterun','whiterun','Hire for 500 gold.'],
  ['Vorstag','Nord','Silver-Blood Inn, Markarth','markarth','Hire for 500 gold.'],
  ['Belrand','Nord','The Winking Skeever, Solitude','solitude','Hire for 500 gold.'],
  ['Stenvar','Nord','Candlehearth Hall, Windhelm','windhelm','Hire for 500 gold.'],
  ['Erik the Slayer','Nord','Frostfruit Inn, Rorikstead','rorikstead','Persuade his father Mralki to let him adventure.'],
  ['Annekke Crag-Jumper','Nord','Darkwater Crossing','darkwater','Help her find her stolen supplies.'],
  ['Aranea Ienith','Dunmer','Shrine of Azura','azura','Complete The Black Star with Azura.'],
  ['J\'zargo','Khajiit','College of Winterhold','winterhold','Test his flame cloak scrolls.'],
  ['Brelyna Maryon','Dunmer','College of Winterhold','winterhold','Help with her spell practice.'],
  ['Onmund','Nord','College of Winterhold','winterhold','Recover his amulet from Enthir.'],
  ['Borgakh the Steel Heart','Orc','Mor Khazgur','','Pay her bride price, or be Blood-Kin.'],
  ['Ghorbash the Iron Hand','Orc','Dushnikh Yal','','Be Blood-Kin to the orcs.'],
  ['Derkeethus','Argonian','Darkwater Pass','','Rescue him from the Falmer.'],
  ['Golldir','Nord','Hillgrund\'s Tomb','','Help him lay his ancestor to rest.'],
  ['Kharjo','Khajiit','Khajiit caravan','whiterun','Retrieve his Moon Amulet.'],
  ['Benor','Nord','Morthal','morthal','Beat him in a brawl.'],
  ['Cosnach','Breton','Silver-Blood Inn, Markarth','markarth','Beat him in a brawl.'],
  ['Roggi Knot-Beard','Nord','Kynesgrove','kynesgrove','Persuade him, or Blood-Kin through a quest.'],
  ['Illia','Imperial','Darklight Tower','','Help her defeat her mother.'],
  ['Eola','Breton','Reachcliff Cave','reachcliff','Complete The Taste of Death.'],
  ['Cicero','Imperial','Dawnstar Sanctuary','dawnstar','Spare him during the Dark Brotherhood questline.'],
  ['Serana','Vampire Nord','Dimhollow Crypt / Castle Volkihar','dimhollow','Dawnguard main quest; permanent follower after it.','DG'],
  ['Agmaer','Nord','Fort Dawnguard','fortdawn','Join the Dawnguard.','DG'],
  ['Beleval','Bosmer','Fort Dawnguard','fortdawn','Join the Dawnguard.','DG'],
  ['Celann','Nord','Fort Dawnguard','fortdawn','Join the Dawnguard.','DG'],
  ['Ingjard','Nord','Fort Dawnguard','fortdawn','Join the Dawnguard.','DG'],
  ['Teldryn Sero','Dunmer','The Retching Netch, Raven Rock','ravenrock','Hire for 500 gold.','DB'],
  ['Frea','Nord','Skaal Village','skaal','After The Fate of the Skaal.','DB'],
  ['Talvas Fathryon','Dunmer','Tel Mithryn','telmithryn','After his own quest with Neloth.','DB'],
  ['Meeko','Dog','Meeko\'s Shack (Hjaalmarch)','','Find him at his late owner\'s shack.'],
  ['Vigilance','Dog','Stendarr\'s Beacon','','Ask the Vigilant.'],
  ['Barbas','Dog','Falkreath road','falkreath','Temporary, during A Daedra\'s Best Friend.']
].map(a=>({ n:a[0], race:a[1], where:a[2], loc:a[3]?[a[3]]:[], how:a[4], dlc:a[5]||'', w:'Skyrim:'+a[0] }));
SK.followers.forEach(f=>{ if(f.dlc==='DG') f.w='Dawnguard:'+f.n; if(f.dlc==='DB') f.w='Dragonborn:'+f.n; });

SK.races = [
  ['Altmer','High Elf','Tall elves of the Summerset Isles. The most gifted natural mages.','+50 Magicka. Highborn: regenerate magicka fast once a day.','Illusion, Conjuration, Destruction'],
  ['Argonian','','Reptilian people of Black Marsh. Breathe water and shrug off disease.','Waterbreathing, 50% disease resistance. Histskin: regenerate health fast once a day.','Lockpicking, Pickpocket, Sneak'],
  ['Bosmer','Wood Elf','Forest elves of Valenwood, the finest archers in Tamriel.','50% poison and disease resistance. Command Animal once a day.','Archery, Sneak, Lockpicking'],
  ['Breton','','Half-elven people of High Rock with a natural shield against magic.','25% magic resistance. Dragonskin: absorb 50% of spells once a day.','Conjuration, Speech, Alchemy'],
  ['Dunmer','Dark Elf','Ash-hardened elves of Morrowind, adept with both blade and spell.','50% fire resistance. Ancestor\'s Wrath: fire cloak once a day.','Destruction, Alteration, Illusion'],
  ['Imperial','','Natives of Cyrodiil, diplomats and traders of the Empire.','Find extra gold in chests. Voice of the Emperor: calm people once a day.','Restoration, Heavy Armor, Block'],
  ['Khajiit','','Cat people of Elsweyr. Agile, stealthy, with claws for unarmed fighting.','Night Eye; claws add unarmed damage.','Sneak, Lockpicking, Pickpocket'],
  ['Nord','','Tall, hardy people of Skyrim, at home in the cold.','50% frost resistance. Battle Cry: make enemies flee once a day.','Two-Handed, One-Handed, Smithing'],
  ['Orsimer','Orc','Fierce people of Orsinium, famous smiths and warriors.','Berserker Rage: double damage, half damage taken once a day.','Heavy Armor, Two-Handed, Smithing'],
  ['Redguard','','Warrior people of Hammerfell, born swordsmen.','50% poison resistance. Adrenaline Rush: stamina regenerates fast once a day.','One-Handed, Archery, Destruction']
].map(a=>({ n:a[0], aka:a[1], d:a[2], power:a[3], skills:a[4], w:'Skyrim:'+a[0] }));

/* [name, sphere, quest, artifact, location id, description] */
SK.princes = [
  ['Azura','Dusk and dawn, prophecy','The Black Star','Azura\'s Star','azura','Queen of twilight who guides the Dunmer; one of the kinder Princes.'],
  ['Boethiah','Deceit, conspiracy, treachery','Boethiah\'s Calling','Ebony Mail','sacellum','Prince of plots who demands a champion willing to betray.'],
  ['Clavicus Vile','Wishes, bargains','A Daedra\'s Best Friend','Masque of Clavicus Vile','haemar','Granter of wishes with a twist; his dog Barbas is his conscience.'],
  ['Hermaeus Mora','Knowledge, fate','Discerning the Transmundane','Oghma Infinium','septimus','Hoarder of forbidden knowledge; master of Apocrypha.'],
  ['Hircine','The hunt, beasts','Ill Met by Moonlight','Ring of Hircine / Savior\'s Hide','bloatedman','Father of manbeasts and the Great Hunt.'],
  ['Malacath','The spurned, oaths, curses','The Cursed Tribe','Volendrung','largashbur','Patron of the Orcs, once the elf Trinimac.'],
  ['Mehrunes Dagon','Destruction, change, ambition','Pieces of the Past','Mehrunes\' Razor','dagonshrine','Prince of destruction who invaded Tamriel in the Oblivion Crisis.'],
  ['Mephala','Secrets, lies, murder','The Whispering Door','Ebony Blade','whiterun','The Webspinner who manipulates mortals through whispers.'],
  ['Meridia','Life, light','The Break of Dawn','Dawnbreaker','kilkreath','Enemy of the undead, called the Lady of Infinite Energies.'],
  ['Molag Bal','Domination, enslavement','The House of Horrors','Mace of Molag Bal','abhouse','King of Rape and father of vampires; Coldharbour is his realm.'],
  ['Namira','The ancient darkness, revulsion','The Taste of Death','Ring of Namira','reachcliff','Lady of decay, beloved of spiders and outcasts.'],
  ['Nocturnal','Night, darkness, luck','Darkness Returns','Nightingale armour / Skeleton Key','twilight','Patron of thieves, served by the Nightingales.'],
  ['Peryite','Pestilence, order of the lowest planes','The Only Cure','Spellbreaker','bthardamz','The Taskmaster who appears as a dragon.'],
  ['Sanguine','Debauchery, hedonism','A Night to Remember','Sanguine Rose','mistygrove','Prince of revelry who loves a good drinking contest.'],
  ['Sheogorath','Madness','The Mind of Madness','Wabbajack','pelagius','Mad God of the Shivering Isles.'],
  ['Vaermina','Dreams, nightmares','Waking Nightmare','Skull of Corruption','nightcaller','Weaver of nightmares and omens.']
].map(a=>({ n:a[0], sphere:a[1], q:a[2], art:a[3], loc:[a[4]], d:a[5], w:'Skyrim:'+a[0] }));

/* [name, sphere, shrine blessing, related quest or item, description] */
SK.divines = [
  ['Akatosh','Time, Dragon God','Blessing of Akatosh: faster magicka regen','Amulet of Akatosh. The Dragonborn\'s gift comes from him.','Chief of the Divines, the dragon god of time.'],
  ['Arkay','Life and death, burial','Blessing of Arkay: +10 health','Amulet of Arkay. His priests keep each Hall of the Dead.','God of the cycle of birth and death; foe of necromancy.'],
  ['Dibella','Beauty, love, art','Blessing of Dibella: +10 Speech','The Heart of Dibella (quest), Amulet of Dibella, Agent of Dibella perk.','Goddess of beauty with a temple in Markarth.'],
  ['Julianos','Wisdom, logic','Blessing of Julianos: +25 magicka','Amulet of Julianos.','God of wisdom, literature and law.'],
  ['Kynareth','Air, sky, nature','Blessing of Kynareth: +25 stamina','The Blessings of Nature (Gildergreen). Kyne to the Nords.','Goddess of the heavens and the wind.'],
  ['Mara','Love, compassion','Blessing of Mara: +15% healing spells','The Book of Love, The Bonds of Matrimony, Amulet of Mara.','Mother-goddess of love and marriage; temple in Riften.'],
  ['Stendarr','Mercy, justice','Blessing of Stendarr: +10% blocking','Amulet of Stendarr. The Vigil of Stendarr hunts Daedra and undead.','God of mercy and righteous might.'],
  ['Talos','War, governance','Blessing of Talos: shout cooldown -20%','Amulet of Talos. Central to the Civil War and Thalmor ban.','Tiber Septim ascended; worship banned by the Thalmor.'],
  ['Zenithar','Work, commerce','Blessing of Zenithar: 10% better prices','Amulet of Zenithar.','God of work, trade and honest wealth.']
].map(a=>({ n:a[0], sphere:a[1], bless:a[2], rel:a[3], d:a[4], w:'Lore:'+a[0] }));
