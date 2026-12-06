/* Crafting and character data: alchemy, enchanting, spells, shouts, perks, smithing. */
window.SK = window.SK || {};

/* Ingredients: [name, effect1..4, source]. source: base | DG | DB | HF | CC */
SK.ingredients = `
Abecean Longfin|Weakness to Frost|Fortify Sneak|Weakness to Poison|Fortify Restoration|base
Ancestor Moth Wing|Damage Stamina|Fortify Conjuration|Damage Magicka Regen|Fortify Enchanting|DG
Ash Creep Cluster|Damage Stamina|Invisibility|Resist Fire|Fortify Destruction|DB
Ash Hopper Jelly|Restore Health|Fortify Light Armor|Resist Shock|Frenzy|DB
Ashen Grass Pod|Resist Fire|Weakness to Shock|Fortify Lockpicking|Fortify Sneak|DB
Bear Claws|Restore Stamina|Fortify Health|Fortify One-handed|Damage Magicka Regen|base
Bee|Restore Stamina|Ravage Stamina|Regenerate Stamina|Weakness to Shock|base
Beehive Husk|Resist Poison|Fortify Light Armor|Fortify Sneak|Fortify Destruction|base
Berit's Ashes|Damage Stamina|Resist Fire|Fortify Conjuration|Ravage Stamina|base
Bleeding Crown|Weakness to Fire|Fortify Block|Weakness to Poison|Resist Magic|base
Blisterwort|Damage Stamina|Frenzy|Restore Health|Fortify Smithing|base
Blue Butterfly Wing|Damage Stamina|Fortify Conjuration|Damage Magicka Regen|Fortify Enchanting|base
Blue Dartwing|Resist Shock|Fortify Pickpocket|Restore Health|Fear|base
Blue Mountain Flower|Restore Health|Fortify Conjuration|Fortify Health|Damage Magicka Regen|base
Boar Tusk|Fortify Stamina|Fortify Health|Fortify Block|Frenzy|DB
Bone Meal|Damage Stamina|Resist Fire|Fortify Conjuration|Ravage Stamina|base
Briar Heart|Restore Magicka|Fortify Block|Paralysis|Fortify Magicka|base
Burnt Spriggan Wood|Weakness to Fire|Fortify Alteration|Damage Stamina Regen|Slow|DB
Butterfly Wing|Restore Health|Fortify Barter|Lingering Damage Stamina|Damage Magicka|base
Canis Root|Damage Stamina|Fortify One-handed|Fortify Marksman|Paralysis|base
Charred Skeever Hide|Restore Stamina|Cure Disease|Resist Poison|Restore Health|base
Chaurus Eggs|Weakness to Poison|Fortify Stamina|Damage Magicka|Invisibility|base
Chaurus Hunter Antennae|Damage Stamina|Fortify Conjuration|Damage Magicka Regen|Fortify Enchanting|DG
Chicken's Egg|Resist Magic|Damage Magicka Regen|Waterbreathing|Lingering Damage Stamina|base
Creep Cluster|Restore Magicka|Damage Stamina Regen|Fortify Carry Weight|Weakness to Magic|base
Crimson Nirnroot|Damage Health|Damage Stamina|Invisibility|Resist Magic|base
Cyrodilic Spadetail|Damage Stamina|Fortify Restoration|Fear|Ravage Health|base
Daedra Heart|Restore Health|Damage Stamina Regen|Damage Magicka|Fear|base
Deathbell|Damage Health|Ravage Stamina|Slow|Weakness to Poison|base
Dragon's Tongue|Resist Fire|Fortify Barter|Fortify Illusion|Fortify Two-handed|base
Dwarven Oil|Weakness to Magic|Fortify Illusion|Regenerate Magicka|Restore Magicka|base
Ectoplasm|Restore Magicka|Fortify Destruction|Fortify Magicka|Damage Health|base
Elves Ear|Restore Magicka|Fortify Marksman|Weakness to Frost|Resist Fire|base
Emperor Parasol Moss|Damage Health|Fortify Magicka|Regenerate Health|Fortify Two-handed|DB
Eye of Sabre Cat|Restore Stamina|Ravage Health|Damage Magicka|Restore Health|base
Falmer Ear|Damage Health|Frenzy|Resist Poison|Fortify Lockpicking|base
Felsaad Tern Feathers|Restore Health|Fortify Light Armor|Cure Disease|Resist Magic|DB
Fire Salts|Weakness to Frost|Resist Fire|Restore Magicka|Regenerate Magicka|base
Fly Amanita|Resist Fire|Fortify Two-handed|Frenzy|Regenerate Stamina|base
Frost Mirriam|Resist Frost|Fortify Sneak|Ravage Stamina|Damage Stamina Regen|base
Frost Salts|Weakness to Fire|Resist Frost|Restore Magicka|Fortify Conjuration|base
Garlic|Resist Poison|Fortify Stamina|Regenerate Magicka|Regenerate Health|base
Giant Lichen|Weakness to Shock|Ravage Health|Weakness to Poison|Restore Magicka|base
Giant's Toe|Damage Stamina|Fortify Health|Fortify Carry Weight|Damage Stamina Regen|base
Gleamblossom|Resist Magic|Fear|Regenerate Health|Paralysis|DG
Glow Dust|Damage Magicka|Damage Magicka Regen|Fortify Destruction|Resist Shock|base
Glowing Mushroom|Resist Shock|Fortify Destruction|Fortify Smithing|Fortify Health|base
Grass Pod|Resist Poison|Ravage Magicka|Fortify Alteration|Restore Magicka|base
Hagraven Claw|Resist Magic|Lingering Damage Magicka|Fortify Enchanting|Fortify Barter|base
Hagraven Feathers|Damage Magicka|Fortify Conjuration|Frenzy|Weakness to Shock|base
Hanging Moss|Damage Magicka|Fortify Health|Damage Magicka Regen|Fortify One-handed|base
Hawk Beak|Restore Stamina|Resist Frost|Fortify Carry Weight|Resist Shock|base
Hawk Feathers|Cure Disease|Fortify Light Armor|Fortify One-handed|Fortify Sneak|base
Hawk's Egg|Resist Magic|Damage Magicka Regen|Waterbreathing|Lingering Damage Stamina|HF
Histcarp|Restore Stamina|Fortify Magicka|Damage Stamina Regen|Waterbreathing|base
Honeycomb|Restore Stamina|Fortify Block|Fortify Light Armor|Ravage Stamina|base
Human Flesh|Damage Health|Paralysis|Restore Magicka|Fortify Sneak|base
Human Heart|Damage Health|Damage Magicka|Damage Magicka Regen|Frenzy|base
Ice Wraith Teeth|Weakness to Frost|Fortify Heavy Armor|Invisibility|Weakness to Fire|base
Imp Stool|Damage Health|Lingering Damage Health|Paralysis|Restore Health|base
Jarrin Root|Damage Health|Damage Magicka|Damage Stamina|Damage Magicka Regen|base
Jazbay Grapes|Weakness to Magic|Fortify Magicka|Regenerate Magicka|Ravage Health|base
Juniper Berries|Weakness to Fire|Fortify Marksman|Regenerate Health|Damage Stamina Regen|base
Large Antlers|Restore Stamina|Fortify Stamina|Slow|Damage Stamina Regen|base
Lavender|Resist Magic|Fortify Stamina|Ravage Magicka|Fortify Conjuration|base
Luna Moth Wing|Damage Magicka|Fortify Light Armor|Regenerate Health|Invisibility|base
Moon Sugar|Weakness to Fire|Resist Frost|Restore Magicka|Regenerate Magicka|base
Mora Tapinella|Restore Magicka|Lingering Damage Health|Fortify Illusion|Fortify Heavy Armor|base
Mudcrab Chitin|Restore Stamina|Cure Disease|Resist Poison|Resist Fire|base
Namira's Rot|Damage Magicka|Fortify Lockpicking|Fear|Regenerate Health|base
Netch Jelly|Paralysis|Fortify Carry Weight|Restore Stamina|Fear|DB
Nightshade|Damage Health|Damage Magicka Regen|Lingering Damage Stamina|Fortify Destruction|base
Nirnroot|Damage Health|Damage Stamina|Invisibility|Resist Magic|base
Nordic Barnacle|Damage Magicka|Waterbreathing|Regenerate Health|Fortify Pickpocket|base
Orange Dartwing|Restore Stamina|Ravage Magicka|Fortify Pickpocket|Lingering Damage Health|base
Pearl|Restore Stamina|Restore Magicka|Fortify Block|Resist Shock|DB
Pine Thrush Egg|Restore Stamina|Fortify Lockpicking|Weakness to Poison|Resist Shock|base
Poison Bloom|Damage Health|Slow|Fortify Carry Weight|Fear|DG
Powdered Mammoth Tusk|Restore Stamina|Fortify Sneak|Weakness to Fire|Fear|base
Purple Mountain Flower|Restore Stamina|Fortify Sneak|Lingering Damage Magicka|Resist Frost|base
Red Mountain Flower|Restore Magicka|Ravage Magicka|Fortify Magicka|Damage Health|base
River Betty|Damage Health|Fortify Alteration|Slow|Fortify Carry Weight|base
Rock Warbler Egg|Restore Health|Fortify One-handed|Damage Stamina|Weakness to Magic|base
Sabre Cat Tooth|Restore Stamina|Fortify Heavy Armor|Fortify Smithing|Weakness to Poison|base
Salmon Roe|Restore Stamina|Waterbreathing|Fortify Magicka|Regenerate Magicka|HF
Salt Pile|Weakness to Magic|Fortify Restoration|Slow|Regenerate Magicka|base
Scaly Pholiota|Weakness to Magic|Fortify Illusion|Regenerate Stamina|Fortify Carry Weight|base
Scathecraw|Ravage Health|Ravage Stamina|Ravage Magicka|Lingering Damage Health|DB
Silverside Perch|Restore Stamina|Damage Stamina Regen|Ravage Health|Resist Frost|base
Skeever Tail|Damage Stamina Regen|Ravage Health|Damage Health|Fortify Light Armor|base
Slaughterfish Egg|Resist Poison|Fortify Pickpocket|Lingering Damage Health|Fortify Stamina|base
Slaughterfish Scales|Resist Frost|Lingering Damage Health|Fortify Heavy Armor|Fortify Block|base
Small Antlers|Weakness to Poison|Fortify Restoration|Lingering Damage Stamina|Damage Health|base
Small Pearl|Restore Stamina|Fortify One-handed|Fortify Restoration|Resist Frost|DB
Snowberries|Resist Fire|Fortify Enchanting|Resist Frost|Resist Shock|base
Spawn Ash|Ravage Stamina|Resist Fire|Fortify Enchanting|Ravage Magicka|DB
Spider Egg|Damage Stamina|Damage Magicka Regen|Fortify Lockpicking|Fortify Marksman|base
Spriggan Sap|Damage Magicka Regen|Fortify Enchanting|Fortify Smithing|Fortify Alteration|base
Swamp Fungal Pod|Resist Shock|Lingering Damage Magicka|Paralysis|Restore Health|base
Taproot|Weakness to Magic|Fortify Illusion|Regenerate Magicka|Restore Magicka|base
Thistle Branch|Resist Frost|Ravage Stamina|Resist Poison|Fortify Heavy Armor|base
Torchbug Thorax|Restore Stamina|Lingering Damage Magicka|Weakness to Magic|Fortify Stamina|base
Trama Root|Weakness to Shock|Fortify Carry Weight|Damage Magicka|Slow|DB
Troll Fat|Resist Poison|Fortify Two-handed|Frenzy|Damage Health|base
Tundra Cotton|Resist Magic|Fortify Magicka|Fortify Block|Fortify Barter|base
Vampire Dust|Invisibility|Restore Magicka|Regenerate Health|Cure Disease|base
Void Salts|Weakness to Shock|Resist Magic|Damage Health|Fortify Magicka|base
Wheat|Restore Health|Fortify Health|Damage Stamina Regen|Lingering Damage Magicka|base
White Cap|Weakness to Frost|Fortify Heavy Armor|Restore Magicka|Ravage Magicka|base
Wisp Wrappings|Restore Stamina|Fortify Destruction|Fortify Carry Weight|Resist Magic|base
Yellow Mountain Flower|Resist Poison|Fortify Restoration|Fortify Health|Damage Stamina Regen|DG
`.trim().split('\n').map(l=>{ const p=l.split('|'); return { n:p[0], fx:p.slice(1,5), src:p[5] }; });

/* Creation Club ingredients (Anniversary Edition). Effects are not in this guide yet, so they
   are listed for collecting and kept out of the potion maker. */
SK.ccIngredients = [
  ['Fishing (Anniversary Edition)','Fish caught with a fishing rod, e.g. Arctic Char, Arctic Grayling, Goldfish, Glassfish, Pygmy Sunfish, Salmon, Spadefish, Tripletail.','Skyrim:Fishing'],
  ['Rare Curios','Ingredients from across Tamriel sold by the Khajiit caravans and Mila Valentia, e.g. Ash Yam, Bliss Bug Thorax, Chokeberry, Comberry, Corkbulb Root, Mudcrab Legs, Scrib Jelly.','Skyrim:Rare Curios'],
  ['Saints & Seducers','Ingredients from the Shivering Isles, e.g. Alocasia Fruit, Aster Bloom Core, Elytra Ichor, Gnarl Bark, Hunger Tongue, Swamp Tentacle, Thorn Hook, Watcher\'s Eye, Wild Grass Pod.','Skyrim:Saints & Seducers'],
  ['Plague of the Dead / Survival / others','Further CC packs add a handful of ingredients; see the UESP Creation Club ingredient list.','Skyrim:Ingredients']
].map(a=>({ n:a[0], d:a[1], w:a[2] }));

SK.goodEffects = new Set(['Restore Health','Restore Magicka','Restore Stamina','Regenerate Health','Regenerate Magicka','Regenerate Stamina','Resist Fire','Resist Frost','Resist Shock','Resist Magic','Resist Poison','Cure Disease','Invisibility','Waterbreathing','Fortify Health','Fortify Magicka','Fortify Stamina','Fortify Carry Weight']);
SK.isGood = e => SK.goodEffects.has(e) || e.startsWith('Fortify');

/* Enchantments: [name, kind (Weapon/Apparel), slots, disenchant from / note] */
SK.enchants = [
  ['Absorb Health','Weapon','Weapons','Weapons of Absorb Health (e.g. Ebony Blade is unique).'],
  ['Absorb Magicka','Weapon','Weapons','Weapons of Magicka Absorption.'],
  ['Absorb Stamina','Weapon','Weapons','Weapons of Stamina Absorption.'],
  ['Banish','Weapon','Weapons','Weapons of Banishing (high level).'],
  ['Chaos Damage','Weapon','Weapons','Dragonborn: learnt from the Champion\'s Cudgel / Chaos weapons on Solstheim.'],
  ['Fear','Weapon','Weapons','Weapons of Fear / Dismay.'],
  ['Fire Damage','Weapon','Weapons','Weapons of Embers, Burning, Scorching...'],
  ['Frost Damage','Weapon','Weapons','Weapons of Chills, Frost, Freezing...'],
  ['Shock Damage','Weapon','Weapons','Weapons of Sparks, Arcing, Shocks...'],
  ['Magicka Damage','Weapon','Weapons','Weapons of Sapping, Draining...'],
  ['Stamina Damage','Weapon','Weapons','Weapons of Diminishing, Fatigue...'],
  ['Paralyze','Weapon','Weapons','Weapons of Stunning / Paralysis.'],
  ['Silent Moons Enchant','Weapon','Weapons','Lunar Forge at Silent Moons Camp. Damage at night.'],
  ['Soul Trap','Weapon','Weapons','Weapons of Binding, Soul Snares...'],
  ['Turn Undead','Weapon','Weapons','Weapons of Blessing, Virtuous...'],
  ['Fortify Alchemy','Apparel','Head, Hands, Ring, Necklace','Apparel of the Alchemist.'],
  ['Fortify Alteration','Apparel','Head, Chest, Ring, Necklace','Apparel of Alteration (cheaper spells).'],
  ['Fortify Archery','Apparel','Head, Hands, Ring, Necklace','Apparel of the Marksman / Archery.'],
  ['Fortify Barter','Apparel','Necklace','Necklaces of Haggling.'],
  ['Fortify Block','Apparel','Hands, Shield, Ring, Necklace','Apparel of Blocking.'],
  ['Fortify Carry Weight','Apparel','Hands, Feet, Ring, Necklace','Apparel of Strength / Lifting.'],
  ['Fortify Conjuration','Apparel','Head, Chest, Ring, Necklace','Apparel of Conjuring.'],
  ['Fortify Destruction','Apparel','Head, Chest, Ring, Necklace','Apparel of Destruction.'],
  ['Fortify Health','Apparel','Head, Chest, Shield, Ring, Necklace','Apparel of Health.'],
  ['Fortify Healing Rate','Apparel','Chest, Ring, Necklace','Apparel of Regeneration (Health Regen).'],
  ['Fortify Heavy Armor','Apparel','Chest, Hands, Feet, Ring, Necklace','Apparel of the Knight.'],
  ['Fortify Illusion','Apparel','Head, Chest, Ring, Necklace','Apparel of Illusion.'],
  ['Fortify Light Armor','Apparel','Chest, Hands, Feet, Ring, Necklace','Apparel of the Squire.'],
  ['Fortify Lockpicking','Apparel','Head, Hands, Ring, Necklace','Apparel of Lockpicking.'],
  ['Fortify Magicka','Apparel','Head, Hands, Ring, Necklace','Apparel of Magicka.'],
  ['Fortify Magicka Rate','Apparel','Head, Chest, Ring, Necklace','Apparel of Recovery (Magicka Regen).'],
  ['Fortify One-handed','Apparel','Hands, Feet, Ring, Necklace','Apparel of the Duelist.'],
  ['Fortify Pickpocket','Apparel','Hands, Feet, Ring, Necklace','Apparel of Pickpocketing.'],
  ['Fortify Restoration','Apparel','Head, Chest, Ring, Necklace','Apparel of Restoration.'],
  ['Fortify Smithing','Apparel','Chest, Hands, Ring, Necklace','Apparel of the Blacksmith.'],
  ['Fortify Sneak','Apparel','Hands, Feet, Ring, Necklace','Apparel of Sneaking.'],
  ['Fortify Stamina','Apparel','Chest, Feet, Ring, Necklace','Apparel of Stamina.'],
  ['Fortify Stamina Rate','Apparel','Chest, Ring, Necklace','Apparel of Endurance (Stamina Regen).'],
  ['Fortify Two-handed','Apparel','Hands, Feet, Ring, Necklace','Apparel of the Warrior.'],
  ['Fortify Unarmed','Apparel','Hands, Ring','Gauntlets / rings of Peerless Unarmed.'],
  ['Muffle','Apparel','Feet','Boots of Muffling.'],
  ['Resist Disease','Apparel','Head, Chest, Shield, Ring, Necklace','Apparel of Resist Disease.'],
  ['Resist Fire','Apparel','Feet, Shield, Ring, Necklace','Apparel of Fire Resistance / Suppression.'],
  ['Resist Frost','Apparel','Feet, Shield, Ring, Necklace','Apparel of Frost Resistance.'],
  ['Resist Magic','Apparel','Shield, Ring, Necklace','Apparel of Resist Magic.'],
  ['Resist Poison','Apparel','Shield, Ring, Necklace','Apparel of Resist Poison.'],
  ['Resist Shock','Apparel','Feet, Shield, Ring, Necklace','Apparel of Shock Resistance.'],
  ['Waterbreathing','Apparel','Head, Ring, Necklace','Apparel of Waterbreathing.']
].map(a=>({ n:a[0], k:a[1], slots:a[2], d:a[3], w:'Skyrim:'+a[0] }));

/* Spells: [name, school, level, dlc?] */
SK.spells = `
Candlelight|Alteration|Novice
Oakflesh|Alteration|Novice
Magelight|Alteration|Apprentice
Stoneflesh|Alteration|Apprentice
Telekinesis|Alteration|Apprentice
Transmute Mineral Ore|Alteration|Apprentice
Detect Life|Alteration|Adept
Ironflesh|Alteration|Adept
Waterbreathing|Alteration|Adept
Equilibrium|Alteration|Adept
Detect Dead|Alteration|Expert
Ebonyflesh|Alteration|Expert
Paralyze|Alteration|Expert
Dragonhide|Alteration|Master
Mass Paralysis|Alteration|Master
Conjure Familiar|Conjuration|Novice
Raise Zombie|Conjuration|Novice
Bound Sword|Conjuration|Novice
Conjure Flame Atronach|Conjuration|Apprentice
Bound Battleaxe|Conjuration|Apprentice
Reanimate Corpse|Conjuration|Apprentice
Soul Trap|Conjuration|Apprentice
Conjure Frost Atronach|Conjuration|Adept
Revenant|Conjuration|Adept
Bound Bow|Conjuration|Adept
Banish Daedra|Conjuration|Adept
Conjure Storm Atronach|Conjuration|Expert
Dread Zombie|Conjuration|Expert
Conjure Dremora Lord|Conjuration|Expert
Expel Daedra|Conjuration|Expert
Command Daedra|Conjuration|Expert
Flame Thrall|Conjuration|Master
Frost Thrall|Conjuration|Master
Storm Thrall|Conjuration|Master
Dead Thrall|Conjuration|Master
Conjure Boneman|Conjuration|Adept|DG
Conjure Mistman|Conjuration|Expert|DG
Conjure Wrathman|Conjuration|Master|DG
Conjure Seeker|Conjuration|Adept|DB
Conjure Ash Spawn|Conjuration|Expert|DB
Conjure Ash Guardian|Conjuration|Master|DB
Flames|Destruction|Novice
Frostbite|Destruction|Novice
Sparks|Destruction|Novice
Firebolt|Destruction|Apprentice
Ice Spike|Destruction|Apprentice
Lightning Bolt|Destruction|Apprentice
Fire Rune|Destruction|Apprentice
Frost Rune|Destruction|Apprentice
Lightning Rune|Destruction|Apprentice
Fireball|Destruction|Adept
Ice Storm|Destruction|Adept
Chain Lightning|Destruction|Adept
Flame Cloak|Destruction|Adept
Frost Cloak|Destruction|Adept
Lightning Cloak|Destruction|Adept
Incinerate|Destruction|Expert
Icy Spear|Destruction|Expert
Thunderbolt|Destruction|Expert
Wall of Flames|Destruction|Expert
Wall of Frost|Destruction|Expert
Wall of Storms|Destruction|Expert
Fire Storm|Destruction|Master
Blizzard|Destruction|Master
Lightning Storm|Destruction|Master
Vampiric Drain|Destruction|Novice|DG
Clairvoyance|Illusion|Novice
Courage|Illusion|Novice
Fury|Illusion|Novice
Calm|Illusion|Apprentice
Fear|Illusion|Apprentice
Muffle|Illusion|Apprentice
Frenzy|Illusion|Adept
Rally|Illusion|Adept
Invisibility|Illusion|Expert
Pacify|Illusion|Expert
Rout|Illusion|Expert
Call to Arms|Illusion|Master
Harmony|Illusion|Master
Hysteria|Illusion|Master
Mayhem|Illusion|Master
Healing|Restoration|Novice
Lesser Ward|Restoration|Novice
Fast Healing|Restoration|Apprentice
Healing Hands|Restoration|Apprentice
Steadfast Ward|Restoration|Apprentice
Turn Undead|Restoration|Apprentice
Close Wounds|Restoration|Adept
Greater Ward|Restoration|Adept
Heal Other|Restoration|Adept
Repel Lesser Undead|Restoration|Adept
Circle of Protection|Restoration|Expert
Grand Healing|Restoration|Expert
Turn Greater Undead|Restoration|Expert
Repel Undead|Restoration|Expert
Guardian Circle|Restoration|Master
Bane of the Undead|Restoration|Master
Sun Fire|Restoration|Novice|DG
Vampire's Bane|Restoration|Adept|DG
Stendarr's Aura|Restoration|Expert|DG
`.trim().split('\n').map(l=>{ const p=l.split('|'); return { n:p[0], s:p[1], lv:p[2], dlc:p[3]||'' }; });

/* Shouts: [name, words, effect, dlc?] */
SK.shouts = [
  ['Animal Allegiance','Raan Mir Tah','Animals fight for you.'],
  ['Aura Whisper','Laas Yah Nir','Sense nearby life, even undead.'],
  ['Become Ethereal','Feim Zii Gron','Become invulnerable but unable to attack.'],
  ['Call Dragon','Od Ah Viing','Summon Odahviing.'],
  ['Call of Valor','Hun Kaal Zoor','Summon a hero of Sovngarde.'],
  ['Clear Skies','Lok Vah Koor','Clear fog and storms.'],
  ['Disarm','Zun Haal Viik','Knock weapons out of hands.'],
  ['Dismay','Faas Ru Maar','Make enemies flee.'],
  ['Dragonrend','Joor Zah Frul','Force a dragon to land.'],
  ['Elemental Fury','Su Grah Dun','Swing weapons faster.'],
  ['Fire Breath','Yol Toor Shul','Breathe fire.'],
  ['Frost Breath','Fo Krah Diin','Breathe frost.'],
  ['Ice Form','Iiz Slen Nus','Freeze an enemy solid.'],
  ['Kyne\'s Peace','Kaan Drem Ov','Calm animals.'],
  ['Marked for Death','Krii Lun Aus','Drain armour and health.'],
  ['Slow Time','Tiid Klo Ul','Slow the world around you.'],
  ['Storm Call','Strun Bah Qo','Raise a lightning storm.'],
  ['Throw Voice','Zul Mey Gut','Throw your voice to distract.'],
  ['Unrelenting Force','Fus Ro Dah','Push everything away.'],
  ['Whirlwind Sprint','Wuld Nah Kest','Dash forward at great speed.'],
  ['Drain Vitality','Gaan Lah Haas','Drain health, stamina and magicka.','DG'],
  ['Soul Tear','Rii Vaaz Zol','Raise the slain as thralls.','DG'],
  ['Summon Durnehviir','Dur Neh Viir','Summon the undead dragon.','DG'],
  ['Bend Will','Gol Hah Dov','Bend creatures and dragons to your will.','DB'],
  ['Cyclone','Ven Gaar Nos','Lift enemies with a whirlwind.','DB'],
  ['Dragon Aspect','Mul Qah Diiv','Take on a dragon\'s armour and power.','DB'],
  ['Battle Fury','Mid Vur Shaan','Allies attack faster.','DB']
].map(a=>({ n:a[0], words:a[1], d:a[2], dlc:a[3]||'' }));

/* Where to learn each shout: [where (text), location ids for the map]. One or two known sources;
   most shouts have three word walls, all listed on UESP. */
SK.shoutWhere = {
  'Unrelenting Force':['Bleak Falls Barrow word wall; Greybeards',['bleakfalls','highhroth']],
  'Whirlwind Sprint':['Taught by the Greybeards',['highhroth']],
  'Clear Skies':['Taught on the Throat of the World',['throat']],
  'Fire Breath':['Dustman\'s Cairn; Paarthurnax',['dustman','throat']],
  'Dragonrend':['Elder Scroll at the Time-Wound',['throat']],
  'Call Dragon':['Odahviing, during The Fallen',['whiterun']],
  'Call of Valor':['Heroes of Sovngarde',['sovngarde']],
  'Become Ethereal':['Ustengrav word wall',['ustengrav']],
  'Aura Whisper':['Valthume word wall',['valthume']],
  'Disarm':['Snow Veil Sanctum word wall',['snowveil']],
  'Frost Breath':['Folgunthur word wall',['folgunthur']],
  'Ice Form':['Saarthal word wall',['saarthal']],
  'Kyne\'s Peace':['Ragnvald word wall',['ragnvald']],
  'Marked for Death':['Dark Brotherhood Sanctuary word wall',['dbsanc']],
  'Slow Time':['Korvanjund and Labyrinthian word walls',['korvanjund','labyrinthian']],
  'Storm Call':['High Gate Ruins and Skuldafn word walls',['highgate','skuldafn']],
  'Drain Vitality':['Forgotten Vale word walls',['forgottenvale']],
  'Soul Tear':['Durnehviir in the Soul Cairn',['soulcairn']],
  'Summon Durnehviir':['Durnehviir in the Soul Cairn',['soulcairn']],
  'Bend Will':['All-Maker Stones and Apocrypha',['skaal','apocrypha']],
  'Cyclone':['Word walls on Solstheim',[]],
  'Battle Fury':['Word walls on Solstheim',[]],
  'Dragon Aspect':['Word walls on Solstheim',[]]
};
SK.shouts.forEach(s => { const w = SK.shoutWhere[s.n]; s.where = w ? w[0] : 'Word walls across Skyrim'; s.loc = w ? w[1] : []; });

/* Vanilla perk trees. Each perk: name, ranks, required skill (first rank) */
SK.perkTrees = {
  'Alchemy':[['Alchemist',5,0],['Physician',1,20],['Benefactor',1,30],['Experimenter',3,50],['Poisoner',1,30],['Concentrated Poison',1,60],['Green Thumb',1,70],['Snakeblood',1,80],['Purity',1,100]],
  'Alteration':[['Novice Alteration',1,0],['Alteration Dual Casting',1,20],['Apprentice Alteration',1,25],['Mage Armor',3,30],['Magic Resistance',3,30],['Adept Alteration',1,50],['Stability',1,70],['Expert Alteration',1,75],['Atronach',1,100],['Master Alteration',1,100]],
  'Archery':[['Overdraw',5,0],['Eagle Eye',1,30],['Critical Shot',3,30],['Steady Hand',2,40],['Power Shot',1,50],['Hunter\'s Discipline',1,50],['Ranger',1,60],['Quick Shot',1,70],['Bullseye',1,100]],
  'Block':[['Shield Wall',5,0],['Deflect Arrows',1,30],['Quick Reflexes',1,30],['Power Bash',1,30],['Elemental Protection',1,50],['Deadly Bash',1,50],['Block Runner',1,70],['Disarming Bash',1,70],['Shield Charge',1,100]],
  'Conjuration':[['Novice Conjuration',1,0],['Conjuration Dual Casting',1,20],['Mystic Binding',1,20],['Apprentice Conjuration',1,25],['Summoner',2,30],['Soul Stealer',1,30],['Atromancy',1,40],['Necromancy',1,40],['Adept Conjuration',1,50],['Oblivion Binding',1,50],['Dark Souls',1,70],['Expert Conjuration',1,75],['Elemental Potency',1,80],['Master Conjuration',1,100],['Twin Souls',1,100]],
  'Destruction':[['Novice Destruction',1,0],['Destruction Dual Casting',1,20],['Augmented Flames',2,30],['Augmented Frost',2,30],['Augmented Shock',2,30],['Apprentice Destruction',1,25],['Impact',1,40],['Rune Master',1,40],['Adept Destruction',1,50],['Intense Flames',1,50],['Deep Freeze',1,60],['Disintegrate',1,70],['Expert Destruction',1,75],['Master Destruction',1,100]],
  'Enchanting':[['Enchanter',5,0],['Fire Enchanter',1,30],['Soul Squeezer',1,20],['Soul Siphon',1,40],['Frost Enchanter',1,40],['Insightful Enchanter',1,50],['Storm Enchanter',1,50],['Corpus Enchanter',1,70],['Extra Effect',1,100]],
  'Heavy Armor':[['Juggernaut',5,0],['Fists of Steel',1,30],['Well Fitted',1,30],['Cushioned',1,50],['Tower of Strength',1,50],['Conditioning',1,70],['Matching Set',1,70],['Reflect Blows',1,100]],
  'Illusion':[['Novice Illusion',1,0],['Illusion Dual Casting',1,20],['Animage',1,20],['Apprentice Illusion',1,25],['Hypnotic Gaze',1,30],['Kindred Mage',1,40],['Aspect of Terror',1,50],['Adept Illusion',1,50],['Quiet Casting',1,50],['Rage',1,70],['Expert Illusion',1,75],['Master of the Mind',1,90],['Master Illusion',1,100]],
  'Light Armor':[['Agile Defender',5,0],['Custom Fit',1,30],['Unhindered',1,50],['Wind Walker',1,60],['Matching Set',1,70],['Deft Movement',1,100]],
  'Lockpicking':[['Novice Locks',1,0],['Apprentice Locks',1,25],['Quick Hands',1,40],['Wax Key',1,50],['Adept Locks',1,50],['Golden Touch',1,60],['Treasure Hunter',1,70],['Expert Locks',1,75],['Locksmith',1,80],['Unbreakable',1,100],['Master Locks',1,100]],
  'One-Handed':[['Armsman',5,0],['Fighting Stance',1,20],['Hack and Slash',3,30],['Bone Breaker',3,30],['Bladesman',3,30],['Dual Flurry',2,30],['Savage Strike',1,50],['Critical Charge',1,50],['Dual Savagery',1,70],['Paralyzing Strike',1,100]],
  'Pickpocket':[['Light Fingers',5,0],['Night Thief',1,30],['Poisoned',1,40],['Cutpurse',1,40],['Extra Pockets',1,50],['Keymaster',1,60],['Misdirection',1,70],['Perfect Touch',1,100]],
  'Restoration':[['Novice Restoration',1,0],['Restoration Dual Casting',1,20],['Regeneration',1,20],['Apprentice Restoration',1,25],['Recovery',2,30],['Respite',1,40],['Adept Restoration',1,50],['Ward Absorb',1,60],['Necromage',1,70],['Expert Restoration',1,75],['Avoid Death',1,90],['Master Restoration',1,100]],
  'Smithing':[['Steel Smithing',1,0],['Elven Smithing',1,30],['Dwarven Smithing',1,30],['Advanced Armors',1,50],['Orcish Smithing',1,50],['Arcane Blacksmith',1,60],['Glass Smithing',1,70],['Ebony Smithing',1,80],['Daedric Smithing',1,90],['Dragon Armor',1,100]],
  'Sneak':[['Stealth',5,0],['Backstab',1,30],['Muffled Movement',1,30],['Light Foot',1,40],['Deadly Aim',1,40],['Silent Roll',1,50],['Assassin\'s Blade',1,50],['Silence',1,70],['Shadow Warrior',1,100]],
  'Speech':[['Haggling',5,0],['Bribery',1,30],['Allure',1,30],['Merchant',1,50],['Persuasion',1,50],['Investor',1,70],['Intimidation',1,70],['Fence',1,90],['Master Trader',1,100]],
  'Two-Handed':[['Barbarian',5,0],['Champion\'s Stance',1,20],['Deep Wounds',3,30],['Limbsplitter',3,30],['Skullcrusher',3,30],['Devastating Blow',1,50],['Great Critical Charge',1,50],['Sweep',1,70],['Warmaster',1,100]]
};
SK.skillGroup = { Warrior:['Archery','Block','Heavy Armor','One-Handed','Smithing','Two-Handed'], Mage:['Alteration','Conjuration','Destruction','Enchanting','Illusion','Restoration'], Thief:['Alchemy','Light Armor','Lockpicking','Pickpocket','Sneak','Speech'] };

/* Ordinator - Perks of Skyrim (by EnaiSiaion). Tree summaries; per-perk planning uses the vanilla trees. */
SK.ordinator = {
  'Alchemy':'Splits into potions and poisons; adds poison-on-hit builds, bombs, and reusable concoctions.',
  'Alteration':'Mage armour, resistances and "Alteration as utility": time slowing, telekinesis and a fortress of protective spells.',
  'Archery':'Covers bows and crossbows equally; adds rapid fire, trick shots, and stamina-based archery.',
  'Block':'Turns blocking into an active style: timed blocks, shield bashes and spell blocking.',
  'Conjuration':'Necromancy, Daedra and bound weapons each get their own branch.',
  'Destruction':'Each element gets distinct mechanics (fire spreads, frost slows, shock arcs) plus rune and cloak builds.',
  'Enchanting':'Rechargeable enchantments, enchantment-based utilities and better staves.',
  'Heavy Armor':'Juggernaut style with knockdown resistance, armour-based damage and running in plate.',
  'Illusion':'Mind control, invisibility and illusion as a damage school.',
  'Light Armor':'Evasion-focused: dodging, sprinting and armour that scales with movement.',
  'Lockpicking':'Reworked into "Security": traps, keys and gadgets.',
  'One-Handed':'Separate perks for swords, axes, maces and daggers, plus dual wielding and spell-sword play.',
  'Pickpocket':'Reworked into "Thievery": stealing, reverse-pickpocketing and the thief\'s lifestyle.',
  'Restoration':'Healing, wards, and a light-damage (Sun) branch against undead.',
  'Smithing':'Material-based crafting, plus tempering, and unique perks for specific metals.',
  'Sneak':'Shadow-based stealth: assassinations, crowd blending and darkness.',
  'Speech':'Shouts, persuasion and commanding followers; the Voice gets a home here.',
  'Two-Handed':'Separate perks for greatswords, battleaxes and warhammers, plus momentum-based combat.'
};

/* Smithing materials. kind: Light/Heavy/Weapon. perk = Smithing perk required. */
SK.materials = [
  ['Hide','Light','none','Leather, Leather Strips','Leather'],
  ['Leather','Light','none','Leather, Iron Ingot, Leather Strips','Leather'],
  ['Iron','Heavy','none','Iron Ingot, Leather Strips','Iron Ingot'],
  ['Steel','Heavy','Steel Smithing','Steel Ingot, Iron Ingot, Leather Strips','Steel Ingot'],
  ['Elven','Light','Elven Smithing','Moonstone Ingot, Iron Ingot, Leather Strips','Moonstone Ingot'],
  ['Scaled','Light','Advanced Armors','Corundum Ingot, Steel Ingot, Leather Strips','Steel Ingot'],
  ['Steel Plate','Heavy','Advanced Armors','Corundum Ingot, Steel Ingot, Leather Strips','Steel Ingot'],
  ['Dwarven','Heavy','Dwarven Smithing','Dwarven Metal Ingot, Steel Ingot, Iron Ingot, Leather Strips','Dwarven Metal Ingot'],
  ['Orcish','Heavy','Orcish Smithing','Orichalcum Ingot, Iron Ingot, Leather Strips','Orichalcum Ingot'],
  ['Glass','Light','Glass Smithing','Refined Malachite, Refined Moonstone, Leather Strips','Refined Malachite'],
  ['Ebony','Heavy','Ebony Smithing','Ebony Ingot, Leather Strips','Ebony Ingot'],
  ['Daedric','Heavy','Daedric Smithing','Ebony Ingot, Daedra Heart, Leather Strips','Ebony Ingot'],
  ['Dragonscale','Light','Dragon Armor','Dragon Scales, Iron Ingot, Leather Strips','Dragon Scales'],
  ['Dragonplate','Heavy','Dragon Armor','Dragon Bone, Dragon Scales, Iron Ingot, Leather Strips','Dragon Bone'],
  ['Chitin','Light','Advanced Armors (DB)','Chitin Plate, Netch Leather, Leather Strips','Chitin Plate'],
  ['Nordic Carved','Heavy','Advanced Armors (DB)','Quicksilver Ingot, Steel Ingot, Leather Strips','Steel Ingot'],
  ['Bonemold','Heavy','Advanced Armors (DB)','Bonemeal, Netch Leather, Iron Ingot, Leather Strips','Netch Leather'],
  ['Stalhrim','Light/Heavy','Ebony Smithing + A New Source of Stalhrim (DB)','Stalhrim, Ebony Ingot, Leather Strips','Stalhrim']
].map(a=>({ n:a[0], k:a[1], perk:a[2], mats:a[3], imp:a[4] }));

SK.weaponMaterials = [
  ['Iron','none','Iron Ingot, Leather Strips'],
  ['Steel','Steel Smithing','Steel Ingot, Iron Ingot, Leather Strips'],
  ['Orcish','Orcish Smithing','Orichalcum Ingot, Iron Ingot, Leather Strips'],
  ['Dwarven','Dwarven Smithing','Dwarven Metal Ingot, Iron Ingot, Leather Strips'],
  ['Elven','Elven Smithing','Refined Moonstone, Iron Ingot, Leather Strips'],
  ['Nordic','Advanced Armors (DB)','Quicksilver Ingot, Steel Ingot, Leather Strips'],
  ['Glass','Glass Smithing','Refined Malachite, Refined Moonstone, Leather Strips'],
  ['Ebony','Ebony Smithing','Ebony Ingot, Leather Strips'],
  ['Stalhrim','Ebony Smithing + quest (DB)','Stalhrim, Ebony Ingot, Leather Strips'],
  ['Daedric','Daedric Smithing','Ebony Ingot, Daedra Heart, Leather Strips'],
  ['Dragonbone','Dragon Armor (DG)','Dragon Bone, Ebony Ingot, Leather Strips']
].map(a=>({ n:a[0], perk:a[1], mats:a[2] }));
SK.weaponTypes = ['Dagger','Sword','War Axe','Mace','Greatsword','Battleaxe','Warhammer','Bow'];
SK.armorPieces = ['Armor','Boots','Gauntlets','Helmet','Shield'];

/* Ore veins and where to find them */
SK.ores = [
  ['Iron Ore','Iron Ingot (1 ore)',['embershard','haltedstream','ironbreaker'],'Very common veins in caves and mines all over Skyrim.'],
  ['Corundum Ore','Corundum Ingot; Steel = Iron + Corundum',['goldenrock'],'Goldenrock Mine at Darkwater Crossing has many veins.'],
  ['Moonstone Ore','Refined Moonstone',['soljund'],'Soljund\'s Sinkhole is the main moonstone mine.'],
  ['Malachite Ore','Refined Malachite (2 ore)',[],'Rare veins in mountains and some caves; buy from smiths early on.'],
  ['Orichalcum Ore','Orichalcum Ingot (2 ore)',['dushnikh'],'Orc mines such as Dushnikh Mine.'],
  ['Quicksilver Ore','Quicksilver Ingot',['quicksilver'],'Dawnstar\'s Quicksilver Mine.'],
  ['Ebony Ore','Ebony Ingot (2 ore)',['gloombound','ravenmine'],'Gloombound Mine (Eastmarch) and Raven Rock Mine (Solstheim).'],
  ['Silver Ore','Silver Ingot (jewellery)',['cidhna','sanuarach'],'Markarth\'s Cidhna Mine and Karthwasten\'s Sanuarach Mine.'],
  ['Gold Ore','Gold Ingot (jewellery)',['kolskeggr'],'Kolskeggr Mine in the Reach.'],
  ['Stalhrim','Enchanted ice; needs A New Source of Stalhrim',['skaal'],'Deposits across Solstheim once the quest is done.'],
  ['Dwarven Metal','Smelt Dwemer scrap',['alftand','blackreach','mzinchaleft','irkngthand'],'Smelt bent scrap, gears and struts from any Dwemer ruin.']
].map(a=>({ n:a[0], gives:a[1], loc:a[2], d:a[3] }));

/* Ordinator perks confirmed from the mod's official Steam Workshop description
   (https://steamcommunity.com/sharedfiles/filedetails/?id=496978857), which shows two
   example perks per tree. [name, required skill, ranks, effect]. The full ~470-perk list is
   only on the Nexus page. */
SK.ordinatorPerks = {"Alchemy": [["Advanced Lab", 30, 1, "You may choose to upgrade one alchemy lab to an Advanced version for 2500 gold. Potions you mix are 25% stronger at an Advanced Lab."], ["Witchmaster", 80, 1, "When you use a beneficial potion or ingredient, 40% chance to receive a powerful side effect, randomly chosen from a range of 40 side effects."]], "Alteration": [["Vancian Magic", 40, 1, "You have no Magicka. Your first 50 spells cost no Magicka. Sleep to recharge half of your spell slots. Sleep at an inn or in a bed you own to recharge all of your spell slots."], ["Welloc's Dormant Arcana", 60, 1, "Choose a spell type (Armor, Cloak, Conjure Daedra, Conjure Undead, Invisibility) and 3 magic effects (Fortify, Regenerate, Waterwalking, ...). The chosen magic effects will activate when you are affected by the chosen spell type."]], "Archery": [["Ambush Predator", 70, 1, "After standing still for 6 seconds with a bow or crossbow out, it does 25% more damage until you move."], ["Hailstorm", 80, 1, "Attack 8% faster with bows and crossbows for 10 seconds after shooting a fully drawn bow or crossbow in combat. This effect stacks."]], "Block": [["Timed Block", 20, 2, "Within 1 second after raising your shield or weapon, block 30% more damage and briefly stagger an attacker within 8 feet."], ["Dragon Tail", 60, 1, "After a successful Timed Block, bashing the attacker within 5 seconds deals 100% more damage."]], "Conjuration": [["Bone Collector", 20, 1, "Find 11 types of bones on humanoid corpses. 4 Bone Altars are marked on the map. At a Bone Altar, convert 1 of each bone into a Skeleton Warrior."], ["Feed the Monster", 80, 1, "Able to feed Human Flesh to conjured or reanimated creatures, healing them and increasing Health, Magicka and Stamina by 200 points for 600 seconds. This effect stacks."]], "Destruction": [["Magnetize", 50, 1, "Shock spells have 15% chance to lift the target into the air for 2 seconds, preventing movement."], ["Burn the Past", 70, 1, "Fire spells burn corpses to cinders, creating a pyre that burns for 30 seconds. The burning ground deals 50 points of damage per second for 5 seconds on contact."]], "Enchanting": [["Gem Dust", 40, 1, "You may choose to destroy a Flawless Gem when you begin the enchanting process and sprinkle its dust on the Arcane Enchanter. New enchantments are 20% stronger when placed upon an item of the type corresponding to the gem."], ["Spellscribe", 40, 1, "Store a spell. Power attacks in combat cast the stored spell for free, with a cooldown based on your Enchanting skill."]], "Heavy Armor": [["Rallying Standard", 40, 1, "Once a day, place a banner that grants 100 armor rating and 25% melee damage to allies within 15 feet wearing all Heavy Armor and prevents them from fleeing."], ["Sovereign", 90, 1, "When struck by an attack, subsequent attacks are deflected if wearing all Heavy Armor. You take 50% reduced damage from attacks for 1 second."]], "Illusion": [["The Reaper Comes", 70, 1, "Activate any humanoid under the effect of a Calm spell to send a wraith to slay the target. 300 second cooldown."], ["Dream Geas", 90, 1, "Activate sleeping victims to send a dream that compels them to fight at your side until released. You can only have one Dream Thrall at a time."]], "Light Armor": [["One Step Ahead", 60, 1, "If wearing all Light Armor, jump to become ethereal for 1 second, causing all incoming attacks and spells to miss. 5 second cooldown."], ["Hissing Dragon", 70, 1, "Choose a damage type (fire, frost, shock, poison, disease or sun). Unarmed attacks unleash a shockwave that deals the chosen damage type to all targets in front of you."]], "Lockpicking": [["Bear Traps", 20, 1, "Able to pick up Bear Traps or create them at a Forge or Anvil, and drop them from your inventory to place them. The teeth of placed Bear Traps deal 2 points of damage per level of Lockpicking"], ["Hotwire", 50, 1, "Activate an automaton under Lockdown to lockpick its brain. Succeed within 15 seconds to hack the automaton, forcing it to follow you and fight for you."]], "One-Handed": [["Cross Cut", 50, 1, "Forwards power attacks with a sword cause your other power attacks to deal 40% more damage to the target for 4 seconds."], ["Toll the Bell", 60, 1, "Sideways power attacks with a mace deplete all of your Stamina on impact, dealing 1.5% more damage per point of Stamina depleted and doing a critical strike."]], "Pickpocket": [["Thief's Eye", 30, 1, "When you enter a major city, illuminates a random citizen on the streets for 300 seconds. If you interact with the target during this time, they will carry valuable items (based on your Pickpocket skill)."], ["Death's Emperor", 40, 2, "A cursed septim appears in your inventory. When someone else is in possession of the coin, you deal 100/200% more attack damage to them."]], "Restoration": [["False Light", 40, 1, "While in combat, you may cast targeted healing spells and effects on enemies to inflict damage equal to 80% of the heal amount."], ["Warrior's Flame", 50, 1, "While in combat, the Warrior's Flame periodically touches a random target within 100 feet, including you. Friendly targets are blessed, restoring 20 points of Magicka and Stamina for 5 seconds. Hostile targets are cursed, draining the same amount instead."]], "Smithing": [["Sandstone Sheath", 60, 1, "When you draw a weapon, it is automatically sharpened, granting 25% extra attack damage for 10 seconds."], ["Fuel the Inferno", 90, 1, "When activating an Advanced Grindstone or Advanced Workbench, you may choose to sacrifice a Dragon Soul to improve items by a further one tier during that session."]], "Sneak": [["Tripwire", 20, 1, "Grants the \"Tripwire\" power. At will, places a tripwire in front of you for 120 seconds. It snaps when tripped, knocking all targets hit by it to the floor."], ["Partystarter", 80, 1, "When you gain invisibility, places a barrel of flammable booze at your location. When you lose invisibility, it explodes, dealing fire damage equal to 150% of your Sneak skill level and staggering targets."]], "Speech": [["Windborne", 40, 1, "Shouting summons up a divine wind, granting 30% extra attack damage and 15% increased movement speed for 15 seconds. This effect stacks."], ["Irresistible Dance", 50, 1, "Can Perform in combat to force the two nearest enemy people within 50 feet to dance spellbound, preventing them from acting."]], "Two-Handed": [["The Pendulum", 60, 1, "Whenever a target is hit by two sideways power attacks with a warhammer within 10 seconds, the second hit knocks the target off their feet, dealing 75% more damage and a critical strike that does double critical damage."], ["Ram's Head", 80, 1, "Bashing with a battle axe to interrupt an attack before it hits allows you to follow up with a power attack within 2 seconds to knock them to the ground."]]};
