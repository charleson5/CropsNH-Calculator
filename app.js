// CropsNH Static Calculator — Exact TileEntityCropSticks & MutationLoader Rules
const TICK_RATE = 256;
const SEC_PER_TICK = 0.05;
const CYCLE_SECONDS = TICK_RATE * SEC_PER_TICK;

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const idiv = (a, b) => Math.trunc(a / b);

// Complete 179 CropsNH Registry: [name, tier, gp, baseDrop, soil, bed, req, prefs, drops]
const RAW_CROPS = [
  ["Acacia Bonsai",1,1600,1,"Dirt / Grass","None","",["Hot","Sparse","Savanna","Plains"],[["Acacia Sapling",1,30],["Acacia Wood",10,60]]],
  ["Andesite Lily",1,600,1,"Stone","None","Sub-soil: Andesite",[], [["Andesite",1,100]]],
  ["Basalt Lily",1,600,1,"Stone","None","Sub-soil: Basalt",[], [["Basalt",1,100]]],
  ["Berry",1,600,1,"Farmland","None","Light >= 9",["Lush","Forest","Plains"],[["Berry",2,100]]],
  ["Birch Bonsai",1,1600,1,"Dirt / Grass","None","",["Forest","Hills"],[["Birch Sapling",1,30],["Birch Wood",10,60]]],
  ["Black Granite Lily",1,600,1,"Stone","None","Sub-soil: Black Granite",[], [["Black Granite",1,100]]],
  ["Clay Lily",1,600,1,"Stone","None","Sub-soil: Clay",[], [["Clay",1,100]]],
  ["Dark Oak Bonsai",1,1600,1,"Dirt / Grass","None","",["Dense","Spooky","Forest"],[["Dark Oak Sapling",1,30],["Dark Oak Wood",10,60],["Apple",2,5]]],
  ["Deepslate Lily",1,600,1,"Stone","None","Sub-soil: Deepslate",[], [["Deepslate",1,100]]],
  ["Diorite Lily",1,600,1,"Stone","None","Sub-soil: Diorite",[], [["Diorite",1,100]]],
  ["End Stone Lily",1,600,1,"Stone","None","Sub-soil: End Stone",[], [["End Stone",1,100]]],
  ["Granite Lily",1,600,1,"Stone","None","Sub-soil: Granite",[], [["Granite",1,100]]],
  ["Jungle Bonsai",1,1600,1,"Dirt / Grass","None","",["Hot","Jungle","Wet","Dense"],[["Jungle Sapling",1,30],["Jungle Wood",10,60]]],
  ["Marble Lily",1,600,1,"Stone","None","Sub-soil: Marble",[], [["Marble",1,100]]],
  ["Nether Stone Lily",1,600,1,"Stone","None","Sub-soil: Netherrack",[], [["Netherrack",1,100]]],
  ["Oak Bonsai",1,1600,1,"Dirt / Grass","None","",["Plains","Forest","Hills"],[["Oak Sapling",1,30],["Oak Wood",10,60],["Apple",2,5]]],
  ["Potato",1,600,1,"Farmland","None","Light >= 9",["Plains","Hills"],[["Potato",1,100]]],
  ["Red Granite Lily",1,600,1,"Stone","None","Sub-soil: Red Granite",[], [["Red Granite",1,100]]],
  ["Rubber Bonsai",1,1600,1,"Dirt / Grass","None","",["Swamp","Forest","Wet"],[["Rubber Sapling",1,30],["Rubber Wood",10,60],["Sticky Resin",1,20]]],
  ["Sand Lily",1,600,1,"Stone","None","Sub-soil: Sand / Sandstone",[], [["Sand",1,100]]],
  ["Slimy Bonsai",1,1600,1,"Dirt / Grass","None","",["Slime","Swamp","Magical"],[["Slimy Sapling",1,30],["Congealed Slime",2,60],["Slimeball",2,35]]],
  ["Soul Sand Lily",1,600,1,"Stone","None","Sub-soil: Soul Sand",[], [["Soul Sand",1,100]]],
  ["Spruce Bonsai",1,1600,1,"Dirt / Grass","None","",["Forest","Coniferous","Mountain"],[["Spruce Sapling",1,30],["Spruce Wood",10,60]]],
  ["Stone Lily",1,600,1,"Stone","None","Sub-soil: Stone / Cobblestone",[], [["Stone Dust",1,100]]],
  ["Tuff Lily",1,600,1,"Stone","None","Sub-soil: Tuff",[], [["Tuff",1,100]]],
  ["Turnip",1,600,1,"Farmland","None","Light >= 9",["Plains","Forest"],[["Turnip",1,100]]],
  ["Wheat",1,600,1,"Farmland","None","Light >= 9",["Plains"],[["Wheat",1,100]]],
  ["Wild Carrot",1,600,1,"Farmland","None","Light >= 9",["Plains","Forest"],[["Wild Carrot",1,100]]],
  ["Allium",2,600,1,"Dirt / Grass","None","",["Swamp","Forest"],[["Allium",1,100]]],
  ["Azure Bluet",2,600,1,"Dirt / Grass","None","",["Plains"],[["Azure Bluet",1,100]]],
  ["Bamboo Chutes",2,1200,1,"Dirt / Grass","None","",["Jungle","Forest","Lush"],[["Bamboo",2,100]]],
  ["Barley",2,1200,1,"Farmland","None","Light >= 9",["Plains","Savanna"],[["Barley",1,100]]],
  ["Blackberry",2,1200,1,"Farmland","None","Light >= 9",["Forest","Hills"],[["Blackberry",2,100]]],
  ["Blue Orchid",2,600,1,"Dirt / Grass","None","",["Swamp"],[["Blue Orchid",1,100]]],
  ["Blueberry",2,1200,1,"Farmland","None","Light >= 9",["Forest","Coniferous"],[["Blueberry",2,100]]],
  ["Brown Mushroom",2,1200,1,"Mycelium / Dirt","None","Light <= 9",["Swamp","Mushroom"],[["Brown Mushroom",1,100]]],
  ["Cactus",2,1200,1,"Sand","None","",["Sandy","Hot","Dry"],[["Cactus",1,100]]],
  ["Carrot",2,1200,1,"Farmland","None","Light >= 9",["Plains","Forest"],[["Carrot",1,100]]],
  ["Cocoa",2,1200,1,"Farmland","None","Light >= 9",["Jungle","Hot","Wet"],[["Cocoa Beans",2,100]]],
  ["Dandelion",2,600,1,"Dirt / Grass","None","",["Plains","Forest"],[["Dandelion",1,100]]],
  ["Flowering Vine",2,1200,1,"Dirt / Grass","None","",["Jungle","Lush","Forest"],[["Flowering Vine",1,100]]],
  ["Hops",2,1200,1,"Farmland","None","Light >= 9",["Plains","Hills"],[["Hops",1,100]]],
  ["Ivy",2,1200,1,"Dirt / Grass","None","",["Forest","Jungle","Spooky"],[["Ivy",1,100]]],
  ["Maloberry",2,1200,1,"Farmland","None","Light >= 9",["Hills","Mountain"],[["Maloberry",2,100]]],
  ["Melon",2,1200,1,"Farmland","None","Light >= 9",["Jungle","Hot"],[["Melon Slice",3,100]]],
  ["Moss",2,1200,1,"Dirt / Grass","None","",["Swamp","Forest","Wet"],[["Moss",1,100]]],
  ["Orange Tulip",2,600,1,"Dirt / Grass","None","",["Plains","Forest"],[["Orange Tulip",1,100]]],
  ["Oxeye Daisy",2,600,1,"Dirt / Grass","None","",["Plains"],[["Oxeye Daisy",1,100]]],
  ["Pink Tulip",2,600,1,"Dirt / Grass","None","",["Plains","Forest"],[["Pink Tulip",1,100]]],
  ["Poppy",2,600,1,"Dirt / Grass","None","",["Plains","Forest"],[["Poppy",1,100]]],
  ["Pumpkin",2,1200,1,"Farmland","None","Light >= 9",["Plains","Forest"],[["Pumpkin",1,100]]],
  ["Raspberry",2,1200,1,"Farmland","None","Light >= 9",["Forest","Plains"],[["Raspberry",2,100]]],
  ["Red Mushroom",2,1200,1,"Mycelium / Dirt","None","Light <= 9",["Swamp","Mushroom"],[["Red Mushroom",1,100]]],
  ["Red Tulip",2,600,1,"Dirt / Grass","None","",["Plains","Forest"],[["Red Tulip",1,100]]],
  ["Saguaro Cactus",2,1200,1,"Sand","None","Light >= 9",["Sandy","Hot","Dry"],[["Saguaro Fruit",2,80],["Cactus",1,20]]],
  ["Sugar Cane",2,1200,1,"Dirt / Sand","None","",["River","Swamp","Wet"],[["Sugar Canes",1,100]]],
  ["Vine",2,1200,1,"Dirt / Grass","None","",["Jungle","Swamp","Forest"],[["Vines",1,100]]],
  ["Water Lily",2,1200,1,"Water / Dirt","None","",["Swamp","River","Water"],[["Lily Pad",1,100]]],
  ["White Tulip",2,600,1,"Dirt / Grass","None","",["Plains","Forest"],[["White Tulip",1,100]]],
  ["Belladonna",3,1800,1,"Farmland","None","",["Forest","Spooky"],[["Belladonna",1,100]]],
  ["Blue Glowshroom",3,1800,1,"Mycelium / Netherrack","None","Light <= 9",["Nether","Magical"],[["Blue Glowshroom",1,100]]],
  ["Chilly",3,1800,1,"Farmland","None","Light >= 9",["Hot","Dry","Savanna"],[["Chilly Pepper",1,100]]],
  ["Cotton",3,1800,1,"Farmland","None","",["Plains","Savanna"],[["Cotton",2,100]]],
  ["Cucumber",3,1800,1,"Farmland","None","Light >= 9",["Plains","River"],[["Cucumber",1,100]]],
  ["Dayflower",3,1800,1,"Farmland","None","",["Plains","Lush"],[["Blue Dye",1,100]]],
  ["Ember Moss",3,1800,1,"Dirt / Netherrack","None","",["Nether","Hot"],[["Ember Moss",1,100]]],
  ["Eyebulb",3,1800,1,"Netherrack / Soul Sand","None","",["Nether","Spooky"],[["Eyebulb",1,100]]],
  ["Flax",3,1800,1,"Farmland","None","",["Plains","Forest"],[["String",1,75],["Flax Seeds",1,25]]],
  ["Garlic",3,1800,1,"Farmland","None","",["Plains","Hills"],[["Garlic",1,100]]],
  ["Glint Weed",3,1800,1,"Dirt / Grass","None","",["Forest","Magical"],[["Glint Weed",1,100]]],
  ["Glowflower",3,1800,1,"Netherrack","None","",["Nether","Magical"],[["Glowstone Dust",1,100]]],
  ["Glowing Coral",3,1800,1,"Water / Sand","None","",["Ocean","River","Water"],[["Glowing Coral",1,100]]],
  ["Glowshroom",3,1800,1,"Mycelium / Netherrack","None","Light <= 9",["Nether","Mushroom"],[["Glowshroom",1,100]]],
  ["Grape",3,1800,1,"Farmland","None","Light >= 9",["Hills","Forest"],[["Grapes",2,100]]],
  ["Green Glowshroom",3,1800,1,"Mycelium / Netherrack","None","Light <= 9",["Nether","Magical"],[["Green Glowshroom",1,100]]],
  ["Hemp",3,1800,1,"Farmland","None","",["Plains","Jungle"],[["Hemp Fiber",2,100]]],
  ["Huckleberry",3,1800,1,"Farmland","None","Light >= 9",["Forest","Hills"],[["Huckleberry",2,100]]],
  ["Indigo",3,1800,1,"Farmland","None","",["Plains","Forest"],[["Indigo Blossom",1,100]]],
  ["Lemon",3,1800,1,"Farmland","None","Light >= 9",["Hot","Forest","Lush"],[["Lemon",1,100]]],
  ["Mandrake",3,1800,1,"Farmland","None","",["Forest","Spooky"],[["Mandrake Root",1,100]]],
  ["Nether Wart",3,1800,1,"Soul Sand","None","",["Nether"],[["Nether Wart",2,100]]],
  ["Onion",3,1800,1,"Farmland","None","Light >= 9",["Plains","Hills"],[["Onion",1,100]]],
  ["Purple Glowshroom",3,1800,1,"Mycelium / Netherrack","None","Light <= 9",["Nether","Magical"],[["Purple Glowshroom",1,100]]],
  ["Purple Tulip",3,1800,1,"Dirt / Grass","None","",["Forest","Magical"],[["Purple Dye",1,100]]],
  ["Snowbell",3,1800,1,"Farmland","None","",["Cold","Snowy"],[["Snowbell",1,100]]],
  ["Spanish Moss",3,1800,1,"Dirt / Grass","None","",["Swamp","Forest"],[["Spanish Moss",1,100]]],
  ["Sticky Cane",3,1800,1,"Farmland","None","",["Swamp","Jungle"],[["Sticky Resin",1,100]]],
  ["Strawberry",3,1800,1,"Farmland","None","Light >= 9",["Plains","Forest"],[["Strawberry",2,100]]],
  ["Sugar Beet",3,1800,1,"Farmland","None","Light >= 9",["Plains","Cold"],[["Sugar Beet",1,100]]],
  ["Tea",3,1800,1,"Farmland","None","Light >= 9",["Hills","Mountain","Lush"],[["Tea Leaf",2,100]]],
  ["Thronvine",3,1800,1,"Netherrack","None","",["Nether","Hot"],[["Thornvine",1,100]]],
  ["Tomato",3,1800,1,"Farmland","None","Light >= 9",["Plains","Hot"],[["Tomato",2,100]]],
  ["Water Artichoke",3,1800,1,"Water / Farmland","None","",["Swamp","River","Water"],[["Water Artichoke",1,100]]],
  ["Wolfsbane",3,1800,1,"Farmland","None","",["Forest","Spooky"],[["Wolfsbane",1,100]]],
  ["Blightberry",4,2400,1,"Netherrack / Soul Sand","None","",["Nether","Spooky"],[["Blightberry",1,100]]],
  ["Canola",4,2400,1,"Farmland","None","",["Plains","Hills"],[["Canola Seeds",2,100]]],
  ["Coffee",4,2400,1,"Farmland","None","Light >= 9",["Jungle","Mountain","Hot"],[["Coffee Beans",1,100]]],
  ["Corium",4,2400,1,"Mycelium / Dirt","None","",["Plains","Swamp"],[["Leather",1,100]]],
  ["Corpseplant",4,2400,1,"Farmland","None","",["Spooky","Swamp"],[["Rotten Flesh",1,70],["Bone",1,30]]],
  ["Duskberry",4,2400,1,"Netherrack / Soul Sand","None","",["Nether","Spooky"],[["Duskberry",1,100]]],
  ["Egg Plant",4,2400,1,"Farmland","None","",["Plains","Forest"],[["Egg",1,65],["Raw Chicken",1,25],["Feather",1,10]]],
  ["Fertilia",4,2400,1,"Farmland","None","",["Lush","Swamp"],[["Fertilizer",2,60],["Bonemeal",2,40]]],
  ["Goldfish",4,2400,1,"Farmland","None","",["River","Ocean","Water"],[["Raw Fish",1,100]]],
  ["Inkbloom",4,2400,1,"Farmland","None","",["Ocean","River","Water"],[["Ink Sac",1,100]]],
  ["Papyrus",4,2400,1,"Farmland","None","",["River","Sandy","Hot"],[["Paper",2,100]]],
  ["Salty Root",4,2400,1,"Farmland","None","",["Beach","Dry","Hot"],[["Salt",1,60],["Saltpeter Dust",1,40]]],
  ["Skyberry",4,2400,1,"Netherrack / Soul Sand","None","",["Nether","Mountain"],[["Skyberry",1,100]]],
  ["Slimeplant",4,2400,1,"Farmland","None","",["Swamp","Slime"],[["Slimeball",1,100]]],
  ["Spidernip",4,2400,1,"Farmland","None","",["Spooky","Forest"],[["String",1,60],["Spider Eye",1,30],["Cobweb",1,10]]],
  ["Stingberry",4,2400,1,"Netherrack / Soul Sand","None","",["Nether","Hot"],[["Stingberry",1,100]]],
  ["Torchberry",4,2400,1,"Dirt / Grass","None","",["Forest","Spooky","Magical"],[["Torchberry",1,100]]],
  ["Zomplant",4,2400,1,"Farmland","None","",["Spooky","Swamp"],[["Rotten Flesh",1,100]]],
  ["Aluminium Oreberry",5,6000,1,"Stone","None","Sub-soil: Aluminium Ore",[], [["Aluminium Nugget",1,100]]],
  ["Ardite Oreberry",5,6000,1,"Stone","None","Sub-soil: Ardite Ore",[], [["Ardite Nugget",1,100]]],
  ["Cassitine",5,3000,1,"Farmland","None","Sub-soil: Tin Ore",["Hills","Mountain"],[["Tiny Pile of Tin Dust",1,100]]],
  ["Cinderpearl",5,3000,1,"Sand / Netherrack","None","",["Hot","Sandy","Magical"],[["Blaze Powder",1,100]]],
  ["Cobalt Oreberry",5,6000,1,"Stone","None","Sub-soil: Cobalt Ore",[], [["Cobalt Nugget",1,100]]],
  ["Copper Oreberry",5,6000,1,"Stone","None","Sub-soil: Copper Ore",[], [["Copper Nugget",1,100]]],
  ["Creeperweed",5,3000,1,"Farmland","None","",["Spooky","Hills"],[["Gunpowder",1,100]]],
  ["Essence Berry",5,6000,1,"Stone","None","",["Magical","Spooky"],[["Concentrated Essence Berry",1,100]]],
  ["Gold Oreberry",5,6000,1,"Stone","None","Sub-soil: Gold Ore",[], [["Gold Nugget",1,100]]],
  ["Iron Oreberry",5,6000,1,"Stone","None","Sub-soil: Iron Ore",[], [["Iron Nugget",1,100]]],
  ["Knightly Oreberry",5,6000,1,"Stone","None","Sub-soil: Knightmetal Block",["Forest","Spooky"],[["Knightmetal Nugget",1,100]]],
  ["Liveroot",5,3000,1,"Dirt / Grass","None","",["Forest","Magical"],[["Live Root",1,100]]],
  ["Malaxia",5,3000,1,"Farmland","None","Sub-soil: Copper Ore",["Hills","Mountain"],[["Tiny Pile of Copper Dust",1,100]]],
  ["Mana Bean",5,3000,1,"Wood / Dirt","None","",["Magical","Forest"],[["Mana Bean",1,100]]],
  ["Meatrose",5,3000,1,"Farmland","None","",["Plains","Lush"],[["Raw Beef",1,25],["Raw Porkchop",1,25],["Raw Chicken",1,25],["Raw Fish",1,25]]],
  ["Plumbshade",5,3000,1,"Farmland","None","Sub-soil: Lead Ore",["Hills","Spooky"],[["Tiny Pile of Lead Dust",1,100]]],
  ["Shimmerleaf",5,3000,1,"Dirt / Grass","None","",["Magical","Forest"],[["Quicksilver Drop",1,100]]],
  ["Silviscus",5,3000,1,"Farmland","None","Sub-soil: Silver Ore",["Mountain","Cold"],[["Tiny Pile of Silver Dust",1,100]]],
  ["Thauminite Oreberry",5,6000,1,"Stone","None","Sub-soil: Thauminite Block",["Magical"],[["Thauminite Nugget",1,100]]],
  ["Thaumium Oreberry",5,6000,1,"Stone","None","Sub-soil: Thaumium Block",["Magical"],[["Thaumium Nugget",1,100]]],
  ["Tin Oreberry",5,6000,1,"Stone","None","Sub-soil: Tin Ore",[], [["Tin Nugget",1,100]]],
  ["Void Metal Oreberry",5,6000,1,"Stone","None","Sub-soil: Void Metal Block",["Magical","End"],[["Void Metal Nugget",1,100]]],
  ["Argentia",6,3600,1,"Farmland","None","Sub-soil: Silver Ore",["Mountain","Cold"],[["Tiny Pile of Silver Dust",1,100]]],
  ["Auronia",6,3600,1,"Farmland","None","Sub-soil: Gold Ore",["Mountain","Hot"],[["Tiny Pile of Gold Dust",1,100]]],
  ["Bauxia",6,3600,1,"Farmland","None","Sub-soil: Bauxite / Aluminium Ore",["Jungle","Hot"],[["Tiny Pile of Aluminium Dust",1,100]]],
  ["Blazereed",6,3600,1,"Netherrack","None","",["Nether","Hot"],[["Blaze Powder",1,70],["Blaze Rod",1,30]]],
  ["Coppon",6,3600,1,"Farmland","None","Sub-soil: Copper Ore",["Hills","Plains"],[["Tiny Pile of Copper Dust",1,100]]],
  ["Ferrofern",6,3600,1,"Farmland","None","Sub-soil: Iron Ore",["Hills","Mountain"],[["Tiny Pile of Iron Dust",1,100]]],
  ["Galvania",6,3600,1,"Farmland","None","Sub-soil: Zinc Ore",["Hills","Savanna"],[["Tiny Pile of Zinc Dust",1,100]]],
  ["Lazulia",6,3600,1,"Farmland","None","Sub-soil: Lapis Ore",["Ocean","Water"],[["Lapis Lazuli",1,100]]],
  ["Milk Wart",6,3600,1,"Farmland","None","",["Plains","Lush"],[["Milk Wart",1,100]]],
  ["Necrobloom",6,3600,1,"Farmland","None","",["Spooky","Swamp"],[["Poisonous Potato",1,50],["Bone",1,50]]],
  ["Nickelback",6,3600,1,"Farmland","None","Sub-soil: Nickel Ore",["Mountain","Hills"],[["Tiny Pile of Nickel Dust",1,100]]],
  ["Plumbilia",6,3600,1,"Farmland","None","Sub-soil: Lead Ore",["Hills","Spooky"],[["Tiny Pile of Lead Dust",1,100]]],
  ["Pyrolusium",6,3600,1,"Farmland","None","Sub-soil: Manganese Ore",["Hot","Mountain"],[["Tiny Pile of Manganese Dust",1,100]]],
  ["Redstraw",6,3600,1,"Farmland","None","Sub-soil: Redstone Ore",["Plains","Hot"],[["Redstone",1,100]]],
  ["Steeleafranks",6,3600,1,"Farmland","None","Sub-soil: Steeleaf Block",["Forest","Magical"],[["Steeleaf",1,100]]],
  ["Tearstalks",6,3600,1,"Soul Sand","None","",["Nether","Spooky"],[["Ghast Tear",1,100]]],
  ["Thiosulfine",6,3600,1,"Farmland","None","Sub-soil: Sulfur Ore",["Nether","Hot"],[["Sulfur Dust",1,100]]],
  ["Tine",6,3600,1,"Farmland","None","Sub-soil: Tin Ore",["Hills","Coniferous"],[["Tiny Pile of Tin Dust",1,100]]],
  ["Trollplant",6,4800,0.74,"Brick","None","",["Spooky","Swamp"],[["Plutonium 241 Dust",1,12.5],["Scrap",1,12.5],["Plantball",1,12.5],["Spinel",1,62.5]]],
  ["Withereed",6,3600,1,"Soul Sand","None","Sub-soil: Coal Ore",["Nether","Spooky"],[["Coal Dust",1,60],["Coal",1,30],["Wither Skeleton Skull",1,2]]],
  ["Evil Ore",7,4200,1,"Netherrack","None","",["Nether","Hot"],[["Nether Quartz",1,70],["Certus Quartz Dust",1,30]]],
  ["Glowheat",7,4200,1,"Farmland","None","",["Nether","Magical"],[["Glowstone Dust",1,100]]],
  ["Micadia",7,4200,1,"Farmland","None","Sub-soil: Mica Ore",["Mountain","Hills"],[["Mica",1,100]]],
  ["Oil Berry",7,4200,1,"Farmland","None","",["Sandy","Swamp","Ocean"],[["Oil Berry",1,100]]],
  ["Bobs-Yer-Uncle-Ranks",8,4800,1,"Farmland","None","Sub-soil: Emerald Ore",["Mountain","Hills"],[["Emerald",1,50],["Tiny Pile of Beryllium Dust",1,50]]],
  ["Diareed",8,4800,1,"Farmland","None","Sub-soil: Diamond Ore",["Mountain","Hills"],[["Diamond Dust",1,75],["Diamond",1,25]]],
  ["Enderbloom",8,4800,1,"End Stone","None","",["End","Magical"],[["Ender Pearl Dust",1,75],["Ender Pearl",1,25]]],
  ["Garnydinia",8,4800,1,"Farmland","None","Sub-soil: Garnet Sand / Ore",["Mountain","Savanna"],[["Red Garnet Dust",1,50],["Yellow Garnet Dust",1,50]]],
  ["Olivia",8,4800,1,"Farmland","None","Sub-soil: Olivine Ore",["Mountain","End"],[["Olivine Dust",1,75],["Olivine",1,25]]],
  ["Rubyne",8,1200,1,"Stone","None","Sub-soil: Ruby Ore / Ruby Block",["Mountain","River","Cold"],[["Ruby Dust",1,75],["Ruby",1,25]]],
  ["Sapphirum",8,4800,1,"Farmland","None","Sub-soil: Sapphire Ore",["Ocean","Mountain"],[["Sapphire Dust",1,75],["Sapphire",1,25]]],
  ["Titania",8,4800,1,"Farmland","None","Sub-soil: Titanium / Ilmenite Ore",["Mountain","Hot"],[["Tiny Pile of Titanium Dust",1,100]]],
  ["Platina",9,5400,1,"Farmland","None","Sub-soil: Platinum Ore",["Mountain","Hot"],[["Tiny Pile of Platinum Dust",1,100]]],
  ["Reactoria",9,5400,1,"Farmland","None","Sub-soil: Uranium / Pitchblende Ore",["Mountain","Spooky"],[["Tiny Pile of Uranium 238 Dust",1,100]]],
  ["Scheelinium",9,5400,1,"Farmland","None","Sub-soil: Tungstate / Scheelite Ore",["Mountain","End"],[["Tiny Pile of Tungsten Dust",1,100]]],
  ["God of Thunder",10,6000,1,"Farmland","None","Sub-soil: Thorium Ore",["Mountain","Storm"],[["Tiny Pile of Thorium Dust",1,100]]],
  ["Iridine",10,6000,1,"Farmland","None","Sub-soil: Iridium Ore",["Mountain","End"],[["Tiny Pile of Iridium Dust",1,100]]],
  ["Magical Nightshade",10,6000,1,"Farmland","None","",["Magical","Spooky"],[["Ichorium Nugget",1,20],["Salis Mundus",1,80]]],
  ["Osmianth",10,6000,1,"Farmland","None","Sub-soil: Osmium Ore",["Mountain","End"],[["Tiny Pile of Osmium Dust",1,100]]],
  ["Space Flower",11,6600,1,"End Stone","None","",["End","Cold"],[["Space Flower",1,100]]],
  ["Star Wart",12,7200,1,"Soul Sand","None","Sub-soil: Nether Star Block",["Nether","End"],[["Tiny Pile of Nether Star Dust",1,100]]],
  ["Transformium",12,7200,1,"Farmland","None","",["Magical","End"],[["UUM Berry",1,100]]],
  ["Stargatium",13,7800,1,"End Stone","None","Sub-soil: Naquadah Ore",["End","Mountain"],[["Tiny Pile of Naquadah Dust",1,100]]],
  ["Primordial Berry",16,9600,1,"Farmland","None","Plant Primordial Pearl directly",["Magical"],[["Primordial Berry",1,100]]]
];

// Exact MutationLoader.java recipes, pools & Crop Breeder voltage tiers
const BREEDING_DATA = {
  "Oak Bonsai": { parents: ["Wheat", "Brown Mushroom"], pools: ["brown", "tree", "leafy", "wooden", "edible"] },
  "Birch Bonsai": { parents: ["Oak Bonsai", "Sugar Cane"], pools: ["white", "tree", "leafy", "wooden"] },
  "Spruce Bonsai": { parents: ["Oak Bonsai", "Pumpkin"], pools: ["brown", "tree", "wooden"] },
  "Dark Oak Bonsai": { parents: ["Spruce Bonsai", "Oak Bonsai"], pools: ["brown", "tree", "leafy", "dark", "wooden", "edible"] },
  "Acacia Bonsai": { parents: ["Oak Bonsai", "Cactus"], pools: ["orange", "tree", "leafy", "wooden"] },
  "Jungle Bonsai": { parents: ["Oak Bonsai", "Vine"], pools: ["brown", "tree", "leafy", "wooden"] },
  "Rubber Bonsai": { parents: ["Jungle Bonsai", "Spruce Bonsai"], pools: ["brown", "tree", "wooden", "sticky"] },
  "Slimy Bonsai": { parents: ["Slimeplant", "Jungle Bonsai", "Rubber Bonsai"], machineOnly: true, voltage: "LV", eut: 30, dur: 20, pools: [] },

  "Bamboo Chutes": { parents: ["Jungle Bonsai", "Vine"], pools: ["green", "stem", "danger", "leafy"] },
  "Eyebulb": { parents: ["Nether Stone Lily", "Red Tulip"], pools: ["red", "nether", "evil", "tendrilly"] },
  "Flowering Vine": { parents: ["Oxeye Daisy", "Ivy"], pools: ["green", "flower", "tendrilly", "climbable"] },
  "Glowflower": { parents: ["Nether Stone Lily", "Dandelion"], pools: ["blue", "nether", "emissive", "shiny", "ingredient"] },
  "Glowing Coral": { parents: ["Glowflower", "Water Lily"], pools: ["purple", "water", "emissive", "shiny", "ingredient"] },
  "Glowshroom": { parents: ["Blue Glowshroom", "Green Glowshroom", "Purple Glowshroom"], pools: ["green", "nether", "mushroom", "emissive", "ingredient"] },
  "Ivy": { parents: ["Vine", "Spruce Bonsai"], pools: ["green", "flower", "tendrilly", "danger", "poison", "climbable"] },
  "Moss": { parents: ["Ivy", "Flowering Vine"], pools: ["green", "twilightForest", "climbable", "tendrilly"] },

  "Fertilia": { parents: ["Corium", "Corpseplant"], pools: ["brown", "mushroom", "healing"] },
  "Flax": { parents: ["Wheat", "Azure Bluet"], pools: ["blue", "wheat", "addictive", "silk"] },
  "Hemp": { parents: ["Flax", "Papyrus"], pools: ["green", "stem", "addictive", "silk"] },

  "Berry": { parents: ["Poppy", "Blackberry"], pools: ["red", "berry", "bush", "edible"] },
  "Turnip": { parents: ["Potato", "Berry"], pools: ["purple", "root", "edible"] },
  "Wild Carrot": { parents: ["Carrot", "Berry"], pools: ["white", "root", "edible"] },
  "Barley": { parents: ["Bamboo Chutes", "Wheat"], pools: ["green", "wheat", "edible"] },
  "Blueberry": { parents: ["Azure Bluet", "Oak Bonsai"], pools: ["blue", "berry", "bush", "edible"] },
  "Maloberry": { parents: ["Orange Tulip", "Blueberry"], pools: ["yellow", "berry", "bush", "edible"] },
  "Raspberry": { parents: ["Red Tulip", "Oxeye Daisy"], pools: ["red", "berry", "bush", "edible"] },
  "Saguaro Cactus": { parents: ["Cactus", "Sand Lily"], pools: ["green", "cactus", "danger", "edible"] },
  "Blackberry": { parents: ["Strawberry", "Blueberry"], pools: ["black", "berry", "bush", "edible"] },
  "Chilly": { parents: ["Cactus", "Cocoa"], pools: ["red", "fire", "edible"] },
  "Coffee": { parents: ["Cocoa", "Acacia Bonsai"], pools: ["brown", "bean", "leafy", "addictive", "edible"] },
  "Cucumber": { parents: ["Melon", "Carrot"], pools: ["green", "tendrilly", "edible"] },
  "Grape": { parents: ["Blueberry", "Blackberry"], pools: ["purple", "climbable", "leafy", "tendrilly", "edible"] },
  "Hops": { parents: ["Hemp", "Dandelion"], pools: ["green", "wheat", "edible"] },
  "Huckleberry": { parents: ["Blackberry", "Grape"], pools: ["purple", "bush", "leafy", "berry", "edible"] },
  "Lemon": { parents: ["Oak Bonsai", "Acacia Bonsai"], pools: ["yellow", "tree", "leafy", "edible"] },
  "Onion": { parents: ["Allium", "Carrot"], pools: ["brown", "root", "edible"] },
  "Strawberry": { parents: ["Wheat", "Raspberry"], pools: ["red", "berry", "bush", "edible"] },
  "Sugar Beet": { parents: ["Sugar Cane", "Allium"], pools: ["white", "root", "addictive", "edible", "ingredient"] },
  "Tea": { parents: ["Blueberry", "Jungle Bonsai"], pools: ["green", "leafy", "edible"] },
  "Tomato": { parents: ["Onion", "Red Tulip"], pools: ["red", "tendrilly", "leafy", "edible"] },

  "Dayflower": { parents: ["Azure Bluet", "Blue Orchid"], pools: ["blue", "flower", "addictive"] },
  "Malaxia": { parents: ["Orange Tulip", "Pumpkin", "Stone Lily"], pools: ["orange", "bush", "leafy", "metal", "copper"] },
  "Plumbshade": { parents: ["Azure Bluet", "Malaxia", "Black Granite Lily"], pools: ["purple", "bush", "dense", "leafy", "metal", "lead"] },
  "Silviscus": { parents: ["Cassitine", "Malaxia", "Marble Lily"], pools: ["white", "bush", "leafy", "metal", "silver"] },
  "Cassitine": { parents: ["Malaxia", "Stone Lily", "Marble Lily"], pools: ["gray", "bush", "leafy", "metal", "shiny", "tin"] },
  "Sticky Cane": { parents: ["Jungle Bonsai", "Sugar Cane"], pools: ["green", "reed", "sticky"] },
  "Purple Tulip": { parents: ["Red Tulip", "Blue Orchid"], pools: ["purple", "flower", "tulip"] },
  "Necrobloom": { parents: ["Spidernip", "Purple Tulip"], pools: ["purple", "flower", "poison", "danger"] },
  "Argentia": { parents: ["Plumbilia", "Tine"], pools: ["white", "metal", "shiny", "tendrilly", "silver"] },
  "Auronia": { parents: ["Plumbilia", "Coppon"], pools: ["yellow", "dense", "metal", "tendrilly", "gold"] },
  "Bauxia": { parents: ["Galvania", "Nickelback"], machineOnly: true, voltage: "MV", eut: 120, dur: 26, pools: [] },
  "Bobs-Yer-Uncle-Ranks": { parents: ["Diareed", "Olivia"], pools: ["green", "berry", "crystal", "shiny", "tendrilly"] },
  "Canola": { parents: ["Oxeye Daisy", "Wheat"], pools: ["yellow", "wheat", "edible", "oil"] },
  "Coppon": { parents: ["Stone Lily", "Nether Stone Lily"], pools: ["orange", "bush", "metal", "shiny", "cotton", "copper"] },
  "Diareed": { parents: ["Withereed", "Evil Ore"], pools: ["blue", "reed", "crystal", "fire", "shiny", "coal"] },
  "Evil Ore": { parents: ["Nether Stone Lily", "Soul Sand Lily"], pools: ["white", "nether", "crystal", "evil", "fire"] },
  "Ferrofern": { parents: ["Stone Lily", "Black Granite Lily"], pools: ["gray", "metal", "tendrilly", "iron"] },
  "Galvania": { parents: ["Tine", "Ferrofern"], pools: ["white", "bush", "metal"] },
  "Thiosulfine": { parents: ["Galvania", "Plumbilia"], pools: ["yellow", "flower", "danger", "sulfur"] },
  "Garnydinia": { parents: ["Diareed", "Redstraw"], machineOnly: true, voltage: "HV", eut: 480, dur: 33.8, pools: [] },
  "Glowheat": { parents: ["Glowflower", "Wheat"], pools: ["yellow", "nether", "wheat", "emissive", "shiny", "crystal", "ingredient"] },
  "God of Thunder": { parents: ["Bobs-Yer-Uncle-Ranks", "Withereed"], machineOnly: true, voltage: "HV", eut: 480, dur: 33.8, pools: [] },
  "Indigo": { parents: ["Dayflower", "Blue Orchid"], pools: ["blue", "flower"] },
  "Iridine": { parents: ["Scheelinium", "Platina"], machineOnly: true, voltage: "EV", eut: 1920, dur: 43.9, pools: [] },
  "Lazulia": { parents: ["Stone Lily", "Indigo"], pools: ["blue", "crystal", "shiny", "healing"] },
  "Liveroot": { parents: ["Torchberry", "Dark Oak Bonsai"], pools: ["brown", "twilightForest", "root", "tendrilly", "wood"] },
  "Magical Nightshade": { parents: ["Primordial Berry", "Mana Bean", "Cinderpearl", "Shimmerleaf"], machineOnly: true, voltage: "IV", eut: 7680, dur: 57.1, pools: [] },
  "Micadia": { parents: ["Tine", "Bauxia"], machineOnly: true, voltage: "MV", eut: 120, dur: 26, pools: [] },
  "Milk Wart": { parents: ["Corium", "Nether Wart"], pools: ["white", "edible", "cow", "healing"] },
  "Nickelback": { parents: ["Ferrofern", "Coppon"], pools: ["gray", "metal", "fire"] },
  "Oil Berry": { parents: ["Soul Sand Lily", "Withereed"], machineOnly: true, voltage: "HV", eut: 480, dur: 33.8, pools: [] },
  "Olivia": { parents: ["End Stone Lily", "Evil Ore"], machineOnly: true, voltage: "MV", eut: 120, dur: 26, pools: [] },
  "Osmianth": { parents: ["Platina", "Scheelinium"], machineOnly: true, voltage: "EV", eut: 1920, dur: 43.9, pools: [] },
  "Papyrus": { parents: ["Corium", "Birch Bonsai"], pools: ["white", "stem"] },
  "Platina": { parents: ["Diareed", "Rubyne"], machineOnly: true, voltage: "HV", eut: 480, dur: 33.8, pools: [] },
  "Plumbilia": { parents: ["Coppon", "Withereed"], pools: ["purple", "metal", "lead", "dense", "tendrilly"] },
  "Pyrolusium": { parents: ["Nickelback", "Bauxia"], pools: ["red", "metal", "bush"] },
  "Reactoria": { parents: ["Titania", "God of Thunder"], machineOnly: true, voltage: "EV", eut: 1920, dur: 43.9, pools: [] },
  "Redstraw": { parents: ["Nether Stone Lily", "Wheat"], pools: ["red", "stone", "wheat", "emissive", "ingredient"] },
  "Rubyne": { parents: ["Redstraw", "Diareed"], voltage: "MV", eut: 120, dur: 26, pools: ["red", "crystal", "shiny"] },
  "Salty Root": { parents: ["Sugar Beet", "Canola"], pools: ["gray", "root", "saltpeter"] },
  "Sapphirum": { parents: ["Evil Ore", "Lazulia"], pools: ["blue", "crystal", "shiny"] },
  "Scheelinium": { parents: ["Titania", "Pyrolusium", "End Stone Lily"], machineOnly: true, voltage: "HV", eut: 480, dur: 33.8, pools: [] },
  "Space Flower": { parents: ["End Stone Lily", "Titania"], machineOnly: true, voltage: "EV", eut: 1920, dur: 43.9, pools: [] },
  "Stargatium": { parents: ["Iridine", "Trollplant"], machineOnly: true, voltage: "LuV", eut: 30720, dur: 74.3, pools: [] },
  "Star Wart": { parents: ["Withereed", "Titania", "God of Thunder"], machineOnly: true, voltage: "EV", eut: 1920, dur: 43.9, pools: [] },
  "Steeleafranks": { parents: ["Torchberry", "Knightly Oreberry"], pools: ["green", "twilightForest", "metal", "tendrilly", "iron"] },
  "Tine": { parents: ["Stone Lily", "Spruce Bonsai"], pools: ["gray", "stem", "metal", "shiny", "wood", "tin"] },
  "Titania": { parents: ["Bauxia", "Redstraw"], machineOnly: true, voltage: "MV", eut: 120, dur: 26, pools: [] },
  "Transformium": { parents: ["Trollplant", "Bauxia", "Titania"], machineOnly: true, voltage: "IV", eut: 7680, dur: 57.1, pools: [] },
  "Trollplant": { parents: ["Goldfish", "Reactoria", "Fertilia"], machineOnly: true, voltage: "EV", eut: 1920, dur: 43.9, catalysts: ["1x Small Plutonium 241 Dust", "64x Red Alloy Stick", "5x Bricks"], pools: [] },
  "Withereed": { parents: ["Basalt Lily", "Black Granite Lily"], pools: ["black", "reed", "fire", "undead", "coal", "sulfur"] },

  "Inkbloom": { parents: ["Blackberry", "Goldfish"], pools: ["black", "flower", "water"] },
  "Blazereed": { parents: ["Sugar Cane", "Cinderpearl"], pools: ["orange", "nether", "reed", "fire", "evil", "blaze", "ingredient", "sulfur"] },
  "Corium": { parents: ["Wheat", "Cocoa"], pools: ["brown", "mushroom", "cow"] },
  "Corpseplant": { parents: ["Zomplant", "Eyebulb"], pools: ["brown", "bush", "evil", "poison", "undead", "addictive", "edible"] },
  "Creeperweed": { parents: ["Nether Stone Lily", "Withereed", "Salty Root"], pools: ["green", "evil", "fire", "tendrilly", "sulfur", "saltpeter", "coal", "ingredient"] },
  "Egg Plant": { parents: ["Corium", "Oxeye Daisy"], pools: ["white", "mushroom", "addictive", "chicken", "edible"] },
  "Enderbloom": { parents: ["End Stone Lily", "Creeperweed"], pools: ["black", "flower", "void", "alien", "magic"] },
  "Goldfish": { parents: ["Water Lily", "Water Artichoke", "Mandrake"], pools: ["orange", "nether", "stem", "danger", "water", "addictive", "edible", "fish"] },
  "Meatrose": { parents: ["Goldfish", "Egg Plant", "Corium"], pools: ["red", "flower", "chicken", "cow", "edible", "fish"] },
  "Slimeplant": { parents: ["Blue Orchid", "Clay Lily"], pools: ["green", "tree", "evil", "leafy", "sticky", "ingredient"] },
  "Spidernip": { parents: ["Flax", "Hemp", "Zomplant"], pools: ["white", "evil", "poison", "addictive", "edible", "ingredient", "silk"] },
  "Tearstalks": { parents: ["Goldfish", "Soul Sand Lily", "Nether Stone Lily"], pools: ["white", "nether", "stem", "evil", "healing", "ingredient"] },
  "Zomplant": { parents: ["Withereed", "Eyebulb"], pools: ["brown", "evil", "poison", "undead", "edible"] },

  "Blightberry": { parents: ["Maloberry", "Raspberry"], pools: ["green", "nether", "berry", "bush", "danger", "poison", "addictive", "edible", "healing", "ingredient"] },
  "Duskberry": { parents: ["Inkbloom", "Blackberry"], pools: ["gray", "nether", "berry", "bush", "danger", "poison", "addictive", "edible", "ingredient"] },
  "Skyberry": { parents: ["Dayflower", "Blueberry"], pools: ["blue", "nether", "berry", "bush", "danger", "poison", "addictive", "edible", "ingredient"] },
  "Stingberry": { parents: ["Thronvine", "Saguaro Cactus"], pools: ["brown", "nether", "berry", "bush", "danger", "poison", "addictive", "edible", "ingredient"] },
  "Cotton": { parents: ["Flax", "Hemp"], pools: ["white", "tendrilly", "cotton", "silk"] },
  "Thronvine": { parents: ["Vine", "Cactus"], pools: ["yellow", "nether", "climbable", "danger", "emissive", "tendrilly"] },
  "Blue Glowshroom": { parents: ["Blue Orchid", "Glowflower"], pools: ["blue", "nether", "mushroom", "emissive", "edible", "ingredient"] },
  "Green Glowshroom": { parents: ["Cactus", "Glowflower"], pools: ["green", "nether", "mushroom", "emissive", "edible", "ingredient"] },
  "Purple Glowshroom": { parents: ["Indigo", "Glowflower"], pools: ["purple", "nether", "mushroom", "emissive", "edible", "ingredient"] },

  "Aluminium Oreberry": { parents: ["Gold Oreberry", "Essence Berry"], pools: ["white", "oreBerry", "danger", "metal"] },
  "Copper Oreberry": { parents: ["Malaxia", "Berry", "Stone Lily"], pools: ["orange", "oreBerry", "danger", "metal", "shiny", "copper"] },
  "Essence Berry": { parents: ["Creeperweed", "Zomplant", "Spidernip", "Tearstalks"], pools: ["green", "oreBerry", "danger", "undead", "edible"] },
  "Gold Oreberry": { parents: ["Copper Oreberry", "Iron Oreberry", "Tin Oreberry"], pools: ["yellow", "oreBerry", "dense", "danger", "metal", "gold"] },
  "Iron Oreberry": { parents: ["Tin Oreberry", "Stone Lily"], pools: ["gray", "oreBerry", "danger", "metal", "iron"] },
  "Tin Oreberry": { parents: ["Cassitine", "Berry", "Stone Lily"], pools: ["white", "oreBerry", "danger", "metal", "shiny", "tin"] },
  "Ardite Oreberry": { parents: ["Nether Stone Lily", "Coppon", "Copper Oreberry", "Malaxia"], pools: ["orange", "oreBerry", "danger", "metal"] },
  "Cobalt Oreberry": { parents: ["Nether Stone Lily", "Ardite Oreberry", "Lazulia", "Gold Oreberry"], pools: ["blue", "nether", "oreBerry", "danger", "metal"] },
  "Thaumium Oreberry": { parents: ["Stone Lily", "Gold Oreberry"], pools: ["purple", "oreBerry", "danger", "magic", "metal", "void"] },
  "Void Metal Oreberry": { parents: ["Thaumium Oreberry", "Gold Oreberry"], pools: ["black", "oreBerry", "danger", "magic", "metal", "void"] },
  "Thauminite Oreberry": { parents: ["Thaumium Oreberry", "Mana Bean"], pools: ["blue", "oreBerry", "danger", "magic", "metal", "void"] },
  "Knightly Oreberry": { parents: ["Iron Oreberry", "Torchberry", "Dark Oak Bonsai"], pools: ["gray", "twilightForest", "oreBerry", "danger", "metal"] },

  "Andesite Lily": { parents: ["Stone Lily", "Clay Lily"], pools: ["gray", "stone"] },
  "Diorite Lily": { parents: ["Stone Lily", "Marble Lily"], pools: ["white", "stone"] },
  "Granite Lily": { parents: ["Black Granite Lily", "Red Granite Lily"], pools: ["red", "stone"] },
  "Tuff Lily": { parents: ["Black Granite Lily", "Andesite Lily"], pools: ["gray", "dark", "stone"] },
  "Deepslate Lily": { parents: ["Tuff Lily", "Black Granite Lily"], pools: ["black", "dark", "dense", "stone"] },
  "Basalt Lily": { parents: ["Stone Lily", "Inkbloom"], pools: ["black", "dark", "stone"] },
  "Black Granite Lily": { parents: ["Stone Lily", "Basalt Lily"], pools: ["black", "dark", "stone"] },
  "Clay Lily": { parents: ["Stone Lily", "Water Lily"], pools: ["gray", "water", "stone"] },
  "End Stone Lily": { parents: ["Stone Lily", "Enderbloom"], pools: ["yellow", "alien", "stone"] },
  "Marble Lily": { parents: ["Stone Lily", "Oxeye Daisy"], pools: ["white", "stone"] },
  "Nether Stone Lily": { parents: ["Stone Lily", "Nether Wart"], pools: ["red", "nether", "stone"] },
  "Red Granite Lily": { parents: ["Stone Lily", "Poppy"], pools: ["red", "stone"] },
  "Sand Lily": { parents: ["Stone Lily", "Cactus"], pools: ["yellow", "stone"] },
  "Soul Sand Lily": { parents: ["Nether Stone Lily", "Sand Lily"], pools: ["brown", "nether", "danger", "stone", "oil"] },
  "Stone Lily": { parents: ["Vine", "Pumpkin"], pools: ["gray", "stone"] },

  "Cinderpearl": { parents: ["Ember Moss", "Glint Weed"], pools: ["orange", "magic", "blaze"] },
  "Mana Bean": { parents: ["Cocoa", "Cinderpearl", "Shimmerleaf"], pools: ["brown", "bean", "magic"] },
  "Shimmerleaf": { parents: ["White Tulip", "Redstraw"], pools: ["gray", "emissive", "magic", "poison", "silver"] },
  "Primordial Berry": { parents: [], note: "Cannot be bred — plant a Primordial Pearl directly on crop sticks.", pools: [] },
  "Torchberry": { parents: ["Glowflower", "Berry"], pools: ["yellow", "twilightForest", "berry", "emissive"] },

  "Cocoa": { parents: ["Melon", "Jungle Bonsai"], pools: ["brown", "bean", "tree", "leafy", "addictive", "edible"] },
  "Melon": { parents: ["Pumpkin", "Jungle Bonsai"], pools: ["green", "stem", "edible", "healing", "ingredient"] },
  "Pumpkin": { parents: ["Carrot", "Sugar Cane"], pools: ["orange", "stem", "edible"] },
  "Red Mushroom": { parents: ["Pumpkin", "Poppy"], pools: ["red", "mushroom", "edible"] },
  "Brown Mushroom": { parents: ["Cocoa", "Red Mushroom"], pools: ["brown", "mushroom", "edible"] },
  "Wheat": { parents: [], note: "Base starter crop (plant Wheat Seeds).", pools: ["yellow", "wheat", "edible"] },
  "Carrot": { parents: [], note: "Base starter crop (plant Carrot).", pools: ["orange", "root", "edible", "ingredient"] },
  "Potato": { parents: [], note: "Base starter crop (plant Potato).", pools: ["yellow", "root", "edible"] },
  "Dandelion": { parents: [], note: "Base starter crop (plant Dandelion).", pools: ["yellow", "flower"] },
  "Poppy": { parents: [], note: "Base starter crop (plant Poppy).", pools: ["red", "flower"] },
  "Blue Orchid": { parents: ["Poppy", "Water Lily"], pools: ["blue", "flower"] },
  "Azure Bluet": { parents: ["Poppy", "Potato"], pools: ["white", "flower"] },
  "Red Tulip": { parents: ["Poppy", "White Tulip"], pools: ["red", "flower", "tulip"] },
  "Orange Tulip": { parents: ["Red Tulip", "Dandelion"], pools: ["orange", "flower", "tulip"] },
  "Pink Tulip": { parents: ["Red Tulip", "White Tulip"], pools: ["red", "flower", "tulip"] },
  "White Tulip": { parents: ["Pink Tulip", "Oxeye Daisy"], pools: ["white", "flower", "tulip"] },
  "Allium": { parents: ["Pink Tulip", "Purple Tulip"], pools: ["purple", "root", "flower"] },
  "Oxeye Daisy": { parents: ["Azure Bluet", "Dandelion"], pools: ["white", "flower"] },
  "Cactus": { parents: ["Sugar Cane", "Potato"], pools: ["green", "cactus", "danger"] },
  "Sugar Cane": { parents: ["Carrot", "Potato"], pools: ["green", "reed", "edible"] },
  "Nether Wart": { parents: ["Red Mushroom", "Brown Mushroom"], pools: ["red", "nether", "ingredient"] },
  "Vine": { parents: ["Pumpkin", "Blue Orchid"], pools: ["green", "climbable", "tendrilly"] },
  "Water Lily": { parents: ["Vine", "Sugar Cane"], pools: ["green", "water"] },

  "Belladonna": { parents: ["Purple Tulip", "Huckleberry"], pools: ["purple", "flower", "poison", "ingredient"] },
  "Ember Moss": { parents: ["Red Tulip", "Moss"], pools: ["red", "climbable", "danger", "fire", "tendrilly", "ingredient"] },
  "Garlic": { parents: ["Onion", "Allium"], pools: ["white", "root", "edible", "ingredient"] },
  "Glint Weed": { parents: ["Vine", "Ember Moss"], pools: ["orange", "flower", "magic"] },
  "Mandrake": { parents: ["Carrot", "Belladonna"], pools: ["brown", "flower", "danger", "evil", "magic", "ingredient"] },
  "Snowbell": { parents: ["Belladonna", "Glint Weed"], pools: ["white", "flower", "poison", "ingredient"] },
  "Spanish Moss": { parents: ["Moss", "Ember Moss"], pools: ["green", "climbable", "magic"] },
  "Water Artichoke": { parents: ["Water Lily", "Hops"], pools: ["blue", "flower", "water", "edible", "ingredient"] },
  "Wolfsbane": { parents: ["Water Artichoke", "Belladonna"], pools: ["purple", "flower", "poison", "ingredient"] }
};

const CROPS = RAW_CROPS.map(([name, tier, growthPoints, baseDropChance, soil, minSeedBed, requirements, preferences, drops]) => ({
  name,
  tier,
  growthPoints,
  baseDropChance,
  soil,
  minSeedBed,
  requirements,
  preferences,
  drops: drops.map(([item, count, chance]) => ({ item, count, chance }))
})).sort((a, b) => a.tier - b.tier || a.name.localeCompare(b.name));

let selectedCropName = "Wheat";
let breedTargetName = "Diareed";

const DEFAULTS = {
  growth: 1,
  gain: 1,
  resistance: 1,
  water: 100,
  fertilizer: 100,
  sky: true,
  likedTags: 2,
  humidity: 0.5,
  growthMultiplier: 1.0,
  accel: 1
};
let params = { ...DEFAULTS };

const STORAGE_KEY = "cropsnh_owned_seeds_v1";
let ownedSeeds = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
function saveOwned() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ownedSeeds));
}

// ---- Exact TileEntityCropSticks Math Engine ----
function nutrientScore(p) {
  const w = clamp(Math.round(p.water), 0, 100);
  const f = clamp(Math.round(p.fertilizer), 0, 100);
  const humTerm = Math.trunc(clamp((p.humidity - 0.5) / 0.3, 0, 1) * 14);
  const tagTerm = Math.min(2, p.likedTags) * 14;
  const waterBonus = idiv(w + 9, 10);
  const fertBonus = idiv(f + 9, 10);
  const skyBonus = p.sky ? 2 : 0;
  const biomeBonus = Math.max(humTerm, tagTerm);
  return {
    score: 5 + waterBonus + fertBonus + skyBonus + biomeBonus,
    waterBonus,
    fertBonus,
    skyBonus,
    biomeBonus
  };
}

function growthRate({ score, tier, growth }) {
  const supply = score * 5;
  const need = tier * 10;
  const baseSpeed = 6 + growth;
  let rate, multiplierPct;
  if (supply >= need) {
    multiplierPct = 100 + (supply - need);
    rate = idiv(baseSpeed * multiplierPct, 100);
  } else {
    multiplierPct = 100 - (need - supply) * 4;
    rate = Math.max(idiv(baseSpeed * multiplierPct, 100), 0);
  }
  return { rate, baseSpeed, supply, need, multiplierPct };
}

function fullResult(crop, p) {
  const nut = nutrientScore(p);
  const gr = growthRate({ score: nut.score, tier: crop.tier, growth: p.growth });
  const perCycle = gr.rate * p.growthMultiplier;
  const willGrow = perCycle > 0;
  const cycles = willGrow ? Math.ceil(crop.growthPoints / perCycle) : Infinity;
  const realSeconds = willGrow ? (cycles * CYCLE_SECONDS) / p.accel : Infinity;

  const avgDropRounds = crop.baseDropChance * Math.pow(1.03, p.gain);
  const bonusPerSuccess = (p.gain + 1) / 100;
  const items = crop.drops.map((d) => {
    const perHarvest = avgDropRounds * (d.chance / 100) * (d.count + bonusPerSuccess);
    return { ...d, perHarvest };
  });
  const totalPerHarvest = items.reduce((s, i) => s + i.perHarvest, 0);
  const harvestsPerHour = willGrow ? 3600 / realSeconds : 0;
  const harvestsPerDay = harvestsPerHour * 24;

  return {
    nut,
    gr,
    willGrow,
    cycles,
    realSeconds,
    avgDropRounds,
    totalPerHarvest,
    harvestsPerHour,
    harvestsPerDay,
    items: items.map((i) => ({
      ...i,
      perHour: i.perHarvest * harvestsPerHour,
      perDay: i.perHarvest * harvestsPerDay
    }))
  };
}

function formatDuration(sec) {
  if (!isFinite(sec)) return "∞ (will not grow)";
  if (sec < 60) return `${sec.toFixed(1)} s`;
  const m = sec / 60;
  if (m < 60) return `${m.toFixed(1)} min`;
  const h = m / 60;
  if (h < 48) return `${h.toFixed(2)} h`;
  return `${(h / 24).toFixed(2)} days`;
}

function fmt(n, dp = 2) {
  if (!isFinite(n)) return "∞";
  if (n === 0) return "0";
  if (n >= 1000) return n.toLocaleString(undefined, { maximumFractionDigits: 0 });
  return n.toLocaleString(undefined, { maximumFractionDigits: dp });
}

// ---- Tab 1: Growth & Yield Calculator ----
function renderCalcCropList() {
  const q = document.getElementById("calcSearch").value.trim().toLowerCase();
  const list = CROPS.filter(
    (c) =>
      !q ||
      c.name.toLowerCase().includes(q) ||
      String(c.tier) === q ||
      c.drops.some((d) => d.item.toLowerCase().includes(q))
  );
  const el = document.getElementById("calcCropList");
  el.innerHTML = list
    .map(
      (c) => `
      <button class="crop-row ${c.name === selectedCropName ? "active" : ""}" data-name="${c.name}">
        <span class="tier-badge">T${c.tier}</span>
        <span class="crop-name">${c.name}</span>
        <span class="crop-gp">${c.growthPoints.toLocaleString()} gp</span>
      </button>`
    )
    .join("");
  el.querySelectorAll(".crop-row").forEach((btn) => {
    btn.onclick = () => {
      selectedCropName = btn.dataset.name;
      renderCalcCropList();
      renderCalcResults();
    };
  });
}

function renderCalcResults() {
  const crop = CROPS.find((c) => c.name === selectedCropName) || CROPS[0];
  document.getElementById("calcResultTitle").textContent = `3 · Results — ${crop.name} (Tier ${crop.tier})`;
  document.getElementById("calcPrefTags").innerHTML = crop.preferences.length
    ? `Liked tags: ${crop.preferences.map((t) => `<span class="tag">${t}</span>`).join("")}`
    : `<span class="tiny">No preferred biome tags.</span>`;

  const r = fullResult(crop, params);
  const alerts = [];
  if (!r.willGrow) {
    alerts.push(
      `<div class="alert bad">⚠ <b>Will not grow:</b> Nutrient deficit reduces growth rate to 0 and risks making the crop <b>sick</b>.</div>`
    );
  }
  if (params.growth > 23 && params.resistance < params.growth) {
    alerts.push(
      `<div class="alert warn">⚠ <b>Weed-spread risk:</b> Growth &gt; 23 with Resistance &lt; Growth allows mature crops to spread weeds!</div>`
    );
  }
  document.getElementById("calcAlerts").innerHTML = alerts.join("");

  document.getElementById("calcStatsTop").innerHTML = `
    <div class="stat"><div class="stat-label">Time to Mature</div><div class="stat-value">${formatDuration(r.realSeconds)}</div><div class="stat-hint">${isFinite(r.cycles) ? r.cycles.toLocaleString() : "∞"} cycles</div></div>
    <div class="stat"><div class="stat-label">Harvests / Hour</div><div class="stat-value">${fmt(r.harvestsPerHour)}</div></div>
    <div class="stat"><div class="stat-label">Harvests / Day</div><div class="stat-value">${fmt(r.harvestsPerDay)}</div></div>
  `;

  const nutColor = r.gr.supply >= r.gr.need ? "good" : r.willGrow ? "warn" : "bad";
  document.getElementById("calcNutrientBar").className = `nutrient-bar ${nutColor}`;
  document.getElementById("calcNutrientBar").innerHTML = `
    <div class="nb-head">
      <span>Nutrient supply <b>${r.gr.supply}</b> vs demand <b>${r.gr.need}</b> (Tier ${crop.tier})</span>
      <span class="mult">growth ×${(r.gr.multiplierPct / 100).toFixed(2)}</span>
    </div>
    <div class="nb-track">
      <div class="nb-need" style="left:${Math.min(100, (r.gr.need / 275) * 100)}%"></div>
      <div class="nb-fill" style="width:${Math.min(100, (r.gr.supply / 275) * 100)}%"></div>
    </div>
    <div class="nb-legend tiny">
      score ${r.nut.score} = 5 base + ${r.nut.waterBonus} water + ${r.nut.fertBonus} fert + ${r.nut.skyBonus} sky + ${r.nut.biomeBonus} biome → ×5 = ${r.gr.supply}
    </div>
  `;

  document.getElementById("calcStatsMid").innerHTML = `
    <div class="stat"><div class="stat-label">Growth / Cycle</div><div class="stat-value">${r.gr.rate}</div><div class="stat-hint">base ${r.gr.baseSpeed}</div></div>
    <div class="stat"><div class="stat-label">Growth Points</div><div class="stat-value">${crop.growthPoints.toLocaleString()}</div><div class="stat-hint">Soil: ${crop.soil}</div></div>
    <div class="stat"><div class="stat-label">Avg Drop Rounds</div><div class="stat-value">${fmt(r.avgDropRounds, 2)}</div><div class="stat-hint">${crop.baseDropChance} × 1.03^${params.gain}</div></div>
  `;

  let rows = r.items
    .map(
      (i) => `
      <tr>
        <td>${i.item} <span class="tiny">×${i.count} @ ${i.chance}%</span></td>
        <td class="num">${fmt(i.perHarvest, 2)}</td>
        <td class="num strong">${fmt(i.perHour, 1)}</td>
        <td class="num">${fmt(i.perDay, 0)}</td>
      </tr>`
    )
    .join("");
  if (r.items.length > 1) {
    rows += `
      <tr class="total">
        <td>All Items</td>
        <td class="num">${fmt(r.totalPerHarvest, 2)}</td>
        <td class="num strong">${fmt(r.totalPerHarvest * r.harvestsPerHour, 1)}</td>
        <td class="num">${fmt(r.totalPerHarvest * r.harvestsPerDay, 0)}</td>
      </tr>`;
  }
  document.getElementById("calcOutputsBody").innerHTML = rows;
  document.getElementById("calcFoot").textContent =
    `Soil: ${crop.soil} · Min Seed Bed: ${crop.minSeedBed}${crop.requirements ? ` · Req: ${crop.requirements}` : ""}`;
}

// ---- Tab 2: Breeding & Mutations ----
function renderBreedTargetList() {
  const q = document.getElementById("breedTargetSearch").value.trim().toLowerCase();
  const list = CROPS.filter((c) => !q || c.name.toLowerCase().includes(q));
  const el = document.getElementById("breedTargetList");
  el.innerHTML = list
    .map(
      (c) => `
      <button class="crop-row ${c.name === breedTargetName ? "active" : ""}" data-name="${c.name}">
        <span class="tier-badge">T${c.tier}</span>
        <span class="crop-name">${c.name}</span>
        <span class="crop-gp">${BREEDING_DATA[c.name]?.machineOnly ? "Machine" : "World"}</span>
      </button>`
    )
    .join("");
  el.querySelectorAll(".crop-row").forEach((btn) => {
    btn.onclick = () => {
      breedTargetName = btn.dataset.name;
      renderBreedTargetList();
      renderBreedDetail();
    };
  });
}

function renderBreedDetail() {
  const crop = CROPS.find((c) => c.name === breedTargetName) || CROPS[0];
  const bd = BREEDING_DATA[crop.name] || { parents: [], pools: [] };
  document.getElementById("breedDetailTitle").textContent = `Breeding Details — ${crop.name} (Tier ${crop.tier})`;

  const usedAsParentIn = Object.entries(BREEDING_DATA)
    .filter(([, info]) => info.parents && info.parents.includes(crop.name))
    .map(
      ([child, info]) =>
        `<span class="tag ${info.machineOnly ? "machine" : "world"}">${child}${info.machineOnly ? " (Machine)" : ""}</span>`
    )
    .join("");

  const poolMatches =
    bd.pools && bd.pools.length
      ? CROPS.filter((other) => {
          if (other.name === crop.name) return false;
          const op = BREEDING_DATA[other.name]?.pools || [];
          return bd.pools.filter((t) => op.includes(t)).length >= 2;
        })
          .slice(0, 18)
          .map((o) => `<span class="tag">${o.name}</span>`)
          .join("")
      : "";

  const vTier = bd.voltage || "LV";
  const vEut = bd.eut || 30;
  const vDur = bd.dur || 20;

  document.getElementById("breedDetailBody").innerHTML = `
    <div class="recipe-card">
      <div class="group-title" style="margin-top:0;">Direct Mutation Recipe</div>
      ${
        bd.parents && bd.parents.length
          ? `<p><b>Parents:</b> ${bd.parents.map((p) => `<span class="tag">${p}</span>`).join(" + ")}</p>
             <p><b>Method:</b> ${
               bd.machineOnly
                 ? `<span class="tag machine">Crop Breeder Machine Only (${vTier} · ${vEut.toLocaleString()} EU/t · ${vDur}s)</span>`
                 : `<span class="tag world">In-World Cross Crop Sticks &amp; Crop Breeder (${vTier} · ${vEut.toLocaleString()} EU/t · ${vDur}s)</span>`
             }</p>`
          : `<p class="tiny">${bd.note || "Base / non-bred crop."}</p>`
      }
      ${bd.catalysts ? `<p><b>Machine Catalysts:</b> ${bd.catalysts.map((c) => `<span class="tag">${c}</span>`).join(" ")}</p>` : ""}
      <p><b>Soil:</b> ${crop.soil} &nbsp;|&nbsp; <b>Min Seed Bed:</b> ${crop.minSeedBed}</p>
      ${crop.requirements ? `<p><b>Requirement:</b> ${crop.requirements}</p>` : ""}
    </div>

    <div class="recipe-card">
      <div class="group-title" style="margin-top:0;">Mutation Pool Tags</div>
      ${
        bd.pools && bd.pools.length
          ? bd.pools.map((t) => `<span class="tag">${t}</span>`).join("")
          : `<span class="tiny">Excluded from random mutation pools (machine-only or special).</span>`
      }
      ${poolMatches ? `<div class="tiny" style="margin-top:8px;"><b>Pool-mates (share ≥2 tags):</b><br/>${poolMatches}</div>` : ""}
    </div>

    <div class="recipe-card">
      <div class="group-title" style="margin-top:0;">Used As Parent For</div>
      ${usedAsParentIn || `<span class="tiny">Not a deterministic parent for any higher-tier crop.</span>`}
    </div>
  `;
}

function initForwardSimulator() {
  const selects = ["parentSel1", "parentSel2", "parentSel3", "parentSel4"].map((id) => document.getElementById(id));
  const opts =
    `<option value="">(None)</option>` +
    CROPS.map((c) => `<option value="${c.name}">${c.name} (T${c.tier})</option>`).join("");
  selects.forEach((s) => {
    s.innerHTML = opts;
    s.onchange = renderForwardResults;
  });
  selects[0].value = "Wheat";
  selects[1].value = "Brown Mushroom";
  renderForwardResults();
}

function renderForwardResults() {
  const chosen = ["parentSel1", "parentSel2", "parentSel3", "parentSel4"]
    .map((id) => document.getElementById(id).value)
    .filter(Boolean);
  const uniqueParents = [...new Set(chosen)];
  const el = document.getElementById("forwardBreedResults");
  if (uniqueParents.length < 2) {
    el.innerHTML = `<p class="tiny">Select at least 2 distinct parent crops.</p>`;
    return;
  }
  const exact = Object.entries(BREEDING_DATA).filter(([, info]) => {
    if (!info.parents || info.parents.length < 2) return false;
    return info.parents.every((reqP) => uniqueParents.includes(reqP));
  });

  const poolCandidates = CROPS.filter((c) => {
    const pools = BREEDING_DATA[c.name]?.pools || [];
    if (!pools.length) return false;
    let matches = 0;
    for (const pName of uniqueParents) {
      const pPools = BREEDING_DATA[pName]?.pools || [];
      if (pools.some((t) => pPools.includes(t))) matches++;
    }
    return matches >= 2;
  });

  el.innerHTML = `
    <div class="recipe-card">
      <div class="group-title" style="margin-top:0;">Deterministic Matches (${exact.length})</div>
      ${
        exact.length
          ? exact
              .map(
                ([name, info]) =>
                  `<div style="margin-bottom:4px;"><b>${name}</b> — ${
                    info.machineOnly
                      ? `<span class="tag machine">Machine Only (${info.voltage || "LV"})</span>`
                      : `<span class="tag world">World / Machine</span>`
                  }</div>`
              )
              .join("")
          : `<span class="tiny">No deterministic recipe matched by this parent set.</span>`
      }
      <div class="group-title">Mutation Pool Candidates (${poolCandidates.length})</div>
      ${
        poolCandidates.length
          ? poolCandidates.map((c) => `<span class="tag">${c.name} (T${c.tier})</span>`).join("")
          : `<span class="tiny">No shared mutation pool matches.</span>`
      }
    </div>
  `;
}

// ---- Tab 3: Soil & Biome Explorer ----
function initExplorer() {
  const tiers = [...new Set(CROPS.map((c) => c.tier))].sort((a, b) => a - b);
  const soils = [...new Set(CROPS.map((c) => c.soil))].sort();
  const biomes = [...new Set(CROPS.flatMap((c) => c.preferences))].sort();

  document.getElementById("expTier").innerHTML += tiers.map((t) => `<option value="${t}">Tier ${t}</option>`).join("");
  document.getElementById("expSoil").innerHTML += soils.map((s) => `<option value="${s}">${s}</option>`).join("");
  document.getElementById("expBiome").innerHTML += biomes.map((b) => `<option value="${b}">${b}</option>`).join("");

  ["expSearch", "expTier", "expSoil", "expBiome", "expBreedMode"].forEach((id) => {
    document.getElementById(id).oninput = renderExplorer;
  });
  renderExplorer();
}

function renderExplorer() {
  const q = document.getElementById("expSearch").value.trim().toLowerCase();
  const t = document.getElementById("expTier").value;
  const s = document.getElementById("expSoil").value;
  const b = document.getElementById("expBiome").value;
  const m = document.getElementById("expBreedMode").value;

  const list = CROPS.filter((c) => {
    if (t !== "all" && String(c.tier) !== t) return false;
    if (s !== "all" && c.soil !== s) return false;
    if (b !== "all" && !c.preferences.includes(b)) return false;
    const bd = BREEDING_DATA[c.name];
    if (m === "world" && (!bd || !bd.parents.length || bd.machineOnly)) return false;
    if (m === "machine" && (!bd || !bd.machineOnly)) return false;
    if (m === "base" && bd && bd.parents.length > 0) return false;
    if (q) {
      const hay = `${c.name} ${c.soil} ${c.requirements} ${c.drops.map((d) => d.item).join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  document.getElementById("explorerBody").innerHTML = list
    .map(
      (c) => `
      <tr>
        <td><span class="tier-badge">T${c.tier}</span></td>
        <td><b>${c.name}</b></td>
        <td>${c.soil}</td>
        <td>${c.minSeedBed !== "None" ? `Bed: ${c.minSeedBed}` : ""}${c.requirements ? ` ${c.requirements}` : c.minSeedBed === "None" ? "—" : ""}</td>
        <td>${c.preferences.map((p) => `<span class="tag">${p}</span>`).join("") || "—"}</td>
        <td>${c.growthPoints.toLocaleString()}</td>
        <td>${c.drops.map((d) => `${d.item} ×${d.count} (${d.chance}%)`).join(", ")}</td>
      </tr>`
    )
    .join("");
}

// ---- Tab 4: Seed Tracker & Next-Breed Planner ----
function renderTracker() {
  const q = document.getElementById("trackerSearch").value.trim().toLowerCase();
  const ownedList = Object.keys(ownedSeeds).filter((k) => ownedSeeds[k]?.owned);
  document.getElementById("ownedCount").textContent = ownedList.length;

  const list = CROPS.filter((c) => !q || c.name.toLowerCase().includes(q));
  const el = document.getElementById("trackerChecklist");
  el.innerHTML = list
    .map((c) => {
      const st = ownedSeeds[c.name] || { owned: false, gr: 1, ga: 1, re: 1 };
      return `
        <div class="tracker-item">
          <input type="checkbox" data-crop="${c.name}" ${st.owned ? "checked" : ""} />
          <span class="tier-badge">T${c.tier}</span>
          <span class="crop-name">${c.name}</span>
          <span class="tiny">Gr</span><input class="stat-mini" data-stat="gr" data-crop="${c.name}" type="number" min="1" max="31" value="${st.gr}" />
          <span class="tiny">Ga</span><input class="stat-mini" data-stat="ga" data-crop="${c.name}" type="number" min="1" max="31" value="${st.ga}" />
          <span class="tiny">Re</span><input class="stat-mini" data-stat="re" data-crop="${c.name}" type="number" min="1" max="31" value="${st.re}" />
        </div>`;
    })
    .join("");

  el.querySelectorAll("input[type='checkbox']").forEach((cb) => {
    cb.onchange = () => {
      const name = cb.dataset.crop;
      const cur = ownedSeeds[name] || { owned: false, gr: 1, ga: 1, re: 1 };
      ownedSeeds[name] = { ...cur, owned: cb.checked };
      saveOwned();
      renderTracker();
    };
  });

  el.querySelectorAll(".stat-mini").forEach((inp) => {
    inp.onchange = () => {
      const name = inp.dataset.crop;
      const stat = inp.dataset.stat;
      const cur = ownedSeeds[name] || { owned: false, gr: 1, ga: 1, re: 1 };
      ownedSeeds[name] = { ...cur, [stat]: clamp(parseInt(inp.value, 10) || 1, 1, 31) };
      saveOwned();
    };
  });

  const ownedSet = new Set(ownedList);
  const ready = Object.entries(BREEDING_DATA)
    .filter(([child, info]) => {
      if (ownedSet.has(child)) return false;
      if (!info.parents || info.parents.length < 2) return false;
      return info.parents.every((p) => ownedSet.has(p));
    })
    .map(([child, info]) => ({ crop: CROPS.find((c) => c.name === child), info }))
    .filter((x) => x.crop)
    .sort((a, b) => a.crop.tier - b.crop.tier || a.crop.name.localeCompare(b.crop.name));

  document.getElementById("nextBreedList").innerHTML = ready.length
    ? ready
        .map(
          ({ crop, info }) => `
          <div class="recipe-card">
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="tier-badge">T${crop.tier}</span>
              <b>${crop.name}</b>
              ${
                info.machineOnly
                  ? `<span class="tag machine">Machine Breeder (${info.voltage || "LV"})</span>`
                  : `<span class="tag world">Cross Crop Sticks</span>`
              }
            </div>
            <div class="tiny" style="margin-top:6px;">Parents: ${info.parents.join(" + ")} · Soil: ${crop.soil}</div>
          </div>`
        )
        .join("")
    : `<p class="tiny">No new mutations unlocked yet — check off your starter crops on the left (e.g., Wheat, Carrot, Potato, Poppy, Dandelion, Brown Mushroom) to see available breeds!</p>`;
}

// ---- Wire Controls & Boot ----
function wireControls() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.onclick = () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-pane").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
    };
  });

  const sliders = [
    ["growth", (v) => v],
    ["gain", (v) => v],
    ["resistance", (v) => v],
    ["water", (v) => v],
    ["fertilizer", (v) => v],
    ["likedTags", (v) => v],
    ["humidity", (v) => v.toFixed(2)],
    ["growthMultiplier", (v) => `${v.toFixed(1)}×`],
    ["accel", (v) => `${v}×`]
  ];
  sliders.forEach(([key, fmtFn]) => {
    const inp = document.getElementById(`inp-${key}`);
    inp.oninput = () => {
      params[key] = parseFloat(inp.value);
      document.getElementById(`val-${key}`).textContent = fmtFn(params[key]);
      renderCalcResults();
    };
  });

  document.getElementById("inp-sky").onchange = (e) => {
    params.sky = e.target.checked;
    renderCalcResults();
  };

  document.getElementById("btnResetCalc").onclick = () => {
    params = { ...DEFAULTS };
    sliders.forEach(([key, fmtFn]) => {
      document.getElementById(`inp-${key}`).value = params[key];
      document.getElementById(`val-${key}`).textContent = fmtFn(params[key]);
    });
    document.getElementById("inp-sky").checked = true;
    renderCalcResults();
  };

  document.getElementById("calcSearch").oninput = renderCalcCropList;
  document.getElementById("breedTargetSearch").oninput = renderBreedTargetList;
  document.getElementById("trackerSearch").oninput = renderTracker;

  document.getElementById("btnSeedStarter").onclick = () => {
    ["Wheat", "Carrot", "Potato", "Poppy", "Dandelion", "Brown Mushroom"].forEach((name) => {
      ownedSeeds[name] = { owned: true, gr: 1, ga: 1, re: 1 };
    });
    saveOwned();
    renderTracker();
  };

  document.getElementById("btnClearSeeds").onclick = () => {
    ownedSeeds = {};
    saveOwned();
    renderTracker();
  };

  document.getElementById("btnExportSeeds").onclick = () => {
    const blob = new Blob([JSON.stringify(ownedSeeds, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "cropsnh-seed-tracker.json";
    a.click();
  };

  document.getElementById("inpImportSeeds").onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        ownedSeeds = JSON.parse(reader.result);
        saveOwned();
        renderTracker();
      } catch {
        alert("Invalid JSON file.");
      }
    };
    reader.readAsText(file);
  };
}

wireControls();
renderCalcCropList();
renderCalcResults();
renderBreedTargetList();
renderBreedDetail();
initForwardSimulator();
initExplorer();
renderTracker();
