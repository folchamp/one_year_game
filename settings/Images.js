"use strict";

class Images {
    constructor() { }

    static otherImages = Util.loadImages("others/", [
        "range",
        "damage",
        "effect",
        "heal"
    ]);

    static tileImages = Util.loadImages("tiles/", [
        "plains",
        "island",
        "swamp",
        "mountain",
        "forest",
        "city",
        "fog_of_war",
        "broussailles",
        "butte",
        "friche",
        "greve",
        "landes",
        "desert"
    ]);

    static categoryImages = Util.loadImages("categories/", [
        "food",
        "tool",
        "raw_material",
        "building_material",
        "comfort",
        "misc",
        "energy",
        "medicine",
        "living"
    ]);

    static unitImages = Util.loadImages("units/", [
        "explorer",
        "harvester",
        "campfire",
        "campfire_off",
        "hunter",
        "crow",
        "fighter",
        "archer",
        "berserker",
        "druid",
        "healer",
        "cat"
    ]);

    static resourceImages = Util.loadImages("resources/", [
        "concrete",
        "electronics",
        "iron_ore",
        "ancient_metal",
        "ancient_plastic",
        "ancient_glass",
        "water",
        "wood",
        "oil",
        "unknownResource",
        "fruits",
        "mushrooms",
        "clay",
        "sandstone",
        "plants",
        "sand",
        "copper_ore",
        "limestone",
        "lumber",
        "flint",
        "wild_wheat",
        "seeds",
        "wheat",
        "charcoal",
        "clean_water",
        "science",
        "soap",
        "compost",
        "ash",
        "glass",
        "iron",
        "tool",
        "clothes",
        "rope",
        "wool",
        "sail",
        "ceramics",
        "pottery",
        "soil",
        "animals",
        "domesticated_animals",
        "meat",
        "bricks",
        "medicinal_plants",
        "medicine",
        "flour",
        "dough",
        "bread",
        "hide",
        "leather",
        "plant_fibers",
        "string",
        "grain",
        "beer",
        "resin",
        "mortar",
        "plaster",
        "containers",
        "lime",
        "saltwater",
        "salt",
        "bronze",
        "copper",
        "steel",
        "preserved_food",
        "fermented_drink",
        "alcohol",
        "fish"
    ]);
}