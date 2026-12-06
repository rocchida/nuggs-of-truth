/* Books. Named, readable books only: notes, letters, journals and maps are left out.
   Series are expanded into one entry per volume. Kind is a skill (skill book), Lore, Quest,
   or a DLC name. Titles follow UESP, where each has its full text. */
window.SK = window.SK || {};
(function(){
  const B = [];
  const add = (kind, list) => list.split('\n').map(s => s.trim()).filter(Boolean).forEach(l => { const [n, d] = l.split('|'); B.push({ n, k: kind, d: d || '' }); });
  const series = (kind, base, vols, d) => vols.forEach(v => B.push({ n: base + ', ' + v, k: kind, d: d || '', w: 'Skyrim:' + base }));

  /* skill books: five per skill */
  const SKILL = {
    'Alchemy':['A Game at Dinner','De Rerum Dirennis','Herbalist\'s Guide to Skyrim','Mannimarco, King of Worms','Song of the Alchemists'],
    'Alteration':['Breathing Water','Daughter of the Niben','Reality & Other Falsehoods','Sithis','The Lunar Lorkhan'],
    'Archery':['Father of the Niben','The Black Arrow, v2','The Gold Ribbon of Merit','The Marksmanship Lesson','Vernaccus and Bourlor'],
    'Block':['A Dance in Fire, v6','Battle of Red Mountain','Death Blow of Abernanit','The Mirror','Warrior'],
    'Conjuration':['2920, Frostfall (v10)','2920, Hearth Fire (v9)','Liminal Bridges','The Black Arts On Trial','The Doors of Oblivion'],
    'Destruction':['A Hypothetical Treachery','Horror of Castle Xyr','Response to Bero\'s Speech','The Art of War Magic','Mystery of Talara, v3'],
    'Enchanting':['A Tragedy in Black','Catalogue of Armor Enchantments','Catalogue of Weapon Enchantments','Enchanter\'s Primer','Twin Secrets'],
    'Heavy Armor':['2920, MidYear (v6)','Chimarvamidium','Hallgerd\'s Tale','Orsinium and the Orcs','The Knights of the Nine'],
    'Illusion':['2920, Sun\'s Dawn (v2)','Before the Ages of Man','Incident at Necrom','Mystery of Talara, v2','The Mirror? see UESP'],
    'Light Armor':['Ice and Chitin','Jornibret\'s Last Dance','Rislav the Righteous','The Rear Guard','The Refugees'],
    'Lockpicking':['Advances in Lockpicking','Proper Lock Design','Surfeit of Thieves','The Locked Room','The Wolf Queen, v1'],
    'One-Handed':['2920, Morning Star (v1)','Fire and Darkness','Mace Etiquette','Night Falls on Sentinel','The Importance of Where'],
    'Pickpocket':['Aevar Stone-Singer','Beggar','Purloined Shadows','The Wolf Queen, v2','Thief'],
    'Restoration':['2920, Rain\'s Hand (v4)','Mystery of Talara, v4','Racial Phylogeny','The Exodus','Withershins'],
    'Smithing':['Cherim\'s Heart','Heavy Armor Forging','Last Scabbard of Akrash','Light Armor Forging','The Armorer\'s Challenge'],
    'Sneak':['2920, Last Seed (v8)','Legend of Krately House','Sacred Witness','The Red Kitchen Reader','Three Thieves'],
    'Speech':['2920, Second Seed (v5)','A Dance in Fire, v2','Biography of the Wolf Queen','The Buying Game','The Wolf Queen, v3'],
    'Two-Handed':['Battle of Sancre Tor','King','Song of Hrormir','The Legendary Sancre Tor','Words and Philosophy']
  };
  const skillOf = {};
  Object.entries(SKILL).forEach(([s, l]) => l.forEach(n => { if (!/\?/.test(n)) skillOf[n] = s; }));

  /* series, one entry per volume */
  series('Lore','2920',['Morning Star (v1)','Sun\'s Dawn (v2)','First Seed (v3)','Rain\'s Hand (v4)','Second Seed (v5)','MidYear (v6)','Sun\'s Height (v7)','Last Seed (v8)','Hearth Fire (v9)','Frostfall (v10)','Sun\'s Dusk (v11)','Evening Star (v12)'],'Carlovac Townway\'s chronicle of the last year of the First Era.');
  series('Lore','A Dance in Fire',['v1','v2','v3','v4','v5','v6','v7'],'Comic adventure of a clerk caught in the Five Year War.');
  series('Lore','The Wolf Queen',['v1','v2','v3','v4','v5','v6','v7','v8'],'Life of Potema Septim.');
  series('Lore','The Real Barenziah',['v1','v2','v3','v4','v5'],'The scandalous "true" story of Queen Barenziah.');
  series('Lore','Biography of Barenziah',['v1','v2','v3'],'The official biography of Queen Barenziah.');
  series('Lore','The Song of Pelinal',['v1','v2','v3','v4','v5','v6','v7','v8'],'On Pelinal Whitestrake, Alessia\'s champion.');
  series('Lore','Mystery of Talara',['v1','v2','v3','v4','v5'],'A mystery set in Camlorn.');
  series('Lore','The Lusty Argonian Maid',['v1','v2'],'The infamous comic play.');
  series('Lore','Brief History of the Empire',['v1','v2','v3','v4'],'History of the Septim Empire.');
  series('Lore','The Black Arrow',['v1','v2'],'A tale of the Black Arrow.');
  series('Lore','Palla',['v1','v2'],'A story of a mysterious woman.');
  series('Lore','Feyfolken',['I','II','III'],'A cautionary tale of a cursed quill.');
  series('Lore','Rising Threat',['Vol. I','Vol. II','Vol. III','Vol. IV'],'A history of the Thalmor\'s rise.');
  series('Lore','Vampires of Vvardenfell',['v1','v2'],'On the vampire clans of Morrowind.');
  series('Lore','Songs of the Return',['Vol 2','Vol 7','Vol 19','Vol 24','Vol 56'],'Ysgramor\'s return to Skyrim.');
  series('Lore','16 Accords of Madness',['v. VI','v. IX','v. XII'],'Sheogorath\'s contests with the other Princes.');
  series('Lore','Dwarves',['v1','v2','v3'],'Marobar Sul\'s account of the Dwemer.');
  series('Lore','Ancient Tales of the Dwemer',['Part I','Part II','Part III','Part IV'],'Dwemer folk tales.');
  series('Dragonborn','The Red Year',['Vol. I','Vol. II'],'How Red Mountain\'s eruption devastated Morrowind and Solstheim.');

  add('Lore', `
A Children's Anuad
A Gentleman's Guide to Whiterun
A Kiss, Sweet Mother
A Scholar's Guide to Nightshade
Aedra and Daedra
Amongst the Draugr
An Explorer's Guide to Skyrim
An Overview of Gods and Worship
Arcana Restored
Azura and the Box
Before the Ages of Man
Beggar Prince
Boethiah's Proving
Children of the Sky
Chronicles of Nchuleft
Cleansing of the Fane
Darkest Darkness
Dragon Language: Myth No More
Effects of the Elder Scrolls
Fall from Glory
Fall of the Snow Prince
Final Lesson
Five Songs of King Wulfharth
Frontier, Conquest, and Accommodation
Galerion the Mystic
Guide to Better Thieving
Herbane's Bestiary: Automatons
Herbane's Bestiary: Hagravens
Herbane's Bestiary: Ice Wraiths
Horker Attacks
How Orsinium Passed to the Orcs
Immortal Blood
Invocation of Azura
Kagrenac's Tools
King Olaf's Verse
Kolb & the Dragon
Legend of Red Eagle
Lost Legends
Magic from the Sky
Mixed Unit Tactics
Mysterious Akavir
Myths of Sheogorath
Necromancer's Moon
Night of Tears
Nightingales: Fact or Fiction?
Of Crossed Daggers
Olaf and the Dragon
On Oblivion
On Stepping Lightly
On the Great Collapse
Remanada
Report: Disaster at Ionith
Ruins of Kemel-Ze
Shezarr and the Divines
Songs of Skyrim
Souls, Black and White
Spirit of Nirn, God of Mortals
Spirit of the Daedra
Tamrielic Lore
The Aetherium Wars
The Alduin/Akatosh Dichotomy
The Amulet of Kings
The Arcturian Heresy
The Bear of Markarth
The Book of Daedra
The Book of Fate
The Book of the Dragonborn
The Code of Malacath
The Dragon Break Reexamined
The Dragon War
The Falmer: A Study
The Firmament
The Firsthold Revolt
The Great War
The House of Troubles
The Last King of the Ayleids
The Madmen of the Reach
The Monomyth
The Night Mother's Truth
The Oblivion Crisis
The Pig Children
The Ransom of Zarek
The Rise and Fall of the Blades
The Talos Mistake
The Tale of Dro'Zira
The Third Door
The True Nature of Orcs
The Warp in the West
The Wild Elves
The Windhelm Letters
The Woodcutter's Wife
The Wraith's Wedding Dowry
Thief of Virtue
Troll Slaying
Uncommon Taste
Varieties of Faith in the Empire
Watcher of Stones
Wabbajack
Yngol and the Sea-Ghosts
`);
  add('Quest', `
Oghma Infinium|Daedric artifact book from Hermaeus Mora.
Ataxia? see UESP
`);
  add('Dawnguard', `
Annals of the Dawnguard|History of the Dawnguard order.
`);
  add('Dragonborn', `
Black Book: Epistolary Acumen|The first Black Book, in the Temple of Miraak.
Black Book: Filament and Filigree|Black Book.
Black Book: The Hidden Twilight|Black Book.
Black Book: The Sallow Regent|Black Book.
Black Book: The Winds of Change|Black Book.
Black Book: Untold Legacy|Black Book.
Black Book: Waking Dreams|Black Book.
Ahzidal's Descent|On the enchanter Ahzidal.
Deathbrand|The tale of the pirate Haknir Death-Brand.
N'Gasta! Kvata! Kvakis!|A tract in a strange language.
`);

  /* drop any title I flagged as unsure, de-duplicate, and tag skill books */
  const seen = new Set();
  SK.books = B.filter(b => !/\?\s*see UESP/.test(b.n) && !seen.has(b.n) && seen.add(b.n)).map(b => {
    const k = skillOf[b.n] ? 'Skill: ' + skillOf[b.n] : b.k;
    const ns = b.k === 'Dawnguard' ? 'Dawnguard:' : b.k === 'Dragonborn' ? 'Dragonborn:' : 'Skyrim:';
    return { n: b.n, k, d: b.d, w: b.w || ns + b.n };
  });
  Object.entries(SKILL).forEach(([s, l]) => l.forEach(n => { if (!/\?/.test(n) && !seen.has(n)) { seen.add(n); SK.books.push({ n, k: 'Skill: ' + s, d: '', w: 'Skyrim:' + n.replace(/, v\d$/, '') }); } }));
  SK.books.sort((a, b) => a.n.localeCompare(b.n));
})();
