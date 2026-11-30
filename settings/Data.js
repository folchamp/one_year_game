"use strict";

class Data {
    static resources = {
        "water": {
            "resourceName": "water",
            "imageName": "water",
            "displayName": "Eau",
            "category": "raw_material",
            "regeneration": 1,
            "actions": {
                "draw": {
                    "requiresOneOf": [],
                    "learn": [
                        "hygiene",
                        "hydrology",
                        "water_sources"
                    ],
                    "get": "water",
                    "displayName": "Puiser"
                },
                "boil": {
                    "requiresOneOf": [
                        "fire",
                        "cooking",
                        "containers",
                        "food_safety"
                    ],
                    "learn": [
                        "purification",
                        "hygiene",
                        "temperature"
                    ],
                    "get": "clean_water",
                    "displayName": "Faire bouillir"
                },
                "sample": {
                    "requiresOneOf": [
                        "water_sources",
                        "science",
                        "hydrology",
                        "sampling"
                    ],
                    "learn": [
                        "water_quality",
                        "measurement"
                    ],
                    "get": "science",
                    "displayName": "Prélever un échantillon"
                }
            }
        },
        "clean_water": {
            "resourceName": "clean_water",
            "imageName": "clean_water",
            "displayName": "Eau potable",
            "category": "food",
            "regeneration": 1,
            "actions": {
                "store": {
                    "requiresOneOf": [
                        "water_sources",
                        "storage",
                        "containers",
                        "water_storage"
                    ],
                    "learn": [
                        "food_storage",
                        "sanitation"
                    ],
                    "get": "clean_water",
                    "displayName": "Stocker"
                },
                "irrigate": {
                    "requiresOneOf": [],
                    "learn": [
                        "nutrition",
                        "hygiene",
                        "water_quality"
                    ],
                    "get": "wild_wheat",
                    "displayName": "Arroser"
                },
                "analyze": {
                    "requiresOneOf": [
                        "science",
                        "water_quality",
                        "measurement"
                    ],
                    "learn": [
                        "chemistry",
                        "microbiology"
                    ],
                    "get": "science",
                    "displayName": "Analyser"
                }
            }
        },
        "wood": {
            "resourceName": "wood",
            "imageName": "wood",
            "displayName": "Bois",
            "category": "raw_material",
            "regeneration": 1,
            "actions": {
                "gather": {
                    "requiresOneOf": [],
                    "learn": [
                        "woodworking",
                        "observation",
                        "tools"
                    ],
                    "get": "wood",
                    "displayName": "Ramasser"
                },
                "cut": {
                    "requiresOneOf": [
                        "tools",
                        "cutting",
                        "woodworking"
                    ],
                    "learn": [
                        "timber",
                        "shaping"
                    ],
                    "get": "lumber",
                    "displayName": "Couper"
                },
                "burn": {
                    "requiresOneOf": [
                        "fire",
                        "combustion",
                        "heat"
                    ],
                    "learn": [
                        "charcoal_making",
                        "smelting"
                    ],
                    "get": "ash",
                    "displayName": "Brûler"
                }
            }
        },
        "lumber": {
            "resourceName": "lumber",
            "imageName": "lumber",
            "displayName": "Bois d'œuvre",
            "category": "building_material",
            "regeneration": 1,
            "actions": {
                "shape": {
                    "requiresOneOf": [],
                    "learn": [
                        "woodworking",
                        "shaping",
                        "crafting"
                    ],
                    "get": "lumber",
                    "displayName": "Façonner"
                },
                "carbonize": {
                    "requiresOneOf": [
                        "drying",
                        "woodworking",
                        "temperature",
                        "charcoal_making"
                    ],
                    "learn": [
                        "seasoning",
                        "preservation"
                    ],
                    "get": "charcoal",
                    "displayName": "Carboniser"
                },
                "extract": {
                    "requiresOneOf": [
                        "construction",
                        "carpentry",
                        "architecture"
                    ],
                    "learn": [],
                    "get": "resin",
                    "displayName": "Extraire"
                }
            }
        },
        "charcoal": {
            "resourceName": "charcoal",
            "imageName": "charcoal",
            "displayName": "Charbon de bois",
            "category": "energy",
            "regeneration": 1,
            "actions": {
                "produce": {
                    "requiresOneOf": [],
                    "learn": [
                        "charcoal_making",
                        "combustion",
                        "heat"
                    ],
                    "get": "charcoal",
                    "displayName": "Produire"
                },
                "burn": {
                    "requiresOneOf": [
                        "combustion",
                        "fire",
                        "temperature"
                    ],
                    "learn": [
                        "metallurgy",
                        "kiln_firing",
                        "smelting"
                    ],
                    "get": "ash",
                    "displayName": "Brûler"
                },
                "analyze": {
                    "requiresOneOf": [
                        "science",
                        "chemistry",
                        "material_science"
                    ],
                    "learn": [
                        "experimentation"
                    ],
                    "get": "science",
                    "displayName": "Analyser"
                }
            }
        },
        "sandstone": {
            "resourceName": "sandstone",
            "imageName": "sandstone",
            "displayName": "Grès",
            "category": "building_material",
            "regeneration": 1,
            "actions": {
                "collect": {
                    "requiresOneOf": [],
                    "learn": [
                        "geology",
                        "observation",
                        "stone_working",
                        "sand"
                    ],
                    "get": "sandstone",
                    "displayName": "Ramasser"
                },
                "knap": {
                    "requiresOneOf": [
                        "tools",
                        "stone_knapping",
                        "crafting",
                        "strength",
                        "quarrying"
                    ],
                    "learn": [
                        "shaping",
                        "cutting"
                    ],
                    "get": "tool",
                    "displayName": "Tailler"
                },
                "grind": {
                    "requiresOneOf": [
                        "grinding",
                        "tools",
                        "stone_working",
                        "timber",
                        "sand"
                    ],
                    "learn": [
                        "material_science",
                        "chemistry",
                        "purification"
                    ],
                    "get": "sand",
                    "displayName": "Broyer"
                }
            }
        },
        "flint": {
            "resourceName": "flint",
            "imageName": "flint",
            "displayName": "Silex",
            "category": "tool",
            "regeneration": 1,
            "actions": {
                "strike": {
                    "requiresOneOf": [
                        "fire",
                        "tools",
                        "flint_knapping",
                        "timber"
                    ],
                    "learn": [
                        "combustion",
                        "experimentation"
                    ],
                    "get": "flint",
                    "displayName": "Frapper"
                },
                "knap": {
                    "requiresOneOf": [],
                    "learn": [
                        "flint_knapping",
                        "stone_knapping",
                        "cutting"
                    ],
                    "get": "tool",
                    "displayName": "Tailler"
                },
                "analyze": {
                    "requiresOneOf": [
                        "geology",
                        "science",
                        "mineral_identification"
                    ],
                    "learn": [
                        "material_science",
                        "classification"
                    ],
                    "get": "science",
                    "displayName": "Analyser"
                }
            }
        },
        "clay": {
            "resourceName": "clay",
            "imageName": "clay",
            "displayName": "Argile",
            "category": "raw_material",
            "regeneration": 1,
            "actions": {
                "collect": {
                    "requiresOneOf": [],
                    "learn": [
                        "clay_identification",
                        "geology",
                        "clay_working"
                    ],
                    "get": "clay",
                    "displayName": "Prélever"
                },
                "shape": {
                    "requiresOneOf": [
                        "clay_working",
                        "shaping",
                        "crafting"
                    ],
                    "learn": [
                        "pottery",
                        "containers"
                    ],
                    "get": "pottery",
                    "displayName": "Façonner"
                },
                "fire": {
                    "requiresOneOf": [
                        "fire",
                        "kiln",
                        "heat"
                    ],
                    "learn": [
                        "ceramics",
                        "kiln_firing",
                        "temperature"
                    ],
                    "get": "bricks",
                    "displayName": "Cuire"
                }
            }
        },
        "pottery": {
            "resourceName": "pottery",
            "imageName": "pottery",
            "displayName": "Poterie",
            "category": "comfort",
            "regeneration": 1,
            "actions": {
                "dry": {
                    "requiresOneOf": [],
                    "learn": [
                        "drying",
                        "pottery",
                        "storage"
                    ],
                    "get": "pottery",
                    "displayName": "Sécher"
                },
                "fire": {
                    "requiresOneOf": [
                        "fire",
                        "kiln",
                        "temperature",
                        "ceramics",
                        "chemistry",
                        "kiln_firing"
                    ],
                    "learn": [
                        "heat",
                        "glassmaking"
                    ],
                    "get": "ceramics",
                    "displayName": "Cuire"
                },
                // "glaze": {
                //     "requiresOneOf": [
                //     ],
                //     "learn": [
                //     ],
                //     "get": "ceramics",
                //     "displayName": "Émailler"
                // }
            }
        },
        "sand": {
            "resourceName": "sand",
            "imageName": "sand",
            "displayName": "Sable",
            "category": "raw_material",
            "regeneration": 1,
            "actions": {
                "collect": {
                    "requiresOneOf": [],
                    "learn": [
                        "sand",
                        "geology",
                        "observation"
                    ],
                    "get": "sand",
                    "displayName": "Ramasser"
                },
                "wash": {
                    "requiresOneOf": [
                        "filtration",
                        "water_quality",
                        "science",
                        "water_sources",
                        "purification"
                    ],
                    "learn": [
                        "material_science",
                        "classification"
                    ],
                    "get": "saltwater",
                    "displayName": "Laver"
                },
                "melt": {
                    "requiresOneOf": [
                        "fire",
                        "heat",
                        "kiln"
                    ],
                    "learn": [
                        "glassmaking",
                        "temperature",
                        "silica"
                    ],
                    "get": "glass",
                    "displayName": "Faire fondre"
                }
            }
        },
        "glass": {
            "resourceName": "glass",
            "imageName": "glass",
            "displayName": "Verre",
            "category": "comfort",
            "regeneration": 1,
            "actions": {
                "melt": {
                    "requiresOneOf": [
                        "kiln",
                        "glassmaking",
                        "heat",
                        "dosage",
                        "tempering",
                        "silica"
                    ],
                    "learn": [
                        "temperature",
                        "material_science",
                        "glass_working"
                    ],
                    "get": "glass",
                    "displayName": "Refondre"
                },
                "shape": {
                    "requiresOneOf": [],
                    "learn": [
                        "glass_working",
                        "shaping",
                        "containers",
                        "silica"
                    ],
                    "get": "containers",
                    "displayName": "Façonner"
                },
                "analyze": {
                    "requiresOneOf": [
                        "science",
                        "chemistry",
                        "material_science"
                    ],
                    "learn": [
                        "silica",
                        "glassmaking"
                    ],
                    "get": "science",
                    "displayName": "Analyser"
                }
            }
        },
        "plants": {
            "resourceName": "plants",
            "imageName": "plants",
            "displayName": "Plantes",
            "category": "raw_material",
            "regeneration": 1,
            "actions": {
                "gather": {
                    "requiresOneOf": [],
                    "learn": [
                        "botany",
                        "plant_identification",
                        "food_plants"
                    ],
                    "get": "plants",
                    "displayName": "Cueillir"
                },
                "identify": {
                    "requiresOneOf": [
                        "botany",
                        "observation",
                        "classification",
                        "plant_identification",
                        "medicinal_preparations"
                    ],
                    "learn": [
                        "plant_anatomy",
                        "plant_reproduction",
                        "ecology"
                    ],
                    "get": "medicinal_plants",
                    "displayName": "Identifier"
                },
                "strip": {
                    "requiresOneOf": [
                        "plant_anatomy",
                        "science",
                        "botany",
                        "plant_fibers"
                    ],
                    "learn": [
                        "sampling",
                        "medicinal_plants"
                    ],
                    "get": "plant_fibers",
                    "displayName": "Dépouiller"
                }
            }
        },
        "medicinal_plants": {
            "resourceName": "medicinal_plants",
            "imageName": "medicinal_plants",
            "displayName": "Plantes médicinales",
            "category": "medicine",
            "regeneration": 1,
            "actions": {
                "gather": {
                    "requiresOneOf": [],
                    "learn": [
                        "medicinal_plants",
                        "herbalism",
                        "botany"
                    ],
                    "get": "medicinal_plants",
                    "displayName": "Cueillir"
                },
                "prepare": {
                    "requiresOneOf": [
                        "herbalism",
                        "cooking",
                        "medicinal_plants",
                        "anatomy"
                    ],
                    "learn": [
                        "medicinal_preparations",
                        "dosage"
                    ],
                    "get": "medicine",
                    "displayName": "Préparer"
                },
                "analyze": {
                    "requiresOneOf": [
                        "science",
                        "chemistry",
                        "sampling"
                    ],
                    "learn": [
                        "pharmacology",
                        "experimentation"
                    ],
                    "get": "science",
                    "displayName": "Analyser"
                }
            }
        },
        "resin": {
            "resourceName": "resin",
            "imageName": "resin",
            "displayName": "Résine",
            "category": "raw_material",
            "regeneration": 1,
            "actions": {
                "collect": {
                    "requiresOneOf": [],
                    "learn": [
                        "resin",
                        "plant_anatomy",
                        "botany"
                    ],
                    "get": "resin",
                    "displayName": "Récolter"
                },
                "heat": {
                    "requiresOneOf": [
                        "fire",
                        "heat",
                        "chemistry"
                    ],
                    "learn": [
                        "adhesives",
                        "material_science"
                    ],
                    "get": "containers",
                    "displayName": "Chauffer"
                },
                "mix": {
                    "requiresOneOf": [
                        "chemistry",
                        "experimentation",
                        "crafting"
                    ],
                    "learn": [
                        "joining",
                        "material_science"
                    ],
                    "get": "science",
                    "displayName": "Mélanger"
                }
            }
        },
        "wild_wheat": {
            "resourceName": "wild_wheat",
            "imageName": "wild_wheat",
            "displayName": "Blé sauvage",
            "category": "food",
            "regeneration": 1,
            "actions": {
                "gather": {
                    "requiresOneOf": [],
                    "learn": [
                        "cereal_identification",
                        "botany",
                        "food_plants",
                        "crop_cultivation"
                    ],
                    "get": "wild_wheat",
                    "displayName": "Cueillir"
                },
                "collect_seeds": {
                    "requiresOneOf": [
                        "seeds",
                        "botany",
                        "plant_reproduction",
                        "cereal_identification"
                    ],
                    "learn": [
                        "seed_selection",
                        "agriculture"
                    ],
                    "get": "seeds",
                    "displayName": "Sélectionner les graines"
                },
                "cultivate": {
                    "requiresOneOf": [
                        "cultivation",
                        "seed_selection",
                        "agriculture",
                        "irrigation",
                        "harvesting"
                    ],
                    "learn": [
                        "soil_quality"
                    ],
                    "get": "wheat",
                    "displayName": "Cultiver"
                }
            }
        },
        "wheat": {
            "resourceName": "wheat",
            "imageName": "wheat",
            "displayName": "Blé",
            "category": "food",
            "regeneration": 1,
            "actions": {
                "harvest": {
                    "requiresOneOf": [],
                    "learn": [
                        "agriculture",
                        "harvesting",
                        "grain_processing"
                    ],
                    "get": "wheat",
                    "displayName": "Récolter"
                },
                "thresh": {
                    "requiresOneOf": [
                        "agriculture",
                        "tools",
                        "grain_processing",
                        "timber"
                    ],
                    "learn": [
                        "seeds"
                    ],
                    "get": "grain",
                    "displayName": "Battre"
                },
                "grind": {
                    "requiresOneOf": [
                        "grinding",
                        "grain_processing",
                        "stone_working"
                    ],
                    "learn": [
                        "milling",
                        "flour",
                        "nutrition"
                    ],
                    "get": "flour",
                    "displayName": "Moudre"
                }
            }
        },
        "seeds": {
            "resourceName": "seeds",
            "imageName": "seeds",
            "displayName": "Graines",
            "category": "food",
            "regeneration": 1,
            "actions": {
                "store": {
                    "requiresOneOf": [],
                    "learn": [
                        "food_storage",
                        "storage"
                    ],
                    "get": "seeds",
                    "displayName": "Stocker"
                },
                "sow": {
                    "requiresOneOf": [
                        "agriculture",
                        "farming",
                        "soil",
                        "plant_breeding",
                        "crop_cultivation"
                    ],
                    "learn": [
                        "seed_sowing"
                    ],
                    "get": "wild_wheat",
                    "displayName": "Semer"
                },
                "select": {
                    "requiresOneOf": [
                        "agriculture",
                        "botany",
                        "observation"
                    ],
                    "learn": [
                        "plant_breeding",
                        "seed_selection"
                    ],
                    "get": "wheat",
                    "displayName": "Sélectionner"
                }
            }
        },
        "grain": {
            "resourceName": "grain",
            "imageName": "grain",
            "displayName": "Grain",
            "category": "food",
            "regeneration": 1,
            "actions": {
                "store": {
                    "requiresOneOf": [],
                    "learn": [
                        "grain_storage",
                        "food_storage",
                        "storage"
                    ],
                    "get": "grain",
                    "displayName": "Stocker"
                },
                "grind": {
                    "requiresOneOf": [
                        "grinding",
                        "milling",
                        "tools"
                    ],
                    "learn": [
                        "flour",
                        "nutrition"
                    ],
                    "get": "flour",
                    "displayName": "Moudre"
                },
                "ferment": {
                    "requiresOneOf": [
                        "fermentation",
                        "cooking",
                        "experimentation",
                        "seed_sowing"
                    ],
                    "learn": [
                        "microbiology",
                        "food_preservation"
                    ],
                    "get": "beer",
                    "displayName": "Faire fermenter"
                }
            }
        },
        "flour": {
            "resourceName": "flour",
            "imageName": "flour",
            "displayName": "Farine",
            "category": "food",
            "regeneration": 1,
            "actions": {
                "store": {
                    "requiresOneOf": [
                        "storage",
                        "food_storage",
                        "containers",
                        "flour",
                        "food_safety"
                    ],
                    "learn": [
                        "grain_storage",
                        "preservation"
                    ],
                    "get": "flour",
                    "displayName": "Stocker"
                },
                "mix": {
                    "requiresOneOf": [],
                    "learn": [
                        "cooking",
                        "baking"
                    ],
                    "get": "dough",
                    "displayName": "Mélanger"
                },
                "bake": {
                    "requiresOneOf": [
                        "fire",
                        "cooking",
                        "heat"
                    ],
                    "learn": [
                        "baking",
                        "food_storage",
                        "temperature"
                    ],
                    "get": "bread",
                    "displayName": "Cuire"
                }
            }
        },
        "dough": {
            "resourceName": "dough",
            "imageName": "dough",
            "displayName": "Pâte",
            "category": "food",
            "regeneration": 1,
            "actions": {
                "knead": {
                    "requiresOneOf": [],
                    "learn": [
                        "cooking",
                        "food_preparation"
                    ],
                    "get": "dough",
                    "displayName": "Pétrir"
                },
                "ferment": {
                    "requiresOneOf": [
                        "fermentation",
                        "cooking",
                        "baking"
                    ],
                    "learn": [
                        "bread_making",
                        "microbiology"
                    ],
                    "get": "fermented_drink",
                    "displayName": "Faire fermenter"
                },
                "bake": {
                    "requiresOneOf": [
                        "fire",
                        "cooking",
                        "baking"
                    ],
                    "learn": [
                        "bread_making",
                        "oven"
                    ],
                    "get": "bread",
                    "displayName": "Cuire"
                }
            }
        },
        "bread": {
            "resourceName": "bread",
            "imageName": "bread",
            "displayName": "Pain",
            "category": "food",
            "regeneration": 1,
            "actions": {
                "prepare": {
                    "requiresOneOf": [],
                    "learn": [
                        "nutrition",
                        "food_safety",
                        "cooking"
                    ],
                    "get": "bread",
                    "displayName": "Manger"
                },
                "dry": {
                    "requiresOneOf": [
                        "drying_food",
                        "preservation",
                        "food_storage",
                        "nutrition",
                        "bread_making",
                        "food_preparation",
                        "fermentation",
                        "microbiology",
                        "cooking"
                    ],
                    "learn": [
                        "storage",
                        "food_safety"

                    ],
                    "get": "preserved_food",
                    "displayName": "Sécher"
                },
                // "ferment": {
                //     "requiresOneOf": [
                //     ],
                //     "learn": [
                //     ],
                //     "get": "preserved_food",
                //     "displayName": "Faire fermenter"
                // }
            }
        },
        "plant_fibers": {
            "resourceName": "plant_fibers",
            "imageName": "plant_fibers",
            "displayName": "Fibres végétales",
            "category": "raw_material",
            "regeneration": 1,
            "actions": {
                "gather": {
                    "requiresOneOf": [],
                    "learn": [
                        "plant_fibers",
                        "botany",
                        "textile"
                    ],
                    "get": "plant_fibers",
                    "displayName": "Récolter"
                },
                "twist": {
                    "requiresOneOf": [
                        "cordage",
                        "tools",
                        "textile"
                    ],
                    "learn": [
                        "spinning",
                        "joining"
                    ],
                    "get": "string",
                    "displayName": "Torsader"
                },
                "weave": {
                    "requiresOneOf": [
                        "weaving",
                        "loom",
                        "textile",
                        "braiding"
                    ],
                    "learn": [],
                    "get": "clothes",
                    "displayName": "Tisser"
                }
            }
        },
        "string": {
            "resourceName": "string",
            "imageName": "string",
            "displayName": "Ficelle",
            "category": "comfort",
            "regeneration": 1,
            "actions": {
                "lenghten": {
                    "requiresOneOf": [
                    ],
                    "learn": [
                    ],
                    "get": "string",
                    "displayName": "Allonger"
                },
                "braid": {
                    "requiresOneOf": [
                        "cordage",
                        "joining",
                        "tools"
                    ],
                    "learn": [
                        "braiding",
                        "strength",
                        "knots",
                        "construction"
                    ],
                    "get": "rope",
                    "displayName": "Tresser"
                },
                "weave": {
                    "requiresOneOf": [
                        "weaving",
                        "textile",
                        "loom",
                        "knots"
                    ],
                    "learn": [],
                    "get": "clothes",
                    "displayName": "Tisser"
                }
            }
        },
        "hide": {
            "resourceName": "hide",
            "imageName": "hide",
            "displayName": "Peau brute",
            "category": "raw_material",
            "regeneration": 1,
            "actions": {
                "scrape": {
                    "requiresOneOf": [],
                    "learn": [
                        "hide_processing",
                        "leatherworking",
                        "tools"
                    ],
                    "get": "hide",
                    "displayName": "Racler"
                },
                "tan": {
                    "requiresOneOf": [
                        "tanning",
                        "chemistry",
                        "plants",
                        "timber",
                        "hide_processing"
                    ],
                    "learn": [
                        "leatherworking"
                    ],
                    "get": "leather",
                    "displayName": "Tanner"
                }
            }
        },
        "leather": {
            "resourceName": "leather",
            "imageName": "leather",
            "displayName": "Cuir",
            "category": "comfort",
            "regeneration": 1,
            "actions": {
                "cut": {
                    "requiresOneOf": [],
                    "learn": [
                        "leatherworking",
                        "cutting",
                        "shaping"
                    ],
                    "get": "leather",
                    "displayName": "Découper"
                },
                "stitch": {
                    "requiresOneOf": [
                        "sewing",
                        "textile",
                        "tools",
                        "resin",
                        "chemistry",
                        "waterproofing"
                    ],
                    "learn": [
                        "leatherworking",
                        "clothing",
                        "material_science"
                    ],
                    "get": "clothes",
                    "displayName": "Coudre"
                },
                // "waterproof": {
                //     "requiresOneOf": [
                //     ],
                //     "learn": [
                //     ],
                //     "get": "clothes",
                //     "displayName": "Imperméabiliser"
                // }
            }
        },
        "saltwater": {
            "resourceName": "saltwater",
            "imageName": "saltwater",
            "displayName": "Eau salée",
            "category": "raw_material",
            "regeneration": 1,
            "actions": {
                "collect": {
                    "requiresOneOf": [],
                    "learn": [
                        "salt_extraction",
                        "hydrology",
                        "observation",
                        "water_sources",
                        "salinity"
                    ],
                    "get": "saltwater",
                    "displayName": "Prélever"
                },
                "evaporate": {
                    "requiresOneOf": [
                        "heat",
                        "evaporation",
                        "fire",
                        "purification",
                        "salt_extraction"
                    ],
                    "learn": [
                        "temperature"
                    ],
                    "get": "salt",
                    "displayName": "Évaporer"
                },
                "clean": {
                    "requiresOneOf": [
                        "science",
                        "chemistry",
                        "water_quality",
                        "purification",
                        "salinity"
                    ],
                    "learn": [
                        "measurement"
                    ],
                    "get": "clean_water",
                    "displayName": "Purifier"
                }
            }
        },
        "salt": {
            "resourceName": "salt",
            "imageName": "salt",
            "displayName": "Sel",
            "category": "food",
            "regeneration": 1,
            "actions": {
                "collect": {
                    "requiresOneOf": [],
                    "learn": [
                        "salt_extraction",
                        "preservation",
                        "food_storage"
                    ],
                    "get": "salt",
                    "displayName": "Récolter"
                },
                "preserve": {
                    "requiresOneOf": [
                        "preservation",
                        "food_storage",
                        "salt_preservation",
                        "nutrition",
                        "chemistry",
                        "water_quality",
                        "experimentation"
                    ],
                    "learn": [
                        "salting",
                        "food_safety",
                        "measurement"
                    ],
                    "get": "preserved_food",
                    "displayName": "Saler"
                },
                // "dissolve": {
                //     "requiresOneOf": [
                //     ],
                //     "learn": [
                //     ],
                //     "get": "preserved_food",
                //     "displayName": "Dissoudre"
                // }
            }
        },
        "fruits": {
            "resourceName": "fruits",
            "imageName": "fruits",
            "displayName": "Fruits",
            "category": "food",
            "regeneration": 1,
            "actions": {
                "gather": {
                    "requiresOneOf": [],
                    "learn": [
                        "botany",
                        "food_plants",
                        "plant_identification"
                    ],
                    "get": "fruits",
                    "displayName": "Cueillir"
                },
                "dry": {
                    "requiresOneOf": [
                        "drying_food",
                        "preservation",
                        "heat",
                        "nutrition",
                        "grain_storage",
                        "food_preservation"
                    ],
                    "learn": [
                        "food_storage"
                    ],
                    "get": "preserved_food",
                    "displayName": "Sécher"
                },
                "ferment": {
                    "requiresOneOf": [
                        "fermentation",
                        "cooking",
                        "microbiology",
                        "food_plants",
                        "fungi"
                    ],
                    "learn": [
                        "food_preservation"
                    ],
                    "get": "fermented_drink",
                    "displayName": "Faire fermenter"
                }
            }
        },
        "mushrooms": {
            "resourceName": "mushrooms",
            "imageName": "mushrooms",
            "displayName": "Champignons",
            "category": "food",
            "regeneration": 1,
            "actions": {
                "gather": {
                    "requiresOneOf": [],
                    "learn": [
                        "botany",
                        "fungi",
                        "food_safety"
                    ],
                    "get": "mushrooms",
                    "displayName": "Cueillir"
                },
                "identify": {
                    "requiresOneOf": [
                        "botany",
                        "classification",
                        "observation"
                    ],
                    "learn": [
                        "fungi",
                        "poisoning",
                        "food_safety"
                    ],
                    "get": "science",
                    "displayName": "Identifier"
                },
                "dry": {
                    "requiresOneOf": [
                        "drying_food",
                        "preservation",
                        "food_storage"
                    ],
                    "learn": [],
                    "get": "preserved_food",
                    "displayName": "Sécher"
                }
            }
        },
        "meat": {
            "resourceName": "meat",
            "imageName": "meat",
            "displayName": "Viande",
            "category": "food",
            "regeneration": 1,
            "actions": {
                "butcher": {
                    "requiresOneOf": [],
                    "learn": [
                        "anatomy",
                        "food_safety"
                    ],
                    "get": "meat",
                    "displayName": "Découper"
                },
                "smoke": {
                    "requiresOneOf": [
                        "fire",
                        "smoking_food",
                        "preservation",
                        "food_preservation",
                        "salt",
                        "salting",
                        "preservation",
                        "nutrition",
                        "seasoning"
                    ],
                    "learn": [
                        "food_storage",
                        "food_safety"

                    ],
                    "get": "preserved_food",
                    "displayName": "Fumer"
                },
                // "salt": {
                //     "requiresOneOf": [
                //     ],
                //     "learn": [
                //     ],
                //     "get": "preserved_food",
                //     "displayName": "Saler"
                // }
            }
        },
        "medicine": {
            "resourceName": "medicine",
            "imageName": "medicine",
            "displayName": "Préparation médicinale",
            "category": "medicine",
            "regeneration": 1,
            "actions": {
                "improve": {
                    "requiresOneOf": [
                        "chemistry",
                        "herbalism",
                        "experimentation",
                        "poisoning"
                    ],
                    "learn": [
                        "medicinal_preparations",
                        "dosage"
                    ],
                    "get": "medicine",
                    "displayName": "Améliorer"
                },
                "test": {
                    "requiresOneOf": [
                        "science",
                        // "medicine",
                        "observation",
                        "pharmacology"
                    ],
                    "learn": [
                        "dosage",
                        // "medicine",
                        "experimentation"
                    ],
                    "get": "science",
                    "displayName": "Tester"
                },
                // "analyze": {
                //     "requiresOneOf": [
                //     ],
                //     "learn": [
                //     ],
                //     "get": "science",
                //     "displayName": "Analyser"
                // },
            }
        },
        "iron_ore": {
            "resourceName": "iron_ore",
            "imageName": "iron_ore",
            "displayName": "Minerai de fer",
            "category": "raw_material",
            "regeneration": 1,
            "actions": {
                "collect": {
                    "requiresOneOf": [],
                    "learn": [
                        "mineral_identification",
                        "geology",
                        "ore_processing"
                    ],
                    "get": "iron_ore",
                    "displayName": "Extraire"
                },
                "smelt": {
                    "requiresOneOf": [
                        "fire",
                        "charcoal",
                        "metallurgy",
                        "smelting",
                        "ore_processing",
                        // "iron_working"
                    ],
                    "learn": [],
                    "get": "iron",
                    "displayName": "Réduire"
                }
            }
        },
        "iron": {
            "resourceName": "iron",
            "imageName": "iron",
            "displayName": "Fer",
            "category": "building_material",
            "regeneration": 1,
            "actions": {
                "forge": {
                    "requiresOneOf": [
                    ],
                    "learn": [
                    ],
                    "get": "iron",
                    "displayName": "Forger"
                },
                "hammer": {
                    "requiresOneOf": [
                        "forging",
                        "heat",
                        "metallurgy",
                        // "iron_working"
                    ],
                    "learn": [
                        // "iron_working",
                        // "forging",
                        "hammering",
                        "tempering"
                    ],
                    "get": "tool",
                    "displayName": "Marteler"
                },
                "alloy": {
                    "requiresOneOf": [
                        "alloying",
                        "metallurgy",
                        "chemistry"
                    ],
                    "learn": [
                        "material_science"
                    ],
                    "get": "steel",
                    "displayName": "Allier"
                }
            }
        },
        "steel": {
            "resourceName": "steel",
            "imageName": "steel",
            "displayName": "Acier",
            "category": "building_material",
            "regeneration": 1,
            "actions": {
                "temper": {
                    "requiresOneOf": [
                        "smithing",
                        "steelworking"
                    ],
                    "learn": [
                        "metallurgy",
                        "tempering"
                    ],
                    "get": "steel",
                    "displayName": "Tremper"
                },
                "forge": {
                    "requiresOneOf": [
                        "smithing",
                        "metalworking",
                        "fire",
                        "metalworking",
                        "machining",
                        "tools"
                    ],
                    "learn": [
                        "forging",
                        "steelworking"
                    ],
                    "get": "tool",
                    "displayName": "Forger"
                },
                // "machine": {
                //     "requiresOneOf": [
                //     ],
                //     "learn": [],
                //     "get": "tool",
                //     "displayName": "Usiner"
                // }
            }
        },
        "copper_ore": {
            "resourceName": "copper_ore",
            "imageName": "copper_ore",
            "displayName": "Minerai de cuivre",
            "category": "raw_material",
            "regeneration": 1,
            "actions": {
                "collect": {
                    "requiresOneOf": [],
                    "learn": [
                        "geology",
                        "mineral_identification",
                        "ore_processing"
                    ],
                    "get": "copper_ore",
                    "displayName": "Extraire"
                },
                "smelt": {
                    "requiresOneOf": [
                        "ore_processing",
                        "fire",
                        "charcoal",
                        "metallurgy",
                        "smelting"
                    ],
                    "learn": [],
                    "get": "copper",
                    "displayName": "Fondre"
                }
            }
        },
        "copper": {
            "resourceName": "copper",
            "imageName": "copper",
            "displayName": "Cuivre",
            "category": "building_material",
            "regeneration": 1,
            "actions": {
                "hammer": {
                    "requiresOneOf": [],
                    "learn": [
                        "hammering",
                        "metalworking"
                    ],
                    "get": "copper",
                    "displayName": "Marteler"
                },
                "cast": {
                    "requiresOneOf": [
                        "casting",
                        "molds",
                        "metallurgy"
                    ],
                    "learn": [
                        "metalworking"
                    ],
                    "get": "tool",
                    "displayName": "Couler"
                },
                "alloy": {
                    "requiresOneOf": [
                        "alloying",
                        "metallurgy",
                        "bronze"
                    ],
                    "learn": [
                        "material_science"
                    ],
                    "get": "bronze",
                    "displayName": "Allier"
                }
            }
        },
        "bronze": {
            "resourceName": "bronze",
            "imageName": "bronze",
            "displayName": "Bronze",
            "category": "building_material",
            "regeneration": 1,
            "actions": {
                "polish": {
                    "requiresOneOf": [
                        "polishing",
                        "metalworking",
                        "tools"
                    ],
                    "learn": [
                        "material_science"
                    ],
                    "get": "bronze",
                    "displayName": "Polir"
                },
                "hammer": {
                    "requiresOneOf": [
                        "casting",
                        "molds",
                        "metallurgy"
                    ],
                    "learn": [
                        "bronze",
                        "hammering",
                        "metalworking",
                        "alloying"

                    ],
                    "get": "tool",
                    "displayName": "Marteler"
                },
                // "cast": {
                //     "requiresOneOf": [
                //     ],
                //     "learn": [
                //     ],
                //     "get": "tool",
                //     "displayName": "Couler"
                // },
            }
        },
        "limestone": {
            "resourceName": "limestone",
            "imageName": "limestone",
            "displayName": "Calcaire",
            "category": "building_material",
            "regeneration": 1,
            "actions": {
                "collect": {
                    "requiresOneOf": [],
                    "learn": [
                        "geology",
                        "quarrying",
                        "stone_working",
                        "material_science"
                    ],
                    "get": "limestone",
                    "displayName": "Extraire"
                },
                "burn": {
                    "requiresOneOf": [
                        "fire",
                        "heat",
                        "kiln",
                        "smelting"
                    ],
                    "learn": [
                        "lime",
                        "chemistry",
                        "temperature"
                    ],
                    "get": "lime",
                    "displayName": "Calciner"
                }
            }
        },
        "lime": {
            "resourceName": "lime",
            "imageName": "lime",
            "displayName": "Chaux",
            "category": "comfort",
            "regeneration": 1,
            "actions": {
                "analyze": {
                    "requiresOneOf": [
                        "chemistry",
                        "science",
                        "material_science"
                    ],
                    "learn": [],
                    "get": "lime",
                    "displayName": "Analyser"
                },
                "mix": {
                    "requiresOneOf": [],
                    "learn": [
                        "construction",
                        "chemistry"
                    ],
                    "get": "mortar",
                    "displayName": "Mélanger"
                },
                "plaster": {
                    "requiresOneOf": [
                        "construction",
                        "masonry",
                        "lime"
                    ],
                    "learn": [
                        "architecture",
                        "waterproofing"
                    ],
                    "get": "plaster",
                    "displayName": "Enduire"
                }
            }
        },
        "plaster": {
            "resourceName": "plaster",
            "imageName": "plaster",
            "displayName": "Plâtre",
            "category": "building_material",
            "regeneration": 1,
            "actions": {
                "produce": {
                    "requiresOneOf": [],
                    "learn": [
                        "architecture",
                        "ceramics",
                        "temperature",
                        "material_science"
                    ],
                    "get": "plaster",
                    "displayName": "Produire"
                }
            }
        },
        "mortar": {
            "resourceName": "mortar",
            "imageName": "mortar",
            "displayName": "Mortier",
            "category": "building_material",
            "regeneration": 1,
            "actions": {
                "produce": {
                    "requiresOneOf": [],
                    "learn": [
                        "masonry",
                        "construction",
                        "architecture",
                        "architecture",
                        "construction",
                        "material_science"
                    ],
                    "get": "mortar",
                    "displayName": "Produire"
                }
            }
        },
        "bricks": {
            "resourceName": "bricks",
            "imageName": "bricks",
            "displayName": "Briques",
            "category": "building_material",
            "regeneration": 1,
            "actions": {
                "produce": {
                    "requiresOneOf": [],
                    "learn": [
                        "masonry",
                        "construction",
                        "architecture",
                        "architecture",
                        "construction",
                        "material_science"
                    ],
                    "get": "bricks",
                    "displayName": "Produire"
                }
            }
        },
        "containers": {
            "resourceName": "containers",
            "imageName": "containers",
            "displayName": "Récipients",
            "category": "comfort",
            "regeneration": 1,
            "actions": {
                "improve": {
                    "requiresOneOf": [
                        "pottery",
                        "ceramics",
                        "material_science",
                        "food_safety"
                    ],
                    "learn": [
                        "storage",
                        "crafting"
                    ],
                    "get": "containers",
                    "displayName": "Améliorer"
                },
                "fill": {
                    "requiresOneOf": [
                        "food_storage",
                        "preservation",
                        "ceramics"
                    ],
                    "learn": [
                        "storage",
                        "water_storage",
                        "containers",
                        "food_safety"

                    ],
                    "get": "preserved_food",
                    "displayName": "Remplir"
                },
                // "preserve": {
                //     "requiresOneOf": [
                //     ],
                //     "learn": [
                //     ],
                //     "get": "preserved_food",
                //     "displayName": "Conserver"
                // },
            }
        },
        "compost": {
            "resourceName": "compost",
            "imageName": "compost",
            "displayName": "Compost",
            "category": "energy",
            "regeneration": 1,
            "actions": {
                "improve": {
                    "requiresOneOf": [
                    ],
                    "learn": [
                    ],
                    "get": "compost",
                    "displayName": "Améliorer"
                },
                "complete": {
                    "requiresOneOf": [
                        "experimentation",
                        "ecology",
                        // "soil_quality"
                    ],
                    "learn": [
                        "fertilization",
                        "soil_quality",
                        "agriculture",
                        "fertilization"
                    ],
                    "get": "soil",
                    "displayName": "Complèter"
                },
                "analyze": {
                    "requiresOneOf": [
                        "science",
                        "soil",
                        "agriculture"
                    ],
                    "learn": [
                        "soil_quality",
                        "chemistry",
                        "ecology"
                    ],
                    "get": "science",
                    "displayName": "Analyser"
                }
            }
        },
        "soil": {
            "resourceName": "soil",
            "imageName": "soil",
            "displayName": "Sol",
            "category": "energy",
            "regeneration": 1,
            "actions": {
                "sample": {
                    "requiresOneOf": [
                    ],
                    "learn": [
                    ],
                    "get": "soil",
                    "displayName": "Prélever"
                },
                "observe": {
                    "requiresOneOf": [
                        "sampling",
                        "science",
                        "geology"
                    ],
                    "learn": [
                        "soil",
                        "observation",
                        "ecology",
                        "soil_quality",
                        "chemistry"
                    ],
                    "get": "science",
                    "displayName": "Observer"
                },
                "cultivate": {
                    "requiresOneOf": [
                        "agriculture",
                        "cultivation",
                        "soil_quality",
                        "fertilization"
                    ],
                    "learn": [
                        "irrigation"
                    ],
                    "get": "wild_wheat",
                    "displayName": "Cultiver"
                }
            }
        },
        "ceramics": {
            "resourceName": "ceramics",
            "imageName": "ceramics",
            "displayName": "Céramiques",
            "category": "comfort",
            "regeneration": 1,
            "actions": {
                "shape": {
                    "requiresOneOf": [
                        "pottery",
                        "crafting",
                        "clay"
                    ],
                    "learn": [
                        "ceramics"
                    ],
                    "get": "pottery",
                    "displayName": "Façonner"
                },
                "fire": {
                    "requiresOneOf": [
                        "fire",
                        "pottery",
                        "combustion",
                        "oven"
                    ],
                    "learn": [
                        "kiln",
                        "ceramics"
                    ],
                    "get": "ceramics",
                    "displayName": "Cuire"
                },
                "analyze": {
                    "requiresOneOf": [
                        "geology",
                        "science",
                        "material_identification",
                        "clay_identification"
                    ],
                    "learn": [
                        "material_science",
                        "ceramics",
                        "classification"
                    ],
                    "get": "science",
                    "displayName": "Analyser"
                }
            }
        },
        "rope": {
            "resourceName": "rope",
            "imageName": "rope",
            "displayName": "Corde",
            "category": "building_material",
            "regeneration": 1,
            "actions": {
                "weave": {
                    "requiresOneOf": [
                        "weaving",
                        "textile",
                        "cordage"
                    ],
                    "learn": [
                        "strength",
                        "knots",
                        "construction"
                    ],
                    "get": "rope",
                    "displayName": "Tresser"
                },
                "sail": {
                    "requiresOneOf": [
                        "sailing",
                        "textile",
                        "navigation"
                    ],
                    "learn": [],
                    "get": "sail",
                    "displayName": "Fabriquer une voile"
                }
            }
        },
        "wool": {
            "resourceName": "wool",
            "imageName": "wool",
            "displayName": "Laine",
            "category": "comfort",
            "regeneration": 1,
            "actions": {
                "collect": {
                    "requiresOneOf": [],
                    "learn": [
                        "animal_husbandry",
                        "textile",
                        "animal_nutrition"
                    ],
                    "get": "wool",
                    "displayName": "Tondre"
                },
                "spin": {
                    "requiresOneOf": [
                        "spinning",
                        "textile",
                        "tools"
                    ],
                    "learn": [
                        "weaving"
                    ],
                    "get": "rope",
                    "displayName": "Filer"
                },
                "felt": {
                    "requiresOneOf": [
                        "textile",
                        "crafting",
                        "experimentation",
                        "clothing"
                    ],
                    "learn": [
                        "material_science"
                    ],
                    "get": "clothes",
                    "displayName": "Feutrer"
                }
            }
        },
        "tool": {
            "resourceName": "tool",
            "imageName": "tool",
            "displayName": "Outils",
            "category": "tool",
            "regeneration": 1,
            "actions": {
                "craft": {
                    "requiresOneOf": [
                        "metalworking",
                        "woodworking",
                        "timber",
                        "adhesives",
                        "hammering",
                        "experimentation",
                        "material_science",
                    ],
                    "learn": [
                        "crafting",
                        "tools",
                        "repair",
                    ],
                    "get": "tool",
                    "displayName": "Fabriquer"
                }
            }
        },
        "ancient_metal": {
            "resourceName": "ancient_metal",
            "imageName": "ancient_metal",
            "displayName": "Métal ancien",
            "category": "building_material",
            "regeneration": 1,
            "actions": {
                "collect": {
                    "requiresOneOf": [],
                    "learn": [
                        "archaeology",
                        "material_science"
                    ],
                    "get": "ancient_metal",
                    "displayName": "Récupérer"
                },
                "examine": {
                    "requiresOneOf": [
                        "archaeology",
                        "observation",
                        "science",
                        "ancient_world"
                    ],
                    "learn": [
                        "metallurgy"
                    ],
                    "get": "science",
                    "displayName": "Examiner"
                },
                "recycle": {
                    "requiresOneOf": [
                        "metallurgy",
                        "repair"
                    ],
                    "learn": [
                        "recycling",
                        "material_science",
                        "metalworking"
                    ],
                    "get": "iron",
                    "displayName": "Recycler"
                }
            }
        },
        "ancient_glass": {
            "resourceName": "ancient_glass",
            "imageName": "ancient_glass",
            "displayName": "Verre ancien",
            "category": "building_material",
            "regeneration": 1,
            "actions": {
                "collect": {
                    "requiresOneOf": [],
                    "learn": [
                        "archaeology",
                        "glassmaking",
                        "silica",
                        "glass_working"
                    ],
                    "get": "ancient_glass",
                    "displayName": "Récupérer"
                },
                "examine": {
                    "requiresOneOf": [
                        "archaeology",
                        "science",
                        "glassmaking",
                        "ancient_world"
                    ],
                    "learn": [
                        "material_science"
                    ],
                    "get": "science",
                    "displayName": "Examiner"
                },
                "recycle": {
                    "requiresOneOf": [
                        "glassmaking",
                        "recycling",
                        "material_science",
                        "glass_working",
                        "repair"
                    ],
                    "learn": [],
                    "get": "glass",
                    "displayName": "Recycler"
                }
            }
        },
        "ancient_plastic": {
            "resourceName": "ancient_plastic",
            "imageName": "ancient_plastic",
            "displayName": "plastique ancien",
            "category": "building_material",
            "regeneration": 1,
            "actions": {
                "recycle": {
                    "requiresOneOf": [
                        "recycling",
                        "chemistry",
                        "repair",
                        "chemistry",
                    ],
                    "learn": [
                        "material_science",
                        "ancient_world"],
                    "get": "ancient_plastic",
                    "displayName": "Recycler"
                }
            }
        },
        "ash": {
            "resourceName": "ash",
            "imageName": "ash",
            "displayName": "Cendres",
            "category": "energy",
            "regeneration": 1,
            "actions": {
                "collect": {
                    "requiresOneOf": [],
                    "learn": [
                        "sanitation",
                        "hygiene",
                        "observation"
                    ],
                    "get": "ash",
                    "displayName": "Collecter"
                },
                "compost": {
                    "requiresOneOf": [
                        "ecology",
                        "soil",
                        "agriculture"
                    ],
                    "learn": [
                        "soil_quality"
                    ],
                    "get": "compost",
                    "displayName": "Composter"
                },
                "soap": {
                    "requiresOneOf": [
                        "hygiene",
                        "chemistry",
                        "sanitation"
                    ],
                    "learn": [],
                    "get": "soap",
                    "displayName": "Fabriquer du savon"
                }
            }
        },
        "science": {
            "resourceName": "science",
            "imageName": "science",
            "displayName": "Science",
            "category": "misc",
            "regeneration": 1,
            "actions": {
                "study": {
                    "requiresOneOf": [],
                    "learn": [
                        "agriculture",
                        "alloying",
                        "ancient_world",
                        "archaeology",
                        "architecture",
                        "baking",
                        "botany",
                        "bronze",
                        "carpentry",
                        "casting",
                        "ceramics",
                        "charcoal",
                        "chemistry",
                        "classification",
                        "clay",
                        "clay_working",
                        "combustion",
                        "construction",
                        "containers",
                        "cooking",
                        "cordage",
                        "crafting",
                        "cultivation",
                        "cutting",
                        "drying",
                        "drying_food",
                        "ecology",
                        "evaporation",
                        "experimentation",
                        "farming",
                        "fermentation",
                        "filtration",
                        "fire",
                        "flint_knapping",
                        "food_storage",
                        "forging",
                        "geology",
                        "glassmaking",
                        "grain_processing",
                        "grinding",
                        "heat",
                        "herbalism",
                        "hydrology",
                        "hygiene",
                        "joining",
                        "kiln",
                        "kiln_firing",
                        "leatherworking",
                        "lime",
                        "loom",
                        "machining",
                        "masonry",
                        "material_identification",
                        "material_science",
                        "measurement",
                        "medicinal_plants",
                        // "medicine",
                        "metallurgy",
                        "metalworking",
                        "microbiology",
                        "milling",
                        "mineral_identification",
                        "molds",
                        "navigation",
                        "observation",
                        "ore_processing",
                        "plant_reproduction",
                        "plants",
                        "polishing",
                        "pottery",
                        "preservation",
                        "recycling",
                        "resin",
                        "sailing",
                        "salt",
                        "salt_preservation",
                        "salting",
                        "sampling",
                        "sanitation",
                        "science",
                        "seed_selection",
                        "seeds",
                        "sewing",
                        "shaping",
                        "smithing",
                        "smoking_food",
                        "soil",
                        "soil_quality",
                        "spinning",
                        "steelworking",
                        "stone_knapping",
                        "stone_working",
                        "storage",
                        "tanning",
                        "temperature",
                        "textile",
                        "tools",
                        "water_quality",
                        "water_storage",
                        "waterproofing",
                        "weaving",
                        "woodworking"
                    ],
                    "get": "science",
                    "displayName": "Étudier"
                }
            }
        },
        "soap": {
            "resourceName": "soap",
            "imageName": "soap",
            "displayName": "Savon",
            "category": "comfort",
            "regeneration": 1,
            "actions": {
                "produce": {
                    "requiresOneOf": [],
                    "learn": [],
                    "get": "soap",
                    "displayName": "Produire"
                }
            }
        },
        "beer": {
            "resourceName": "beer",
            "imageName": "beer",
            "displayName": "Bière",
            "category": "comfort",
            "regeneration": 1,
            "actions": {
                "produce": {
                    "requiresOneOf": [],
                    "learn": [],
                    "get": "beer",
                    "displayName": "Produire"
                }
            }
        },
        "clothes": {
            "resourceName": "clothes",
            "imageName": "clothes",
            "displayName": "Vêtements",
            "category": "comfort",
            "regeneration": 1,
            "actions": {
                "produce": {
                    "requiresOneOf": [],
                    "learn": [],
                    "get": "clothes",
                    "displayName": "Produire"
                }
            }
        },
        "preserved_food": {
            "resourceName": "preserved_food",
            "imageName": "preserved_food",
            "displayName": "Conserves",
            "category": "food",
            "regeneration": 1,
            "actions": {
                "produce": {
                    "requiresOneOf": [],
                    "learn": [],
                    "get": "preserved_food",
                    "displayName": "Produire"
                }
            }
        },
        "sail": {
            "resourceName": "sail",
            "imageName": "sail",
            "displayName": "Voiles",
            "category": "misc",
            "regeneration": 1,
            "actions": {
                "produce": {
                    "requiresOneOf": [],
                    "learn": [],
                    "get": "sail",
                    "displayName": "Produire"
                }
            }
        },
        "oil": {
            "resourceName": "oil",
            "imageName": "oil",
            "displayName": "Pétrole",
            "category": "misc",
            "regeneration": 1,
            "actions": {
                "recycle": {
                    "requiresOneOf": [],
                    "learn": [],
                    "get": "oil",
                    "displayName": "Recycler"
                }
            }
        },
        "electronics": {
            "resourceName": "electronics",
            "imageName": "electronics",
            "displayName": "Électronique",
            "category": "misc",
            "regeneration": 1,
            "actions": {
                "recycle": {
                    "requiresOneOf": [],
                    "learn": [],
                    "get": "electronics",
                    "displayName": "Recycler"
                }
            }
        },
        "concrete": {
            "resourceName": "concrete",
            "imageName": "concrete",
            "displayName": "Béton",
            "category": "building_material",
            "regeneration": 1,
            "actions": {
                "recycle": {
                    "requiresOneOf": [],
                    "learn": [],
                    "get": "concrete",
                    "displayName": "Recycler"
                }
            }
        },
        "animals": {
            "resourceName": "animals",
            "imageName": "animals",
            "displayName": "Animaux",
            "category": "living",
            "regeneration": 1,
            "actions": {
                "study": {
                    "requiresOneOf": [
                        "animal_husbandry",
                        "animal_nutrition",
                        "domestication"
                    ],
                    "learn": [
                        "tanning"
                    ],
                    "get": "animals",
                    "displayName": "Étudier"
                },
                "hunt": {
                    "requiresOneOf": [],
                    "learn": [
                        "animal_husbandry",
                        "tanning",
                        "domestication"
                    ],
                    "get": "meat",
                    "displayName": "Chasser"
                },
                "domesticate": {
                    "requiresOneOf": [
                        "animal_husbandry",
                        "animal_nutrition",
                        "domestication",
                        "timber"
                    ],
                    "learn": [
                        "hide_processing",
                        "leatherworking",
                        "weaving"
                    ],
                    "get": "domesticated_animals",
                    "displayName": "Domestiquer"
                }
            }
        },
        "domesticated_animals": {
            "resourceName": "domesticated_animals",
            "imageName": "domesticated_animals",
            "displayName": "Animaux domestiqués",
            "category": "living",
            "regeneration": 1,
            "actions": {
                "slaughter": {
                    "requiresOneOf": [
                        "animal_husbandry",
                        "animal_nutrition",
                        "domestication"
                    ],
                    "learn": [
                        "anatomy",
                        "tanning"
                    ],
                    "get": "domesticated_animals",
                    "displayName": "Abattre"
                },
                "shear": {
                    "requiresOneOf": [],
                    "learn": [
                        "textile",
                        "tools"
                    ],
                    "get": "wool",
                    "displayName": "Raser"
                },
                "skin": {
                    "requiresOneOf": [
                        "animal_husbandry",
                        "animal_nutrition",
                        "domestication",
                        "leatherworking"
                    ],
                    "learn": [],
                    "get": "hide",
                    "displayName": "Dépecer"
                }
            }
        },
        "alcohol": {
            "resourceName": "alcohol",
            "imageName": "alcohol",
            "displayName": "Alcool",
            "category": "comfort",
            "regeneration": 1,
            "actions": {
                "produce": {
                    "requiresOneOf": [],
                    "learn": [
                        "hygiene",
                        "pharmacology"
                    ],
                    "get": "alcohol",
                    "displayName": "Produire"
                }
            }
        },
        "fermented_drink": {
            "resourceName": "fermented_drink",
            "imageName": "fermented_drink",
            "displayName": "Boisson fermentée",
            "category": "food",
            "regeneration": 1,
            "actions": {
                "produce": {
                    "requiresOneOf": [],
                    "learn": [
                        "heat",
                        "chemistry"
                    ],
                    "get": "fermented_drink",
                    "displayName": "Produire"
                },
                "distill": {
                    "requiresOneOf": [],
                    "learn": [
                        "heat",
                        "chemistry"
                    ],
                    "get": "alcohol",
                    "displayName": "Distiller"
                }
            }
        },
        "fish": {
            "resourceName": "fish",
            "imageName": "fish",
            "displayName": "poisson",
            "category": "food",
            "regeneration": 1,
            "actions": {
                "fish": {
                    "requiresOneOf": [],
                    "learn": [],
                    "get": "fish",
                    "displayName": "Pêcher"
                }
            }
        }
    };

    static categories = {
        food: { categoryName: "food", categoryImageName: "food", categoryDisplayName: "Nourriture", fatigue: 6 },
        tool: { categoryName: "tool", categoryImageName: "tool", categoryDisplayName: "Outils", fatigue: 6 },
        raw_material: { categoryName: "raw_material", categoryImageName: "raw_material", categoryDisplayName: "Matériaux", fatigue: 7 },
        building_material: { categoryName: "building_material", categoryImageName: "building_material", categoryDisplayName: "Matériaux de construction", fatigue: 7 },
        comfort: { categoryName: "comfort", categoryImageName: "comfort", categoryDisplayName: "Confort", fatigue: 7 },
        misc: { categoryName: "misc", categoryImageName: "misc", categoryDisplayName: "Autres", fatigue: 8 },
        energy: { categoryName: "energy", categoryImageName: "energy", categoryDisplayName: "Énergie", fatigue: 8 },
        medicine: { categoryName: "medicine", categoryImageName: "medicine", categoryDisplayName: "Médicaments", fatigue: 7 },
        living: { categoryName: "living", categoryImageName: "living", categoryDisplayName: "Animaux", fatigue: 7 }
    }

    static creatableUnits = [
        "harvester", "explorer", "hunter", "fighter", "archer", "berserker", "druid", "healer"
    ]

    static units = {

        healer: {
            unitName: "healer",
            isHarvester: false,
            range: 2,
            sprite: { imageName: "healer", width: 64, height: 64, radius: 48 },
            hitbox: { type: "circle", radius: 48 },
            unitPrice: {
                food: 3,
                energy: 3
            },
            combatStats: {
                amountOfSummons: 3,
                hp: 80,
                actions: 3,
                powers: {
                    heal: {
                        displayName: "Prière de soins",
                        damage: 0,
                        range: 2,
                        effect: "heal",
                        healAmount: 12,
                        description: "La foi apaise les corps",
                        zone: { type: "circle", size: 0 }
                    },
                    cat: {
                        displayName: "chat",
                        damage: 0,
                        range: 1,
                        effect: "summon",
                        summonName: "cat",
                        description: "Invocation d'un chat (3 nourriture)",
                        zone: { type: "circle", size: 0 },
                        price: { food: 3 }
                    },
                    basicAttack: {
                        displayName: "Insultes",
                        damage: 5,
                        range: 4,
                        description: "Une insulte bien sentie peut retourner le cours d'une bagarre",
                        zone: { type: "circle", size: 0 },
                    }
                }
            },
            description: "Le prêtre aide au moral et peut prodiguer des soins."
        },
        druid: {
            unitName: "druid",
            isHarvester: true,
            range: 2,
            sprite: { imageName: "druid", width: 64, height: 64, radius: 48 },
            hitbox: { type: "circle", radius: 48 },
            unitPrice: {
                food: 3,
                comfort: 3
            },
            combatStats: {
                hp: 80,
                actions: 2,
                powers: {
                    basicAttack: {
                        displayName: "coup de liane",
                        damage: 12,
                        range: 2,
                        effect: "push",
                        inline: true,
                        pushDistance: 1,
                        description: "Un coup de liane pour éloigner les malpropres",
                        zone: { type: "circle", size: 0 }
                    },
                    heal: {
                        displayName: "herbes curatives",
                        damage: 0,
                        range: 0,
                        effect: "heal",
                        healAmount: 9,
                        description: "La nature rend bien des services",
                        zone: { type: "circle", size: 1 }
                    },
                    regenerateNature: {
                        displayName: "régénération",
                        damage: 0,
                        range: 1,
                        effect: "regeneration",
                        regenerationAmount: 1,
                        description: "Des incantations magiques pour encourager la croissance naturelle",
                        zone: { type: "circle", size: 1 }
                    }
                }
            },
            description: "Le druide et sa magie soigne la faune et la flore."
        },
        berserker: {
            unitName: "berserker",
            isHarvester: false,
            range: 2,
            sprite: { imageName: "berserker", width: 64, height: 64, radius: 48 },
            hitbox: { type: "circle", radius: 48 },
            unitPrice: {
                food: 3,
                misc: 3
            },
            combatStats: {
                hp: 120,
                actions: 3,
                amountOfSummons: 1,
                powers: {
                    basicAttack: {
                        displayName: "frappe absorbante",
                        damage: 6,
                        range: 1,
                        effect: "lifesteal",
                        description: "Verser le sang donne un sentiment de puissance",
                        zone: { type: "circle", size: 0 }
                    },
                    attraction: {
                        displayName: "Attirance",
                        damage: 0,
                        range: 4,
                        effect: "attract",
                        attractDistance: 3,
                        inline: true,
                        description: "Viens te battre, mauviette",
                        zone: { type: "circle", size: 0 }
                    },
                    rage: {
                        displayName: "enragement",
                        damage: 0,
                        range: 0,
                        effect: "rage",
                        damage: 18,
                        description: "La souffrance pour s'énergiser",
                        zone: { type: "circle", size: 0 }
                    }
                }
            },
            description: "Le berserke aime exprimer la violence qui l'habite. Il attire les ennemis à lui et n'hésite pas à subir des coups pour en infliger de plus grands."
        },
        archer: {
            unitName: "archer",
            isHarvester: false,
            range: 2,
            sprite: { imageName: "archer", width: 64, height: 64, radius: 48 },
            hitbox: { type: "circle", radius: 48 },
            unitPrice: {
                food: 3,
                medicine: 3
            },
            combatStats: {
                hp: 60,
                actions: 2,
                amountOfSummons: 1,
                powers: {
                    basicAttack: {
                        displayName: "coup de pied",
                        damage: 15,
                        range: 1,
                        effect: "push",
                        pushDistance: 2,
                        description: "Un coup de pied pour éloigner les malpropres",
                        zone: { type: "circle", size: 0 }
                    },
                    heal: {
                        displayName: "herbes curatives",
                        damage: 0,
                        range: 1,
                        effect: "heal",
                        healAmount: 25,
                        description: "Vous connaissez l’athelas ? On l'appelle feuille de roi.",
                        zone: { type: "circle", size: 0 }
                    },
                    frappe: {
                        displayName: "tir de précision",
                        damage: 29,
                        range: 5,
                        inline: true,
                        description: "Un tir à longue distance qui nécessite d'avoir le vent dans le dos",
                        zone: { type: "circle", size: 0 }
                    }
                }
            },
            description: "L'archer garde ses adversaires loin de lui et peut soigner."
        },
        crow: {
            unitName: "crow",
            isHarvester: false,
            range: 1,
            sprite: { imageName: "crow", width: 64, height: 64, radius: 48 },
            hitbox: { type: "circle", radius: 48 },
            unitPrice: {
                food: 1
            },
            combatStats: {
                hp: 10,
                actions: 6,
                powers: {
                    basicAttack: {
                        displayName: "bécot",
                        damage: 9,
                        range: 1,
                        description: "Une attaque peu douloureuse mais mortelle quand elle est subie en grande quantité.",
                        zone: { type: "circle", size: 0 }
                    }
                }
            }
        },
        cat: {
            unitName: "cat",
            isHarvester: false,
            range: 1,
            sprite: { imageName: "cat", width: 64, height: 64, radius: 48 },
            hitbox: { type: "circle", radius: 48 },
            unitPrice: {
                food: 3
            },
            combatStats: {
                hp: 5,
                actions: 4,
                powers: {
                    basicAttack: {
                        displayName: "griffes",
                        damage: 3,
                        range: 1,
                        description: "Une attaque peu douloureuse.",
                        zone: { type: "circle", size: 0 }
                    },
                    licks: {
                        displayName: "coups de langue",
                        damage: 0,
                        effect: "heal",
                        healAmount: 3,
                        range: 1,
                        description: "Un peu de réconfort.",
                        zone: { type: "circle", size: 0 }
                    }
                }
            }
        },
        hunter: {
            unitName: "hunter",
            isHarvester: false,
            range: 2,
            sprite: { imageName: "hunter", width: 64, height: 64, radius: 48 },
            hitbox: { type: "circle", radius: 48 },
            unitPrice: {
                food: 3,
                living: 3
            },
            combatStats: {
                hp: 60,
                actions: 1,
                amountOfSummons: 1,
                powers: {
                    basicAttack: {
                        displayName: "corbeau",
                        damage: 0,
                        range: 1,
                        effect: "summon",
                        summonName: "crow",
                        description: "Invocation d'un corbeau (1 nourriture)",
                        zone: { type: "circle", size: 0 },
                        price: { food: 1 }
                    },
                    motivation: {
                        displayName: "motivation",
                        damage: 0,
                        range: 2,
                        effect: "boostPA",
                        description: "Les encouragements en combat peuvent transformer une défaite en victoire",
                        zone: { type: "circle", size: 0 }
                    },
                    frappe: {
                        displayName: "frappe",
                        damage: 35,
                        range: 1,
                        description: "La façon la plus simple d'exprimer de la violence : sans retenue ni cible précise",
                        zone: { type: "circle", size: 1 }
                    }
                }
            },
            description: "Le chasseur dresse des corbeaux pour accomplir ses sales besognes à sa place."
        },
        explorer: {
            unitName: "explorer",
            isHarvester: false,
            range: 3,
            sprite: { imageName: "explorer", width: 64, height: 64, radius: 48 },
            hitbox: { type: "circle", radius: 48 },
            unitPrice: {
                food: 3,
                tool: 3
            },
            combatStats: {
                hp: 100,
                actions: 3,
                powers: {
                    basicAttack: {
                        displayName: "transposition",
                        damage: 0,
                        range: 3,
                        effect: "transposition",
                        description: "Une ruse permettant de prendre la place d'une autre entité",
                        zone: { type: "circle", size: 0 }
                    },
                    vision: {
                        displayName: "vision",
                        damage: 0,
                        range: 5,
                        effect: "vision",
                        description: "Interprétation des histoires locales permettant d'obtenir des informations sur des lieux éloignés",
                        zone: { type: "circle", size: 0 }
                    },
                    frappe: {
                        displayName: "frappe",
                        damage: 5,
                        range: 1,
                        effect: "ral",
                        description: "La façon la plus simple d'exprimer de la violence",
                        zone: { type: "circle", size: 0 }
                    }
                }
            },
            description: "L'espion parcourt les landes à la recherche d'informations. Il est capable d'interprêter les histoires racontées par les passants et de ruser pour prendre la place d'autrui."
        },
        harvester: {
            unitName: "harvester",
            isHarvester: true,
            range: 2,
            sprite: { imageName: "harvester", width: 64, height: 64, radius: 48 },
            hitbox: { type: "circle", radius: 48 },
            unitPrice: {
                food: 3,
                raw_material: 3
            },
            combatStats: {
                hp: 80,
                actions: 4,
                amountOfSummons: 1,
                powers: {
                    basicAttack: {
                        displayName: "Coup de fourche",
                        damage: 18,
                        range: 1,
                        description: "Les outils ne sont pas des armes, leurs coups font néanmoins très mal",
                        zone: { type: "circle", size: 0 }
                    },
                    sandThrow: {
                        displayName: "Tir de fronde",
                        damage: 9,
                        range: 2,
                        description: "Une arme de chasse archaïque mais bien utilisée",
                        zone: { type: "circle", size: 0 }
                    },
                    campfire: {
                        displayName: "feu de camp",
                        damage: 0,
                        range: 1,
                        effect: "summon",
                        summonName: "campfire",
                        description: "Monter un campement (5 énergie, 5 confort)",
                        zone: { type: "circle", size: 0 },
                        price: { comfort: 5, energy: 5 }
                    }
                }
            },
            description: "Le villageois s'occupe des récoltes."
        },
        fighter: {
            unitName: "fighter",
            isHarvester: false,
            range: 2,
            sprite: { imageName: "fighter", width: 64, height: 64, radius: 48 },
            hitbox: { type: "circle", radius: 48 },
            unitPrice: {
                food: 3,
                building_material: 3
            },
            combatStats: {
                hp: 120,
                actions: 3,
                powers: {
                    basicAttack: {
                        displayName: "coup d'épée",
                        damage: 35,
                        range: 1,
                        description: "Comme son nom l'indique",
                        zone: { type: "circle", size: 0 }
                    },
                    jump: {
                        displayName: "bond",
                        damage: 0,
                        range: 2,
                        effect: "jump",
                        description: "Un gigantesque bond permettant d'atteindre l'ennemi où qu'il se cache",
                        zone: { type: "circle", size: 0 }
                    },
                    taille: {
                        displayName: "taille",
                        damage: 22,
                        range: 1,
                        zone: { type: "circle", size: "1" },
                        description: "Un large coup (maladroit) qui peut atteindre plusieurs adversaires"
                    }
                }
            },
            description: "Le guerrier est capable de se mouvoir très rapidement et de frapper fort quand la situation l'exige."
        },
        campfire: {
            unitName: "campfire",
            sprite: { imageName: "campfire", width: 170, height: 170, radius: 100 },
            combatStats: {
                hp: 200,
            }
        }
    }

    static biomeNamesForGeneration = [
        "city", "island", "swamp", "mountain", "forest"
    ];
    static biomes = {
        desert: {
            biomeName: "desert",
            degradation: "desert",
            imageName: "desert"
        },
        broussailles: {
            biomeName: "broussailles",
            degradation: "desert",
            imageName: "broussailles",
        },
        butte: {
            biomeName: "butte",
            degradation: "desert",
            imageName: "butte",
        },
        friche: {
            biomeName: "friche",
            degradation: "desert",
            imageName: "friche",
        },
        greve: {
            biomeName: "greve",
            degradation: "desert",
            imageName: "greve",
        },
        landes: {
            biomeName: "landes",
            degradation: "desert",
            imageName: "landes",
        },

        plains: {
            biomeName: "plains",
            degradation: "landes",
            imageName: "plains",
            attribute: "elevation",
            amount: 0,
            propagation: { min: 1, max: 1 },
            minimum: 0,
            treshold: 0.0,
            amountOfResources: 1,
            resources: [
                "nothing",
                "animals",
                "sandstone",
                "flint",
                "plants",
                "wild_wheat",
            ]
        },
        swamp: {
            biomeName: "swamp",
            degradation: "broussailles",
            imageName: "swamp",
            attribute: "humidity",
            amount: 2,
            propagation: { min: 0.15, max: 0.18 },
            minimum: 0,
            treshold: 0.5,
            amountOfResources: 1,
            resources: [
                "water",
                "mushrooms",
                "clay",
            ]
        },
        island: {
            biomeName: "island",
            degradation: "greve",
            imageName: "island",
            attribute: "humidity",
            amount: 2,
            propagation: { min: 0.15, max: 0.18 },
            minimum: 0,
            treshold: 0.75,
            amountOfResources: 1,
            resources: [
                "saltwater",
                "sand",
                "fish"
            ]
        },
        forest: {
            biomeName: "forest",
            degradation: "friche",
            imageName: "forest",
            attribute: "life",
            amount: 10,
            propagation: { min: 0.15, max: 0.18 },
            minimum: 0,
            treshold: 0.4,
            amountOfResources: 1,
            resources: [
                "wood",
                "fruits",
                "animals"
            ]
        },
        mountain: {
            biomeName: "mountain",
            degradation: "butte",
            imageName: "mountain",
            attribute: "elevation",
            amount: 3,
            propagation: { min: 0.15, max: 0.18 },
            minimum: 0,
            treshold: 0.45,
            amountOfResources: 1,
            resources: [
                "wood",
                "animals",
                "fruits",
                "iron_ore",
                "copper_ore",
                "limestone",
                "flint",
                "nothing",
            ]
        },
        city: {
            biomeName: "city",
            degradation: "city",
            imageName: "city",
            attribute: "humanInfluence",
            amount: 10,
            propagation: { min: 0.99, max: 0.99 },
            minimum: 0,
            treshold: 0.99,
            amountOfResources: 3,
            resources: [
                "ancient_metal",
                "ancient_plastic",
                "ancient_glass",
                "concrete",
                "electronics",
                "oil"
            ]
        }
    };
}