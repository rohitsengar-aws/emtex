
import imgFeedGrinder from "@/assets/ag/feed-grinder.png.asset.json";
import imgRiceMillProMax from "@/assets/ag/combined-mini-rice-mill-pro-max.jpg.asset.json";
import imgRiceMillUltraProMax from "@/assets/ag/rice-mill-ultra-pro-max.jpg.asset.json";
import imgMiniRiceMachine from "@/assets/ag/mini-rice-machine-transparent.png.asset.json";
import imgCombinedRiceMillPlant from "@/assets/ag/combined-rice-mill-plant-v4.jpg.asset.json";
import imgPowerWeeder from "@/assets/ag/power-weeder.png.asset.json";
import imgRiceTransplanter from "@/assets/ag/rice-transplanter.png.asset.json";
import imgOilExpeller from "@/assets/ag/oil-expeller.png.asset.json";
import imgTempControlOilExpeller from "@/assets/ag/temperature-control-oil-expeller.png.asset.json";
import imgHydraulicOilPress from "@/assets/ag/hydraulic-oil-press.png.asset.json";
import imgScrewConveyor from "@/assets/ag/screw-conveyor.png.asset.json";
import imgOilRoster from "@/assets/ag/oil-roster.png.asset.json";
import imgOilFilter from "@/assets/ag/oil-filter.png.asset.json";
import imgPetFishFeedExtruder from "@/assets/ag/pet-fish-feed-extruder.png.asset.json";
import imgFeedDryer from "@/assets/ag/feed-dryer.png.asset.json";
import imgFeedMixer from "@/assets/ag/feed-mixer.png.asset.json";
import imgSpiceGrinder from "@/assets/ag/spice-grinder.png.asset.json";
import imgCattleFeedPelletMachine from "@/assets/ag/cattle-feed-pellet-machine.png.asset.json";
import imgBiomassPelletMachine from "@/assets/ag/biomass-pellet-machine.png.asset.json";
import imgBiomassDryer from "@/assets/ag/biomass-dryer.png.asset.json";
import imgHammerMill from "@/assets/ag/hammer-mill.png.asset.json";
import imgHydraulicRockBreaker from "@/assets/products/rock-breaker-v6.png.asset.json";
import imgScrewCompressor from "@/assets/products/screw-compressor.png.asset.json";
import imgFoodElectricDehydrator from "@/assets/food/electric-dehydrator.png.asset.json";
import imgFoodSolarDryer from "@/assets/food/solar-dryer.png.asset.json";
import imgFoodHeatPumpDryer from "@/assets/food/heat-pump-dryer.png.asset.json";
import imgFoodFreezeDryer from "@/assets/food/freeze-dryer.png.asset.json";
import imgFoodSlicer from "@/assets/food/slicer.png.asset.json";
import imgFoodGrinder from "@/assets/food/grinder.png.asset.json";
import imgFoodSpiceGrinder from "@/assets/food/spice-grinder.png.asset.json";
import imgFoodManualSlicer from "@/assets/food/manual-vegetable-slicer.png.asset.json";
import imgFoodPasta from "@/assets/food/pasta-machine.png.asset.json";
import imgFoodDumpling from "@/assets/food/dumpling-v2.png.asset.json";
import imgFoodNoodle from "@/assets/food/noodle-machine.png.asset.json";
import imgFoodMomo from "@/assets/food/momo.png.asset.json";
import imgFoodGasDeckOven from "@/assets/food/gas-deck-oven.png.asset.json";
import imgFoodElectricDeckOven from "@/assets/food/electric-deck-oven.png.asset.json";
import imgFoodGasPizzaOven from "@/assets/food/gas-pizza-oven.png.asset.json";
import imgFoodElectricPizzaOven from "@/assets/food/electric-pizza-oven.png.asset.json";
import imgFoodPlanetaryMixer from "@/assets/food/planetary-mixer.png.asset.json";
import imgFoodDoughMixer from "@/assets/food/dough-mixer.png.asset.json";
import imgFoodSpiralMixer from "@/assets/food/spiral-mixer.png.asset.json";
import imgFoodBreadSlicer from "@/assets/food/bread-slicer.png.asset.json";
import imgFoodCreamMachine from "@/assets/food/cream-machine.png.asset.json";
import imgFoodSoftyMachine from "@/assets/food/softy-machine.png.asset.json";
import imgFoodSnowflakeMachine from "@/assets/food/snowflake-machine.png.asset.json";

export type Category = "agricultural" | "industrial" | "food" | "bakery" | "ice-cream" | "snowflake-ice" | "rock-breakers" | "compressors";

export interface ProductModel {
  name: string;
  specs: { label: string; value: string }[];
  description: string;
  group?: string;
}

export interface ProductCompatibility {
  title: string;
  note?: string;
  brands: string[];
  rows: { model: string; values: string[] }[];
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  category: Category;
  image: string; // placeholder URL or path
  images?: string[];
  models: ProductModel[];
  accessories?: string[];
  compatibility?: ProductCompatibility;
  isNew?: boolean;
}

export const CATEGORIES: { slug: Category; title: string; description: string }[] = [
  {
    slug: "agricultural",
    title: "Agricultural Machinery",
    description:
      "Rice mills, sorters, blending and fortification equipment engineered for high-throughput agri processing.",
  },
  {
    slug: "industrial",
    title: "Industrial Machinery",
    description:
      "Precision metal-working machines, hydraulics and pneumatics for workshops and heavy industry.",
  },
  {
    slug: "food",
    title: "Food Processing Machinery",
    description:
      "Dehydrators, dryers, extruders and food-processing machinery that meet food-grade standards from grain to packaging.",
  },
  {
    slug: "bakery",
    title: "Bakery Machinery",
    description:
      "Commercial deck ovens, pizza ovens and planetary, dough and spiral mixers for bakeries and patisseries.",
  },
  {
    slug: "ice-cream",
    title: "Ice Cream Machinery",
    description:
      "Table and vertical cream machines, softy machines and snowflake ice machines for cafés and ice cream parlours.",
  },
  {
    slug: "snowflake-ice",
    title: "Snowflake Ice Machinery",
    description:
      "Commercial snowflake ice machines for cafés, dessert shops, restaurants and hotels — fluffy, melt-in-the-mouth ice for premium desserts.",
  },
  {
    slug: "rock-breakers",
    title: "Hydraulic Rock Breakers",
    description:
      "EMTEX YJB series hydraulic rock breakers for excavators and backhoe loaders — from 3-ton compact carriers to 55-ton heavy machines.",
  },
  {
    slug: "compressors",
    title: "Compressors",
    description:
      "SY-series rotary screw air compressors — standard and PM+VFD variants for industrial air supply.",
  },
];

const ph = (label: string) =>
  `https://placehold.co/800x600/c8102e/ffffff/png?text=${encodeURIComponent(label)}`;

export const PRODUCTS: Product[] = [
  // ===== Oil Mill Plant =====
  {
    slug: "oil-expeller",
    name: "Oil Expeller",
    tagline: "Screw-type oil expellers for seeds and nuts — YZS series",
    category: "agricultural",
    image: imgOilExpeller.url,
    isNew: true,
    models: [
      {
        name: "YZS-85",
        description: "Compact screw oil expeller for small-scale crushing operations.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "60-80" },
          { label: "Working Time", value: "1.4-2 T/24 Hr" },
          { label: "Power (KW)", value: "5.5 Kw-4P" },
          { label: "Weight (Kg)", value: "260" },
          { label: "Dimension (MM)", value: "1200(L) * 1400(W) * 900(H)" },
        ],
      },
      {
        name: "YZS-95",
        description: "Mid-capacity oil expeller with dual-motor option.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "150-200" },
          { label: "Working Time", value: "3.5-5 T/24 Hr" },
          { label: "Power (KW)", value: "7.5 / 11 Kw-6P" },
          { label: "Weight (Kg)", value: "530" },
          { label: "Dimension (MM)", value: "1600(L) * 700(W) * 1350(H)" },
        ],
      },
      {
        name: "YZS-105",
        description: "Heavy-duty oil expeller for commercial seed crushing.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "210-300" },
          { label: "Working Time", value: "4-7 T/24 Hr" },
          { label: "Power (KW)", value: "15 Kw-4P" },
          { label: "Weight (Kg)", value: "580" },
          { label: "Dimension (MM)", value: "1650(L) * 700(W) * 1350(H)" },
        ],
      },
      {
        name: "YZS-128",
        description: "Industrial-grade high-throughput oil expeller.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "300-375" },
          { label: "Working Time", value: "7-9 T/24 Hr" },
          { label: "Power (KW)", value: "15 Kw-6P" },
          { label: "Weight (Kg)", value: "720" },
          { label: "Dimension (MM)", value: "2000(L) * 800(W) * 1170(H)" },
        ],
      },
    ],
  },
  {
    slug: "temperature-control-oil-expeller",
    name: "Temperature Control Oil Expeller",
    tagline: "YZS-S series oil expellers with integrated temperature control",
    category: "agricultural",
    image: imgTempControlOilExpeller.url,
    isNew: true,
    models: [
      {
        name: "YZS-85S",
        description: "Compact temperature-controlled oil expeller.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "60-80" },
          { label: "Working Time", value: "1.4-2 T/24 Hr" },
          { label: "Power (KW)", value: "5.5 Kw-4P" },
          { label: "Weight (Kg)", value: "260" },
          { label: "Dimension (MM)", value: "1200(L) * 1400(W) * 900(H)" },
        ],
      },
      {
        name: "YZS-95S",
        description: "Mid-capacity temperature-controlled expeller.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "150-200" },
          { label: "Working Time", value: "3.5-5 T/24 Hr" },
          { label: "Power (KW)", value: "7.5 / 11 Kw-6P" },
          { label: "Weight (Kg)", value: "590" },
          { label: "Dimension (MM)", value: "1600(L) * 700(W) * 1350(H)" },
        ],
      },
      {
        name: "YZS-105S",
        description: "Heavy-duty temperature-controlled expeller.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "210-300" },
          { label: "Working Time", value: "4-7 T/24 Hr" },
          { label: "Power (KW)", value: "15 Kw-4P" },
          { label: "Weight (Kg)", value: "640" },
          { label: "Dimension (MM)", value: "1910(L) * 700(W) * 1350(H)" },
        ],
      },
      {
        name: "YZS-128S",
        description: "Industrial high-throughput temperature-controlled expeller.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "300-375" },
          { label: "Working Time", value: "7-9 T/24 Hr" },
          { label: "Power (KW)", value: "15 Kw-6P" },
          { label: "Weight (Kg)", value: "780" },
          { label: "Dimension (MM)", value: "2000(L) * 800(W) * 1170(H)" },
        ],
      },
    ],
  },
  {
    slug: "hydraulic-oil-press",
    name: "Hydraulic Oil Press",
    tagline: "6YY series hydraulic oil presses for batch cold-pressing",
    category: "agricultural",
    image: imgHydraulicOilPress.url,
    isNew: true,
    models: [
      {
        name: "6YY-17",
        description: "Compact hydraulic oil press for small batches.",
        specs: [
          { label: "Capacity (Kg/batch)", value: "8.5" },
          { label: "Batch Working Time (min)", value: "8-15" },
          { label: "Work Pressure", value: "60Mpa" },
          { label: "Hopper Volume", value: "15.3 L" },
          { label: "Hopper Diameter", value: "230mm" },
          { label: "Hydraulic Cylinder", value: "190mm" },
          { label: "Column Diameter", value: "90mm" },
          { label: "Cake Diameter", value: "170mm" },
          { label: "Single Phase", value: "2.2 KW" },
        ],
      },
      {
        name: "6YY-22",
        description: "Mid-size hydraulic oil press.",
        specs: [
          { label: "Capacity (Kg/batch)", value: "11" },
          { label: "Batch Working Time (min)", value: "10-15" },
          { label: "Work Pressure", value: "60Mpa" },
          { label: "Hopper Volume", value: "21.8 L" },
          { label: "Hopper Diameter", value: "230mm" },
          { label: "Hydraulic Cylinder", value: "200mm" },
          { label: "Column Diameter", value: "100mm" },
          { label: "Cake Diameter", value: "200mm" },
          { label: "Single Phase", value: "2.2 KW" },
        ],
      },
      {
        name: "6YY-32",
        description: "Large-capacity hydraulic oil press.",
        specs: [
          { label: "Capacity (Kg/batch)", value: "16" },
          { label: "Batch Working Time (min)", value: "15-20" },
          { label: "Work Pressure", value: "60Mpa" },
          { label: "Hopper Volume", value: "31 L" },
          { label: "Hopper Diameter", value: "250mm" },
          { label: "Hydraulic Cylinder", value: "250mm" },
          { label: "Column Diameter", value: "120mm" },
          { label: "Cake Diameter", value: "230mm" },
          { label: "Single Phase", value: "4 KW" },
        ],
      },
      {
        name: "6YY-40",
        description: "Industrial high-capacity hydraulic oil press.",
        specs: [
          { label: "Capacity (Kg/batch)", value: "20" },
          { label: "Batch Working Time (min)", value: "15-20" },
          { label: "Work Pressure", value: "60Mpa" },
          { label: "Hopper Volume", value: "38.7 L" },
          { label: "Hopper Diameter", value: "335mm" },
          { label: "Hydraulic Cylinder", value: "270mm" },
          { label: "Column Diameter", value: "150mm" },
          { label: "Cake Diameter", value: "335mm" },
          { label: "Single Phase", value: "4 KW" },
        ],
      },
    ],
  },
  {
    slug: "oil-roster",
    name: "Oil Seed Roster",
    tagline: "Digital temperature-controlled rotary roster for oil seeds",
    category: "agricultural",
    image: imgOilRoster.url,
    isNew: true,
    models: [
      {
        name: "Model 50",
        description: "Stainless-steel rotary roster with digital temperature control.",
        specs: [
          { label: "Heating Method", value: "Digital temperature control" },
          { label: "Power", value: "7200w" },
          { label: "Weight", value: "100 Kg" },
          { label: "Dimension (mm)", value: "1200(L) * 600(W) * 950(H)" },
          { label: "Material", value: "SS 304 cylinder" },
          { label: "Temperature", value: "50-300 degree" },
        ],
      },
    ],
  },
  {
    slug: "oil-filter",
    name: "Oil Filter",
    tagline: "SSG series plate-frame oil filters with gear oil pump",
    category: "agricultural",
    image: imgOilFilter.url,
    isNew: true,
    models: [
      {
        name: "SSG 12*12",
        description: "Compact plate-frame oil filter for small operations.",
        specs: [
          { label: "Capacity (Lt/Hr)", value: "50-60" },
          { label: "Power (KW)", value: "1 HP" },
          { label: "Weight (Kg)", value: "250" },
          { label: "Dimension (MM)", value: "45(L) * 17(W) * 27(H)" },
        ],
      },
      {
        name: "SSG 14*14",
        description: "Mid-size plate-frame oil filter.",
        specs: [
          { label: "Capacity (Lt/Hr)", value: "70-80" },
          { label: "Power (KW)", value: "1 HP" },
          { label: "Weight (Kg)", value: "350" },
          { label: "Dimension (MM)", value: "51(L) * 19(W) * 30(H)" },
        ],
      },
      {
        name: "SSG 16*16",
        description: "Large plate-frame oil filter.",
        specs: [
          { label: "Capacity (Lt/Hr)", value: "80-90" },
          { label: "Power (KW)", value: "1 HP" },
          { label: "Weight (Kg)", value: "490" },
          { label: "Dimension (MM)", value: "60(L) * 21(W) * 32(H)" },
        ],
      },
    ],
  },

  // ===== Pet / Fish Feed =====
  {
    slug: "pet-fish-feed-extruder",
    name: "Pet / Fish Feed Extruder",
    tagline: "DGP series dry-type extruders for floating pet and fish feed",
    category: "agricultural",
    image: imgPetFishFeedExtruder.url,
    isNew: true,
    models: [
      {
        name: "DGP-40",
        description: "Compact dry-type feed extruder for small farms.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "40-50" },
          { label: "Power (KW)", value: "5.5" },
          { label: "Weight (Kg)", value: "320" },
          { label: "Dimension (M)", value: "1.25(L) * 1.03(W) * 1.30(H)" },
        ],
      },
      {
        name: "DGP-50",
        description: "Mid-capacity feed extruder.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "60-80" },
          { label: "Power (KW)", value: "11" },
          { label: "Weight (Kg)", value: "400" },
          { label: "Dimension (M)", value: "1.28(L) * 1.03(W) * 1.20(H)" },
        ],
      },
      {
        name: "DGP-60",
        description: "Large-capacity feed extruder.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "120-150" },
          { label: "Power (KW)", value: "15" },
          { label: "Weight (Kg)", value: "480" },
          { label: "Dimension (M)", value: "1.45(L) * 0.95(W) * 1.43(H)" },
        ],
      },
      {
        name: "DGP-70",
        description: "Industrial high-capacity feed extruder.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "180-250" },
          { label: "Power (KW)", value: "18.5" },
          { label: "Weight (Kg)", value: "600" },
          { label: "Dimension (M)", value: "1.60(L) * 1.40(W) * 1.45(H)" },
        ],
      },
    ],
  },
  {
    slug: "feed-dryer",
    name: "Feed Dryer",
    tagline: "Stainless-steel batch dryer for extruded feed",
    category: "agricultural",
    image: imgFeedDryer.url,
    isNew: true,
    models: [
      {
        name: "VD-75",
        description: "Stainless-steel batch dryer with low fan power consumption.",
        specs: [
          { label: "Main Motor Power", value: "6kw" },
          { label: "Fan Power", value: "0.5KW" },
          { label: "Capacity", value: "75 kg/batch" },
          { label: "Dimension (mm)", value: "1050(L) * 670(W) * 1780(H)" },
          { label: "Weight", value: "85 kg" },
          { label: "Drying Time", value: "20-30 minutes/time" },
          { label: "Material", value: "Stainless Steel" },
        ],
      },
    ],
  },

  // ===== Cattle Feed =====
  {
    slug: "cattle-feed-pellet-machine",
    name: "Cattle Feed Pellet Machine",
    tagline: "BH series flat-die pellet machines for cattle and livestock feed",
    category: "agricultural",
    image: imgCattleFeedPelletMachine.url,
    isNew: true,
    models: [
      {
        name: "BH-150",
        description: "Compact cattle feed pellet machine.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "60-80" },
          { label: "Power (KW)", value: "3" },
          { label: "Weight (Kg)", value: "90" },
          { label: "Dimension (CM)", value: "88(L) * 32(W) * 53(H)" },
        ],
      },
      {
        name: "BH-160",
        description: "Small-scale pellet machine.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "150-200" },
          { label: "Power (KW)", value: "4.5" },
          { label: "Weight (Kg)", value: "100" },
          { label: "Dimension (CM)", value: "115(L) * 35(W) * 55(H)" },
        ],
      },
      {
        name: "BH-210",
        description: "Mid-capacity pellet machine.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "200-300" },
          { label: "Power (KW)", value: "7.5" },
          { label: "Weight (Kg)", value: "180" },
          { label: "Dimension (CM)", value: "115(L) * 45(W) * 95(H)" },
        ],
      },
      {
        name: "BH-230",
        description: "Large-capacity pellet machine.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "350-450" },
          { label: "Power (KW)", value: "11" },
          { label: "Weight (Kg)", value: "300" },
          { label: "Dimension (CM)", value: "120(L) * 53(W) * 95(H)" },
        ],
      },
      {
        name: "BH-260",
        description: "Industrial-grade high-throughput pellet machine.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "500-600" },
          { label: "Power (KW)", value: "15" },
          { label: "Weight (Kg)", value: "380" },
          { label: "Dimension (CM)", value: "130(L) * 53(W) * 105(H)" },
        ],
      },
    ],
  },

  // ===== Biomass Pellet Making Plant =====
  {
    slug: "biomass-pellet-machine",
    name: "Biomass Pellet Machine",
    tagline: "EBP series biomass pellet machines for wood, straw and agri-waste",
    category: "agricultural",
    image: imgBiomassPelletMachine.url,
    isNew: true,
    models: [
      {
        name: "EBP250",
        description: "Compact biomass pellet machine for small operations.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "150-250" },
          { label: "Power (KW)", value: "15" },
          { label: "Pellet Diameter (MM)", value: "6 - 8" },
        ],
      },
      {
        name: "EBP350",
        description: "Mid-capacity biomass pellet machine.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "250-350" },
          { label: "Power (KW)", value: "22" },
          { label: "Pellet Diameter (MM)", value: "6 - 8" },
        ],
      },
      {
        name: "EBP450",
        description: "Industrial high-capacity biomass pellet machine.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "350-450" },
          { label: "Power (KW)", value: "30" },
          { label: "Pellet Diameter (MM)", value: "6 - 8" },
        ],
      },
    ],
  },
  {
    slug: "biomass-dryer",
    name: "Biomass Dryer",
    tagline: "LDHG-Q series rotary dryers for biomass raw material",
    category: "agricultural",
    image: imgBiomassDryer.url,
    isNew: true,
    models: [
      {
        name: "LDHG-Q400",
        description: "Mid-capacity rotary biomass dryer.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "200-300" },
          { label: "Power (KW)", value: "5.5" },
          { label: "Fuel Consumption", value: "40-50 kg/h" },
          { label: "Weight (Kg)", value: "1500" },
          { label: "Dimension (MM)", value: "7800(L) * 1200(W) * 2800(H)" },
        ],
      },
      {
        name: "LDHG-Q480",
        description: "Large-capacity rotary biomass dryer.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "400-500" },
          { label: "Power (KW)", value: "9" },
          { label: "Fuel Consumption", value: "50-70 kg/h" },
          { label: "Weight (Kg)", value: "2500" },
          { label: "Dimension (MM)", value: "9800(L) * 1200(W) * 3200(H)" },
        ],
      },
    ],
  },

  // ===== Shared support equipment (used across oil / feed / biomass plants) =====
  {
    slug: "feed-grinder",
    name: "Feed Grinder",
    tagline: "EM and LDCFS series grinders for feed and biomass material",
    category: "agricultural",
    image: imgFeedGrinder.url,
    isNew: true,
    models: [
      {
        name: "EM280",
        description: "Compact grinder for cattle / pet feed material.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "300" },
          { label: "Power (KW)", value: "3" },
          { label: "Weight (Kg)", value: "40" },
          { label: "Dimension (MM)", value: "800(L) * 450(W) * 1100(H)" },
        ],
      },
      {
        name: "LDCFS420B",
        description: "Mid-capacity grinder.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "250-500" },
          { label: "Power (KW)", value: "7.5" },
          { label: "Weight (Kg)", value: "270" },
          { label: "Dimension (MM)", value: "1240(L) * 1000(W) * 1200(H)" },
        ],
      },
      {
        name: "LDCFS50-28B",
        description: "High-capacity grinder.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "400-700" },
          { label: "Power (KW)", value: "11" },
          { label: "Weight (Kg)", value: "500" },
          { label: "Dimension (MM)", value: "1400(L) * 1100(W) * 1220(H)" },
        ],
      },
    ],
  },
  {
    slug: "hammer-mill",
    name: "Hammer Mill",
    tagline: "Hammer mill with cyclone separator for biomass and feed grinding",
    category: "agricultural",
    image: imgHammerMill.url,
    isNew: true,
    models: [
      {
        name: "Hammer Mill (with Cyclone)",
        description:
          "Heavy-duty hammer mill used in biomass pellet and cattle feed plants — grinds husk, straw, wood and grain into fine particles ready for pelletizing.",
        specs: [
          { label: "Application", value: "Biomass, Feed, Grain" },
          { label: "Discharge", value: "Cyclone separator" },
          { label: "Power Source", value: "Electric Motor" },
          { label: "Use", value: "Biomass / Cattle Feed Pellet Plant" },
        ],
      },
    ],
  },
  {
    slug: "feed-mixer",
    name: "Feed Mixer",
    tagline: "MX series vertical mixers for feed blending",
    category: "agricultural",
    image: imgFeedMixer.url,
    isNew: true,
    models: [
      {
        name: "MX-50",
        description: "Compact vertical feed mixer.",
        specs: [
          { label: "Capacity", value: "50 kg" },
          { label: "Power (KW)", value: "2.2kw" },
          { label: "Weight (Kg)", value: "75 Kg" },
          { label: "Dimension (MM)", value: "750(L) * 1650(W) * 1040(H)" },
        ],
      },
      {
        name: "MX-75",
        description: "Mid-capacity vertical feed mixer.",
        specs: [
          { label: "Capacity", value: "75 kg" },
          { label: "Power (KW)", value: "2.5kw" },
          { label: "Weight (Kg)", value: "80 Kg" },
          { label: "Dimension (MM)", value: "820(L) * 1710(W) * 1280(H)" },
        ],
      },
      {
        name: "MX-100",
        description: "Large-capacity vertical feed mixer.",
        specs: [
          { label: "Capacity", value: "100 kg" },
          { label: "Power (KW)", value: "2.2kw" },
          { label: "Weight (Kg)", value: "85 Kg" },
          { label: "Dimension (MM)", value: "890(L) * 1770(W) * 1340(H)" },
        ],
      },
    ],
  },
  {
    slug: "screw-conveyor",
    name: "Screw Conveyor",
    tagline: "MS series inclined screw conveyors for plant integration",
    category: "agricultural",
    image: imgScrewConveyor.url,
    isNew: true,
    models: [
      {
        name: "MS2.5",
        description: "Compact inclined screw conveyor.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "100" },
          { label: "Power (KW)", value: "1.5 KW" },
          { label: "Weight (Kg)", value: "150" },
          { label: "Dimension (MM)", value: "1780(L)" },
        ],
      },
      {
        name: "MS3.5",
        description: "Larger inclined screw conveyor.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "150" },
          { label: "Power (KW)", value: "2.5 KW" },
          { label: "Weight (Kg)", value: "200" },
          { label: "Dimension (MM)", value: "1850(L)" },
        ],
      },
    ],
  },
  {
    slug: "combined-rice-mill-plant",
    name: "Combined Rice Mill Plant",
    tagline: "Complete paddy-to-white-rice processing in a single integrated plant",
    category: "agricultural",
    image: imgCombinedRiceMillPlant.url,
    isNew: true,
    models: [
      {
        name: "6LN-20/15SFA",
        description:
          "Combined Mini Rice Mill Plant — 1000 Kg/Hr paddy with husker, polisher and grading. Performance: Fine Rice 71%, Husk (with stone & other impurities) 22%, Bran 3%, Broken Rice 4%.",
        specs: [
          { label: "Paddy Capacity", value: "1000 Kg/Hr" },
          { label: "Raw Material Thickness", value: "0.5-0.6 MM" },
          { label: "Output", value: "700 Kg/Hr (White Rice)" },
          { label: "Power", value: "24.75 kW" },
          { label: "Main Spindle Speed", value: "1350 r/min" },
          { label: "Weight", value: "1800 Kg" },
          { label: "Dimension", value: "2938(L) x 3317(W) x 3179(H) mm" },
          { label: "Voltage", value: "50 Hz / 3 Phase 380V" },
          { label: "Rubber Roller", value: "8 Inch" },
        ],
      },
      {
        name: "6LN-25/15D (Push Button)",
        description:
          "High-capacity 2000 Kg/Hr combined rice mill plant with husker, destoner, separator, twin polishers and grader. Milling rate 65-72%.",
        specs: [
          { label: "Paddy Capacity", value: "2000 Kg/Hr" },
          { label: "Milling Rate", value: "65-72%" },
          { label: "Total Power", value: "50.12 kW (380V 50Hz) / 67 HP" },
          { label: "Husker", value: "7.5 kW; 10 Inch Rubber Roll" },
          { label: "Destoner", value: "0.75 kW" },
          { label: "Separator", value: "0.75 kW; 7 layer" },
          { label: "Polisher (2 Nos)", value: "15 kW + 22 kW, 150 x 450 Emery roll" },
          { label: "Single Elevator", value: "2 x 0.75 kW" },
          { label: "Double Elevator", value: "0.75 kW" },
          { label: "Small Rice Grader", value: "0.37 kW" },
          { label: "Gross Weight", value: "2000 Kg" },
          { label: "Install Size", value: "3200(L) x 2200(W) x 3000(H) mm" },
        ],
      },
    ],
  },
  {
    slug: "rice-mill-pro-max",
    name: "Combined Mini Rice Mill Plant — Pro Max",
    tagline: "Pro Max series combined mini rice mill plants for compact, high-output grain processing",
    category: "agricultural",
    image: imgRiceMillProMax.url,
    isNew: true,
    models: [
      {
        name: "6N-2000 Pro Max",
        description: "Combined mini rice mill plant with elevator option, ~1000 Kg/Hr paddy capacity.",
        specs: [
          { label: "Paddy Capacity", value: "1000 Kg/Hr (Approx.)" },
          { label: "Total Power", value: "20 HP (Electric Motor)" },
          { label: "Voltage", value: "380V" },
          { label: "Speed of Spindle", value: "3400-3700 RPM" },
          { label: "Dimension", value: "2065(L) x 1775(W) x 2510(H) mm" },
          { label: "Net Weight", value: "249 Kg (with elevator), 166 Kg (without elevator)" },
        ],
      },
      {
        name: "6N-1000 Pro Max",
        description: "Dual-drive (electric or diesel) compact rice mill, 500-600 Kg/Hr.",
        specs: [
          { label: "Paddy Capacity", value: "500-600 Kg/Hr (Approx.)" },
          { label: "Power (Electric)", value: "10 HP" },
          { label: "Power (Diesel Engine)", value: "13 HP" },
          { label: "Voltage", value: "380V / 50Hz" },
          { label: "Speed of Spindle", value: "Electric Motor: 1760 RPM / Diesel Engine: 1650-1750 RPM" },
          { label: "Machine Size (Motor)", value: "1620(L) x 1025(W) x 1650(H) mm" },
          { label: "Machine Size (Diesel)", value: "1570(L) x 1620(W) x 1655(H) mm" },
          { label: "Gross Weight", value: "Without Motor: 122 Kg / Without Engine: 147 Kg (Approx.)" },
        ],
      },
    ],
  },
  {
    slug: "mini-rice-machine",
    name: "Mini Rice Machine",
    tagline: "Compact single rice mill machines — husk remover and rice separator in one unit",
    category: "agricultural",
    image: imgMiniRiceMachine.url,
    isNew: true,
    models: [
      {
        name: "6N-70 Single Rice Mill",
        description: "Compact single rice mill for husking and separating broken/full rice.",
        specs: [
          { label: "Paddy Capacity", value: "600 Kg/Hr (Approx.)" },
          { label: "Power (Electric)", value: "10 HP" },
          { label: "Voltage", value: "415V / 50Hz" },
          { label: "Speed of Spindle (RPM)", value: "1440" },
          { label: "Application", value: "Husk Remover, Broken and Full Rice Separator" },
        ],
      },
      {
        name: "6N-50 Single Rice Mill",
        description: "Smaller single rice mill for small-batch husking and separation.",
        specs: [
          { label: "Paddy Capacity", value: "300 Kg/Hr (Approx.)" },
          { label: "Power (Electric)", value: "3.0 KW" },
          { label: "Spindle Speed (RPM)", value: "1400" },
          { label: "Application", value: "Husk Remover, Broken and Full Rice Separator" },
        ],
      },
    ],
  },
  {
    slug: "rice-mill-ultra-pro-max",
    name: "Combined Mini Rice Mill Plant — Ultra Pro Max",
    tagline: "Ultra Pro Max multi-grain rice mill for Rice, Corn, Wheat, Coffee and Millet",
    category: "agricultural",
    image: imgRiceMillUltraProMax.url,
    isNew: true,
    models: [
      {
        name: "6N-70 Ultra Pro Max",
        description: "Versatile mill for Rice, Corn, Wheat, Coffee and Millet; ~500 Kg/Hr.",
        specs: [
          { label: "Paddy Capacity", value: "500 Kg/Hr (Approx.)" },
          { label: "Power (Electric)", value: "15 HP" },
          { label: "Voltage", value: "380V / 190V Diesel Engine" },
          { label: "Speed of Spindle", value: "2600-3200 RPM" },
          { label: "Spindle Diameter", value: "70 MM" },
          { label: "Machine Size", value: "710(L) x 510(W) x 1100(H) mm" },
          { label: "Net Weight", value: "300 Kg" },
          { label: "Application", value: "Rice, Corn, Wheat, Coffee, Millet" },
        ],
      },
    ],
  },
  {
    slug: "power-weeder",
    name: "Power Weeder / Power Tiller",
    tagline: "4x4 power weeders and tillers for cultivation across crop types",
    category: "agricultural",
    image: imgPowerWeeder.url,
    isNew: true,
    models: [
      {
        name: "170F",
        description: "Petrol 4-stroke power weeder with recoil start.",
        specs: [
          { label: "Engine Type & Power", value: "Petrol Engine, 4 Stroke / 7 HP (210cc)" },
          { label: "Starting Mode", value: "Recoil Start" },
          { label: "Fuel Volume & Consumption", value: "3.6 Ltr / 650 ML/Hr" },
          { label: "Oil Capacity", value: "0.6 Ltr" },
          { label: "Cultivation Depth & Width", value: "10-25 cm / 70-110 cm" },
          { label: "Task Speed", value: "1-1.6 km/hr" },
          { label: "Tilling Depth & Width", value: '3-9" (7.62-22.86 cm approx.) / 40" (101.6 cm Approx.)' },
          { label: "Weight & Dimension", value: "85 Kg (Approx.) / 89(L) x 45(W) x 65(H) cm" },
        ],
      },
      {
        name: "173F",
        description: "Diesel power weeder with recoil start.",
        specs: [
          { label: "Engine Type & Power", value: "Diesel Engine / 7 HP (251cc)" },
          { label: "Starting Mode", value: "Recoil Start" },
          { label: "Fuel Volume & Consumption", value: "3-3.5 Ltr / 650 ML/Hr" },
          { label: "Oil Capacity", value: "0.6 Ltr" },
          { label: "Cultivation Depth & Width", value: "10-25 cm / 70-110 cm" },
          { label: "Task Speed", value: "1-1.6 km/hr" },
          { label: "Tilling Depth & Width", value: '3-9" (7.62-22.86 cm approx.) / 40" (101.6 cm Approx.)' },
          { label: "Weight & Dimension", value: "85 Kg (Approx.) / 89(L) x 45(W) x 65(H) cm" },
        ],
      },
      {
        name: "186FA",
        description: "Diesel 4-stroke power weeder with electric start.",
        specs: [
          { label: "Engine Type & Power", value: "Diesel Engine, 4 Stroke / 10 HP (418cc)" },
          { label: "Starting Mode", value: "Electric Start" },
          { label: "Fuel Volume & Consumption", value: "5.5 Ltr / 1.3 Ltr/Hr" },
          { label: "Oil Capacity", value: "1.6 Ltr" },
          { label: "Cultivation Depth & Width", value: "10-25 cm / 70-110 cm" },
          { label: "Task Speed", value: "1-1.6 km/hr" },
          { label: "Tilling Depth & Width", value: '5-12" (9-25 cm Approx.) / 42" (106.7 cm Approx.)' },
          { label: "Weight & Dimension", value: "125 Kg (Approx.) / 91(L) x 56(W) x 81(H) cm" },
        ],
      },
      {
        name: "195F 4-Wheel Drive",
        description: "4x4 diesel power weeder with electric start and 36AH battery.",
        specs: [
          { label: "Engine Type", value: "Diesel Engine with 36AH Battery" },
          { label: "Power", value: "14 HP" },
          { label: "Starting Mode", value: "Electric Start" },
          { label: "Fuel Consumption", value: "600 ML/Hr" },
          { label: "Width", value: "5 Feet" },
          { label: "RPM", value: "3600" },
          { label: "Tilling Depth & Width", value: '12" / 48"' },
        ],
      },
    ],
  },
  {
    slug: "rice-transplanter",
    name: "Rice Transplanter",
    tagline: "Manual and self-propelled rice transplanters for paddy cultivation",
    category: "agricultural",
    image: imgRiceTransplanter.url,
    isNew: true,
    models: [
      {
        name: "Manual Rice Transplanter",
        description: "Lightweight 2-row manual transplanter for smallholder paddy fields.",
        specs: [
          { label: "Row Spacing", value: "240 mm" },
          { label: "Plant Depth", value: "Adjustable" },
          { label: "No. of Rows", value: "2 Rows" },
          { label: "Working Efficiency", value: "4 acres/day" },
          { label: "Dimensions", value: "600(L) x 700(W) x 800(H) mm" },
          { label: "Net Weight", value: "18 Kg (Approx.)" },
        ],
      },
      {
        name: "Hand Held Self Propelled Rice Transplanter",
        description: "6-row self-propelled hand-held transplanter for higher throughput.",
        specs: [
          { label: "Row Spacing", value: "250 mm" },
          { label: "Plant Depth", value: "10-35 cm" },
          { label: "No. of Rows", value: "6 Rows" },
          { label: "Working Efficiency", value: "1-2 mu/hr" },
          { label: "Dimensions", value: "1850(L) x 1620(W) x 870(H) mm" },
          { label: "Net Weight", value: "57 Kg (Approx.)" },
        ],
      },
    ],
  },
  {
    slug: "hydraulic-rock-breaker",
    name: "Hydraulic Rock Breaker",
    tagline: "YJB series hydraulic rock breakers for excavators and backhoe loaders",
    category: "rock-breakers",
    image: imgHydraulicRockBreaker.url,
    isNew: true,
    accessories: [
      "Chisel Pin / Stop Pin",
      "Front Cover",
      "Bush Accumulator",
      "Through Bolt / Side Bolt / Nut",
    ],
    models: [
      {
        name: "YJB680",
        description: "Compact hydraulic breaker for 3–7 ton carriers.",
        specs: [
          { label: "Operating Weight (Kg)", value: "340" },
          { label: "Required Oil Flow (L/min)", value: "30-60" },
          { label: "Working Pressure (Bar)", value: "110-140" },
          { label: "Impact Rate (BPM)", value: "500-900" },
          { label: "Chisel Diameter (mm)", value: "68" },
          { label: "Hose Diameter (inch)", value: "1/2" },
          { label: "Carrier Weight (Ton)", value: "3-7" },
        ],
      },
      {
        name: "YJB750",
        description: "Light-class breaker for 6–9 ton carriers.",
        specs: [
          { label: "Operating Weight (Kg)", value: "480" },
          { label: "Required Oil Flow (L/min)", value: "50-90" },
          { label: "Working Pressure (Bar)", value: "120-170" },
          { label: "Impact Rate (BPM)", value: "400-800" },
          { label: "Chisel Diameter (mm)", value: "75" },
          { label: "Hose Diameter (inch)", value: "1/2" },
          { label: "Carrier Weight (Ton)", value: "6-9" },
        ],
      },
      {
        name: "YJB1000",
        description: "Mid-class breaker for 8–15 ton carriers.",
        specs: [
          { label: "Operating Weight (Kg)", value: "950" },
          { label: "Required Oil Flow (L/min)", value: "80-120" },
          { label: "Working Pressure (Bar)", value: "130-170" },
          { label: "Impact Rate (BPM)", value: "400-650" },
          { label: "Chisel Diameter (mm)", value: "100" },
          { label: "Hose Diameter (inch)", value: "3/4" },
          { label: "Carrier Weight (Ton)", value: "8-15" },
        ],
      },
      {
        name: "YJB1350",
        description: "Heavy-class breaker for 18–25 ton carriers.",
        specs: [
          { label: "Operating Weight (Kg)", value: "1550" },
          { label: "Required Oil Flow (L/min)", value: "110-170" },
          { label: "Working Pressure (Bar)", value: "160-185" },
          { label: "Impact Rate (BPM)", value: "400-650" },
          { label: "Chisel Diameter (mm)", value: "125" },
          { label: "Hose Diameter (inch)", value: "1" },
          { label: "Carrier Weight (Ton)", value: "18-25" },
        ],
      },
      {
        name: "YJB1400",
        description: "Heavy-class breaker for 20–30 ton carriers.",
        specs: [
          { label: "Operating Weight (Kg)", value: "2000" },
          { label: "Required Oil Flow (L/min)", value: "130-190" },
          { label: "Working Pressure (Bar)", value: "160-195" },
          { label: "Impact Rate (BPM)", value: "400-650" },
          { label: "Chisel Diameter (mm)", value: "140" },
          { label: "Hose Diameter (inch)", value: "1" },
          { label: "Carrier Weight (Ton)", value: "20-30" },
        ],
      },
      {
        name: "YJB1550",
        description: "Super-heavy breaker for 27–55 ton carriers.",
        specs: [
          { label: "Operating Weight (Kg)", value: "2900" },
          { label: "Required Oil Flow (L/min)", value: "150-230" },
          { label: "Working Pressure (Bar)", value: "170-190" },
          { label: "Impact Rate (BPM)", value: "400-650" },
          { label: "Chisel Diameter (mm)", value: "155" },
          { label: "Hose Diameter (inch)", value: "1" },
          { label: "Carrier Weight (Ton)", value: "27-55" },
        ],
      },
    ],
    compatibility: {
      title: "Suitable Backhoe Loaders & Excavators",
      note: "Compatible carrier models by brand. Specifications subject to change without prior notice.",
      brands: ["Hitachi", "Komatsu", "Hyundai", "Volvo", "Kobelco", "Sany", "JCB", "Doosan", "CAT"],
      rows: [
        { model: "YJB680",  values: ["JD15V", "—", "—", "—", "—", "—", "3D, 3DX", "—", "—"] },
        { model: "YJB750",  values: ["EX 70", "PC 71", "R 80", "—", "—", "SY 80", "JS 81, 4DX", "DX 81", "424 B"] },
        { model: "YJB1000", values: ["EX 130", "PC 130", "R 110, R 140", "EC 140", "SK 140", "SY 125, SY 140", "JS 130, JS 140", "DX 150", "—"] },
        { model: "YJB1350", values: ["EX 110, EX 130", "PC 130, PC 210", "R 210, R 226", "EC 210, EC 240", "SK 200, SK 210", "SY 210, SY 220, SY 240", "JS 210, JS 220", "DX 150", "—"] },
        { model: "YJB1400", values: ["EX 200, EX 210", "PC 200, PC 210", "R 210, R 226", "EC 210, EC 240", "SK 200, SK 210", "SY 210, SY 220, SY 240", "JS 210, JS 220", "DX 225", "320 D"] },
        { model: "YJB1550", values: ["EX 200, EX 210", "PC 200, PC 210", "R 210, R 226", "EC 210, EC 240", "SK 200, SK 210", "SY 210, SY 220, SY 240", "JS 210, JS 220", "DX 225", "320 D"] },
      ],
    },
  },
  {
    slug: "screw-compressor",
    name: "Screw Compressor",
    tagline: "SY-series rotary screw air compressors — standard and PM+VFD variants",
    category: "compressors",
    image: imgScrewCompressor.url,
    isNew: true,
    models: [
      { group: "Standard", name: "SY-10A · 10 HP / 8 Bar", description: "Rotary screw air compressor.",
        specs: [ { label: "Motor Power", value: "10 HP" }, { label: "Working Pressure", value: "8 Bar" }, { label: "Type", value: "Standard" } ] },
      { group: "Standard", name: "SY-15A · 15 HP / 8 Bar", description: "Rotary screw air compressor.",
        specs: [ { label: "Motor Power", value: "15 HP" }, { label: "Working Pressure", value: "8 Bar" }, { label: "Type", value: "Standard" } ] },
      { group: "Standard", name: "SY-20A · 20 HP / 8 Bar", description: "Rotary screw air compressor.",
        specs: [ { label: "Motor Power", value: "20 HP" }, { label: "Working Pressure", value: "8 Bar" }, { label: "Type", value: "Standard" } ] },
      { group: "Standard", name: "SY-20A · 20 HP / 16 Bar", description: "High-pressure rotary screw air compressor.",
        specs: [ { label: "Motor Power", value: "20 HP" }, { label: "Working Pressure", value: "16 Bar" }, { label: "Type", value: "Standard" } ] },
      { group: "Standard", name: "SY-30A · 30 HP / 8 Bar", description: "Rotary screw air compressor.",
        specs: [ { label: "Motor Power", value: "30 HP" }, { label: "Working Pressure", value: "8 Bar" }, { label: "Type", value: "Standard" } ] },
      { group: "Standard", name: "SY-30A · 30 HP / 10 Bar", description: "Rotary screw air compressor.",
        specs: [ { label: "Motor Power", value: "30 HP" }, { label: "Working Pressure", value: "10 Bar" }, { label: "Type", value: "Standard" } ] },
      { group: "Standard", name: "SY-30A · 30 HP / 16 Bar", description: "High-pressure rotary screw air compressor.",
        specs: [ { label: "Motor Power", value: "30 HP" }, { label: "Working Pressure", value: "16 Bar" }, { label: "Type", value: "Standard" } ] },
      { group: "Standard", name: "SY-40A · 40 HP / 8 Bar", description: "Rotary screw air compressor.",
        specs: [ { label: "Motor Power", value: "40 HP" }, { label: "Working Pressure", value: "8 Bar" }, { label: "Type", value: "Standard" } ] },
      { group: "Standard", name: "SY-50A · 50 HP / 8 Bar", description: "Rotary screw air compressor.",
        specs: [ { label: "Motor Power", value: "50 HP" }, { label: "Working Pressure", value: "8 Bar" }, { label: "Type", value: "Standard" } ] },
      { group: "Standard", name: "SY-60A · 60 HP / 8 Bar", description: "Rotary screw air compressor.",
        specs: [ { label: "Motor Power", value: "60 HP" }, { label: "Working Pressure", value: "8 Bar" }, { label: "Type", value: "Standard" } ] },
      { group: "Standard", name: "SY-75A · 75 HP / 8 Bar", description: "Rotary screw air compressor.",
        specs: [ { label: "Motor Power", value: "75 HP" }, { label: "Working Pressure", value: "8 Bar" }, { label: "Type", value: "Standard" } ] },
      { group: "PM / VFD", name: "10 HP · PM + VFD", description: "Permanent-magnet variable-frequency-drive screw compressor.",
        specs: [ { label: "Motor Power", value: "10 HP" }, { label: "Drive", value: "PM + VFD" }, { label: "Type", value: "PM / VFD" } ] },
      { group: "PM / VFD", name: "15 HP · PM + VFD", description: "Permanent-magnet variable-frequency-drive screw compressor.",
        specs: [ { label: "Motor Power", value: "15 HP" }, { label: "Drive", value: "PM + VFD" }, { label: "Type", value: "PM / VFD" } ] },
      { group: "PM / VFD", name: "30 HP · PM + VFD", description: "Permanent-magnet variable-frequency-drive screw compressor.",
        specs: [ { label: "Motor Power", value: "30 HP" }, { label: "Drive", value: "PM + VFD" }, { label: "Type", value: "PM / VFD" } ] },
    ],
  },




  // Industrial
  {
    slug: "vertical-turret-milling-machine",
    name: "Vertical Turret Milling Machine",
    tagline: "Precision vertical milling with turret-style head for versatile machining",
    category: "industrial",
    image: "/__l5e/assets-v1/902949af-f98c-47a9-bed2-49b80f292b4b/vertical-turret-milling-machine.png",
    models: [
      {
        name: "M3 (Variant 1)",
        description: "Compact vertical turret mill ideal for general-purpose workshop and tooling applications.",
        specs: [
          { label: "Table Size", value: "254 × 1270 mm (10 × 50\")" },
          { label: "Longitudinal Travel", value: "830 mm" },
          { label: "Cross Travel", value: "400 mm" },
          { label: "Vertical Travel", value: "406 mm" },
          { label: "Table T-slots", value: "16 × 3 × 63 mm" },
          { label: "Spindle Motor", value: "3 HP" },
          { label: "Spindle Speed", value: "50 – 4260 RPM" },
          { label: "Spindle Taper", value: "ISO-30" },
          { label: "Spindle Nose to Table", value: "40 – 510 mm" },
          { label: "Spindle Centre to Column", value: "200 – 680 mm" },
          { label: "Quill Travel", value: "127 mm" },
          { label: "Auto Quill Feeds", value: "0.40 / 0.08 / 0.15 mm/rev" },
          { label: "Head Swivel", value: "RL 90° / FB 45°" },
          { label: "Ram Travel", value: "480 mm" },
          { label: "Y-Axis", value: "Dovetail guide way" },
          { label: "Z-Axis", value: "55° Swallow tail" },
        ],
      },
      {
        name: "M3 (Variant 2)",
        description: "Extended-table vertical turret mill offering greater longitudinal capacity for longer workpieces.",
        specs: [
          { label: "Table Size", value: "254 × 1370 mm (10 × 54\")" },
          { label: "Longitudinal Travel", value: "930 mm" },
          { label: "Cross Travel", value: "400 mm" },
          { label: "Vertical Travel", value: "406 mm" },
          { label: "Table T-slots", value: "16 × 3 × 80 mm" },
          { label: "Spindle Motor", value: "3 HP" },
          { label: "Spindle Speed", value: "50 – 4260 RPM" },
          { label: "Spindle Taper", value: "ISO-30" },
          { label: "Spindle Nose to Table", value: "40 – 510 mm" },
          { label: "Spindle Centre to Column", value: "200 – 680 mm" },
          { label: "Quill Travel", value: "127 mm" },
          { label: "Auto Quill Feeds", value: "0.40 / 0.08 / 0.15 mm/rev" },
          { label: "Head Swivel", value: "RL 90° / FB 45°" },
          { label: "Ram Travel", value: "480 mm" },
          { label: "Y-Axis", value: "Dovetail guide way" },
          { label: "Z-Axis", value: "55° Swallow tail" },
        ],
      },
      {
        name: "M4S",
        description: "Heavy-duty vertical turret mill with larger table and square Y-axis guide way for rigid, high-load operations.",
        specs: [
          { label: "Table Size", value: "306 × 1370 mm (12 × 54\")" },
          { label: "Longitudinal Travel", value: "930 mm" },
          { label: "Cross Travel", value: "400 mm" },
          { label: "Vertical Travel", value: "406 mm" },
          { label: "Table T-slots", value: "16 × 3 × 80 mm" },
          { label: "Spindle Motor", value: "3 HP" },
          { label: "Spindle Speed", value: "50 – 4260 RPM" },
          { label: "Spindle Taper", value: "ISO-30" },
          { label: "Spindle Nose to Table", value: "40 – 446 mm" },
          { label: "Spindle Centre to Column", value: "200 – 680 mm" },
          { label: "Quill Travel", value: "127 mm" },
          { label: "Auto Quill Feeds", value: "0.40 / 0.08 / 0.15 mm/rev" },
          { label: "Head Swivel", value: "RL 90° / FB 45°" },
          { label: "Ram Travel", value: "480 mm" },
          { label: "Y-Axis", value: "Square guide way" },
          { label: "Z-Axis", value: "55° Swallow tail" },
        ],
      },
    ],
    accessories: [
      "SINO DRO 2 Axis",
      "Collet set (15 pcs)",
      "Clamping kit",
      "Machine Vice",
      "Machine Lamp",
      "Coolant system & tray",
      "Chip cover",
      "Drawbar",
      "Lubrication",
      "Tools Box",
    ],
  },
  {
    slug: "radial-drilling",
    name: "Radial Drilling Machine",
    tagline: "Heavy-duty radial drills for precision industrial drilling",
    category: "industrial",
    image: "/__l5e/assets-v1/8deefed7-856b-4286-8ed2-6d4563ddbc28/radial-drilling-machine.png",
    models: [
      {
        name: "Z3032x9",
        description: "Compact radial drill for general workshop drilling up to 32 mm.",
        specs: [
          { label: "Max. Drilling Capacity", value: "32 mm" },
          { label: "Diameter of Column", value: "180 mm" },
          { label: "Spindle to Work Table Distance", value: "260 – 740 mm" },
          { label: "Spindle to Column Distance", value: "250 – 700 mm" },
          { label: "Travel of Spindle", value: "160 mm" },
          { label: "Type of Spindle Bore", value: "Morse 4#" },
          { label: "Speed Range of Spindle", value: "108 – 1000 rpm" },
          { label: "Speed Classes of Spindle", value: "6" },
          { label: "Feed Range of Spindle", value: "N/A" },
          { label: "Feed Classes of Spindle", value: "N/A" },
          { label: "Hydraulic Clamping", value: "No" },
          { label: "Arm Rotation Angle", value: "360°" },
          { label: "Power of Main Motor", value: "2.2 kW" },
          { label: "Arm Lifting Motor Power", value: "1.1 kW" },
          { label: "Cooling Motor Power", value: "40 W" },
        ],
      },
      {
        name: "Z3040x13",
        description: "Mid-size radial drill offering extended reach for 40 mm capacity.",
        specs: [
          { label: "Max. Drilling Capacity", value: "40 mm" },
          { label: "Diameter of Column", value: "230 mm" },
          { label: "Spindle to Work Table Distance", value: "260 – 1150 mm" },
          { label: "Spindle to Column Distance", value: "360 – 1200 mm" },
          { label: "Travel of Spindle", value: "180 mm" },
          { label: "Type of Spindle Bore", value: "Morse 4#" },
          { label: "Speed Range of Spindle", value: "34 – 1220 rpm" },
          { label: "Speed Classes of Spindle", value: "12" },
          { label: "Feed Range of Spindle", value: "0.06 – 0.25 mm per rpm" },
          { label: "Feed Classes of Spindle", value: "6" },
          { label: "Hydraulic Clamping", value: "No" },
          { label: "Arm Rotation Angle", value: "360°" },
          { label: "Power of Main Motor", value: "2.2 kW" },
          { label: "Arm Lifting Motor Power", value: "1.1 kW" },
          { label: "Cooling Motor Power", value: "40 W" },
        ],
      },
      {
        name: "Z3050x16",
        description: "Heavy-duty radial drill with hydraulic clamping and 50 mm drilling capacity.",
        specs: [
          { label: "Max. Drilling Capacity", value: "50 mm" },
          { label: "Diameter of Column", value: "280 mm" },
          { label: "Spindle to Work Table Distance", value: "650 – 1330 mm" },
          { label: "Spindle to Column Distance", value: "350 – 1450 mm" },
          { label: "Travel of Spindle", value: "310 mm" },
          { label: "Type of Spindle Bore", value: "Morse 5#" },
          { label: "Speed Range of Spindle", value: "78 – 1100 rpm" },
          { label: "Speed Classes of Spindle", value: "6" },
          { label: "Feed Range of Spindle", value: "0.10 – 0.56 mm per rpm" },
          { label: "Feed Classes of Spindle", value: "6" },
          { label: "Hydraulic Clamping", value: "Yes" },
          { label: "Arm Rotation Angle", value: "360°" },
          { label: "Power of Main Motor", value: "4 kW" },
          { label: "Arm Lifting Motor Power", value: "1.5 kW" },
          { label: "Cooling Motor Power", value: "40 W" },
        ],
      },
    ],
  },
  {
    slug: "universal-milling-machine",
    name: "Universal Milling Machine",
    tagline: "Versatile milling for horizontal and vertical machining operations",
    category: "industrial",
    image: "/__l5e/assets-v1/f9520465-21ec-42bc-964d-04170cc6cb79/universal-milling-machine.png",
    models: [
      {
        name: "X6036",
        description: "Universal milling machine with horizontal and vertical milling capability, ISO50 spindle taper, and 1500 × 360 mm table for versatile workshop operations.",
        specs: [
          { label: "Table Size", value: "1500 × 360 mm" },
          { label: "Table Travel (X / Y / Z)", value: "1000 / 320 / 400 mm" },
          { label: "T-Slot Number / Width / Spacing", value: "3 / 18 / 80 mm" },
          { label: "Max. Load on Working Table", value: "320 kg" },
          { label: "Distance from Spindle Axis to Table", value: "0 – 400 mm" },
          { label: "Spindle Hole Center to Sliding Pillow Plane Distance", value: "175 mm" },
          { label: "Vertical & Horizontal Motor Feed Speed", value: "8 steps 22 – 555 mm/min (Fast forward 830)" },
          { label: "Vertical Lift Speed of Working Table", value: "11 / 275 mm/min" },
          { label: "Ram Stroke", value: "500 mm" },
          { label: "Spindle Taper", value: "ISO 50 (7:24)" },
          { label: "Spindle Speed Range", value: "60 – 1800 rpm (12 steps)" },
          { label: "Spindle Motor Power", value: "4 kW" },
          { label: "Table Motor Feed Motor Power", value: "750 W" },
          { label: "Motor Power of Elevating Motor", value: "1.1 kW" },
          { label: "Cooling Pump Motor Power", value: "90 W" },
          { label: "Cooling Pump Flow", value: "25 L/min" },
          { label: "Vertical Milling Head Spindle Taper", value: "ISO 40 (7:24)" },
          { label: "Distance from Spindle Center to Column Surface", value: "320 mm" },
          { label: "Spindle End Face to Table Face Dimensions", value: "0 – 290 mm" },
        ],
      },
    ],
  },
  {
    slug: "all-geared-lathe-machine",
    name: "All Geared Lathe Machine",
    tagline: "Precision all-geared lathes for heavy-duty turning operations",
    category: "industrial",
    image: "/__l5e/assets-v1/f2f85089-5c92-46c7-8dc7-f860f9419c5a/all-geared-lathe-machine.png",
    models: [
      {
        name: "Turner CM6241 x 1000",
        description: "All-geared precision lathe with 1000 mm between centers for medium production work.",
        specs: [
          { label: "Total Connected Power", value: "2.2/3.3 kW" },
          { label: "Coolant Equipment", value: "100 W" },
          { label: "Center Height", value: "210 mm" },
          { label: "Admit Between Centers", value: "1000 mm" },
          { label: "Swing Over Bed", value: "420 mm" },
          { label: "Swing Over Cross Slide", value: "250 mm" },
          { label: "Turning in the Bed Gap", value: "590 mm" },
          { label: "Length of Bed Gap", value: "260 mm" },
          { label: "Bed Width", value: "250 mm" },
          { label: "Spindle Speed", value: "45 – 1800 rpm" },
          { label: "Number of Steps", value: "16 stages" },
          { label: "Spindle Taper", value: "MT6" },
          { label: "Spindle Seat", value: "Camlock ASA D1-6\"" },
          { label: "Spindle Drilling / Rod Passage", value: "52 mm" },
          { label: "Travel Top Slide", value: "140 mm" },
          { label: "Travel Cross Slide", value: "230 mm" },
          { label: "Pitch – Metric Range", value: "0.2 – 14 mm/rev; 39 thread pitches" },
          { label: "Pitch – Inch Range", value: "72 – 2 threads/1\"; 45 thread pitches" },
          { label: "Max. Section of Tool", value: "20 × 20 mm" },
        ],
      },
      {
        name: "Turner CM6241 x 1500",
        description: "All-geared precision lathe with 1500 mm between centers for extended workpieces and heavy production.",
        specs: [
          { label: "Total Connected Power", value: "2.2/3.3 kW" },
          { label: "Coolant Equipment", value: "100 W" },
          { label: "Center Height", value: "210 mm" },
          { label: "Admit Between Centers", value: "1500 mm" },
          { label: "Swing Over Bed", value: "420 mm" },
          { label: "Swing Over Cross Slide", value: "250 mm" },
          { label: "Turning in the Bed Gap", value: "590 mm" },
          { label: "Length of Bed Gap", value: "260 mm" },
          { label: "Bed Width", value: "250 mm" },
          { label: "Spindle Speed", value: "45 – 1800 rpm" },
          { label: "Number of Steps", value: "16 stages" },
          { label: "Spindle Taper", value: "MT6" },
          { label: "Spindle Seat", value: "Camlock ASA D1-6\"" },
          { label: "Spindle Drilling / Rod Passage", value: "52 mm" },
          { label: "Travel Top Slide", value: "140 mm" },
          { label: "Travel Cross Slide", value: "230 mm" },
          { label: "Pitch – Metric Range", value: "0.2 – 14 mm/rev; 39 thread pitches" },
          { label: "Pitch – Inch Range", value: "72 – 2 threads/1\"; 45 thread pitches" },
          { label: "Max. Section of Tool", value: "20 × 20 mm" },
        ],
      },
    ],
  },
  {
    slug: "hydraulic-surface-grinder",
    name: "Hydraulic Surface Grinder",
    tagline: "Precision hydraulic surface grinders for flat and profile grinding",
    category: "industrial",
    image: "/__l5e/assets-v1/9f1439d9-eba1-449e-9530-22a6bcfcd3a1/hydraulic-surface-grinder.png",
    models: [
      {
        name: "SGH5025",
        description: "Compact hydraulic surface grinder with 500 × 250 mm table for precision flat grinding.",
        specs: [
          { label: "Table Size", value: "500 × 250 mm" },
          { label: "Max. Table Travel (L × W)", value: "520 × 260 mm" },
          { label: "Max. Distance Table to Spindle Center", value: "360 mm" },
          { label: "Table Slide-way", value: "Double V-type Rail" },
          { label: "Cross Feed / Rev", value: "2.5 mm" },
          { label: "Cross Feed / Graduation", value: "0.02 mm" },
          { label: "Vertical Feed / Rev", value: "1.25 mm" },
          { label: "Vertical Feed / Graduation", value: "0.01 mm" },
          { label: "Wheel Speed (50 Hz)", value: "2850 rpm" },
          { label: "Wheel Size (Dia × Width × Bore)", value: "200 × 31.75 × 20 mm" },
          { label: "Power of Spindle Motor", value: "1500 W" },
          { label: "Hydraulic Station Motor", value: "1500 W" },
          { label: "Working Pressure", value: "3 Mpa" },
          { label: "Max. Runoff", value: "18 L/min" },
          { label: "Fuel Tank Capacity", value: "60 L" },
          { label: "Coolant Pump", value: "40 W" },
        ],
      },
      {
        name: "SGH3060",
        description: "Mid-size hydraulic surface grinder with 600 × 300 mm table for versatile grinding operations.",
        specs: [
          { label: "Table Size", value: "600 × 300 mm" },
          { label: "Max. Table Travel (L × W)", value: "650 × 310 mm" },
          { label: "Max. Distance Table to Spindle Center", value: "435 mm" },
          { label: "Table Slide-way", value: "Double V-type Rail" },
          { label: "Cross Feed / Rev", value: "2.5 mm" },
          { label: "Cross Feed / Graduation", value: "0.02 mm" },
          { label: "Vertical Feed / Rev", value: "2.0 mm" },
          { label: "Vertical Feed / Graduation", value: "0.01 mm" },
          { label: "Wheel Speed (50 Hz)", value: "1450 rpm" },
          { label: "Wheel Size (Dia × Width × Bore)", value: "300 × 30 × 127 mm" },
          { label: "Power of Spindle Motor", value: "2200 W" },
          { label: "Hydraulic Station Motor", value: "2200 W" },
          { label: "Working Pressure", value: "4 Mpa" },
          { label: "Max. Runoff", value: "20 L/min" },
          { label: "Fuel Tank Capacity", value: "80 L" },
          { label: "Coolant Pump", value: "40 W" },
        ],
      },
      {
        name: "SGH4080",
        description: "Large hydraulic surface grinder with 800 × 400 mm table for heavy-duty grinding.",
        specs: [
          { label: "Table Size", value: "800 × 400 mm" },
          { label: "Max. Table Travel (L × W)", value: "830 × 410 mm" },
          { label: "Max. Distance Table to Spindle Center", value: "460 mm" },
          { label: "Table Slide-way", value: "Double V-type Rail" },
          { label: "Cross Feed / Rev", value: "2.5 mm" },
          { label: "Cross Feed / Graduation", value: "0.02 mm" },
          { label: "Vertical Feed / Rev", value: "2.0 mm" },
          { label: "Vertical Feed / Graduation", value: "0.01 mm" },
          { label: "Wheel Speed (50 Hz)", value: "1450 rpm" },
          { label: "Wheel Size (Dia × Width × Bore)", value: "300 × 30 × 127 mm" },
          { label: "Power of Spindle Motor", value: "4000 W" },
          { label: "Hydraulic Station Motor", value: "2200 W" },
          { label: "Working Pressure", value: "4 Mpa" },
          { label: "Max. Runoff", value: "20 L/min" },
          { label: "Fuel Tank Capacity", value: "100 L" },
          { label: "Coolant Pump", value: "40 W" },
        ],
      },
      {
        name: "SGH50100",
        description: "Extra-large hydraulic surface grinder with 1000 × 500 mm table for industrial-scale grinding.",
        specs: [
          { label: "Table Size", value: "1000 × 500 mm" },
          { label: "Max. Table Travel (L × W)", value: "1030 × 510 mm" },
          { label: "Max. Distance Table to Spindle Center", value: "360 mm" },
          { label: "Table Slide-way", value: "Double V-type Rail" },
          { label: "Cross Feed / Rev", value: "2.5 mm" },
          { label: "Cross Feed / Graduation", value: "0.02 mm" },
          { label: "Vertical Feed / Rev", value: "2.0 mm" },
          { label: "Vertical Feed / Graduation", value: "0.01 mm" },
          { label: "Wheel Speed (50 Hz)", value: "1450 rpm" },
          { label: "Wheel Size (Dia × Width × Bore)", value: "350 × 30 × 127 mm" },
          { label: "Power of Spindle Motor", value: "5000 W" },
          { label: "Hydraulic Station Motor", value: "3000 W" },
          { label: "Working Pressure", value: "6.3 Mpa" },
          { label: "Max. Runoff", value: "22 L/min" },
          { label: "Fuel Tank Capacity", value: "120 L" },
          { label: "Coolant Pump", value: "60 W" },
        ],
      },
    ],
  },
  {
    slug: "cnc-wire-cut-edm",
    name: "CNC Wire Cut EDM Machine",
    tagline: "High-speed wire EDM for precision cutting of complex profiles",
    category: "industrial",
    image: "/__l5e/assets-v1/e7926330-b16b-4fa3-919a-7aaffce0a2b3/cnc-wire-cut-edm-machine.png",
    models: [
      {
        name: "DK7735",
        description: "CNC wire cut EDM with high-speed cutting and multi-angle capability for medium-sized workpieces.",
        specs: [
          { label: "Work Table Size", value: "710 × 470 mm" },
          { label: "Table Travel", value: "450 × 350 mm" },
          { label: "Max. Cutting Thickness", value: "400 mm" },
          { label: "Cutting Angle (°/80 mm)", value: "6°, 15°, 30°" },
          { label: "Max. Cutting Speed", value: "≥100 mm²/min" },
          { label: "Optimum Roughness", value: "≤2.5" },
          { label: "Diameter of Molybdenum Wire", value: "0.10 - 0.20 mm" },
          { label: "Molybdenum Wire Moving Speed", value: "11.5 m/s" },
        ],
      },
      {
        name: "DK7745",
        description: "Large-table CNC wire cut EDM with extended travel for bigger workpieces and complex profiles.",
        specs: [
          { label: "Work Table Size", value: "810 × 570 mm" },
          { label: "Table Travel", value: "550 × 450 mm" },
          { label: "Max. Cutting Thickness", value: "400 mm" },
          { label: "Cutting Angle (°/80 mm)", value: "6°, 15°, 30°" },
          { label: "Max. Cutting Speed", value: "≥100 mm²/min" },
          { label: "Optimum Roughness", value: "≤2.5" },
          { label: "Diameter of Molybdenum Wire", value: "0.10 - 0.20 mm" },
          { label: "Molybdenum Wire Moving Speed", value: "11.5 m/s" },
        ],
      },
    ],
  },
  {
    slug: "press-brake",
    name: "Press Brake Machine",
    tagline: "Hydraulic press brakes for sheet metal forming",
    category: "industrial",
    image: "/__l5e/assets-v1/74117bd4-a973-497c-8ad0-9710dce3c5ab/press-brake-machine.png",
    models: [
      {
        name: "WC67Y - 63T/2500",
        description: "Digital Display (E21) hydraulic press brake with mechanical torsion synchrony and wedge-style deflection compensation for high bending accuracy.",
        specs: [
          { label: "Model", value: "WC67Y - 63T/2500" },
          { label: "Control System", value: "Digital Display (E21)" },
          { label: "Ram Control", value: "Two cylinders" },
          { label: "Synchrony System", value: "Mechanical torsion synchrony" },
          { label: "Backgauge Movement", value: "T-type screw-type mandrel" },
          { label: "Compensation", value: "Upper tilted block (standard)" },
          { label: "Deflection Compensation", value: "Wedge-style for high bending accuracy" },
          { label: "Electric Components", value: "Siemens brand" },
          { label: "Oil Seals", value: "Imported from Japan" },
          { label: "Structure", value: "All-steel welded, strong and rigid" },
          { label: "Feedback Equipment", value: "Rotary encoder" },
          { label: "Front Support", value: "Standard sheet frame" },
          { label: "Slider Adjustment", value: "Mobile rapid with manual fine tuning" },
        ],
      },
    ],
  },
  {
    slug: "multifunctional-drilling-cum-milling-machine",
    name: "Multifunctional Drilling CUM Milling Machine",
    tagline: "Combined drilling and milling operations in one versatile workshop machine",
    category: "industrial",
    image: "/__l5e/assets-v1/8736aa40-1e50-434b-8091-c4c5bfc5822c/multifunctional-drilling-cum-milling-machine.png",
    models: [
      {
        name: "Standard Model",
        description: "Multifunctional drilling cum milling machine for drilling, boring, end milling, vertical milling and tapping operations.",
        specs: [
          { label: "Maximum Hole Diameter", value: "50 mm" },
          { label: "Maximum End Milling Width", value: "100 mm" },
          { label: "Maximum Vertical Milling Diameter", value: "25 mm" },
          { label: "Maximum Boring Diameter", value: "120 mm" },
          { label: "Maximum Tapping Diameter", value: "M16" },
          { label: "Distance from Main Shaft to Work Bench", value: "38 – 430 mm" },
          { label: "Spindle Speed Range", value: "60 – 1400 RPM" },
          { label: "Spindle Travel", value: "120 mm" },
          { label: "Table Size", value: "900 × 240 mm" },
          { label: "Table Travel (X × Y)", value: "400 × 230 mm" },
          { label: "Motor Power", value: "1.5 kW" },
        ],
      },
    ],
  },

  // ===== Food — Dehydration Plant =====
  {
    slug: "electric-dehydrator",
    name: "Electric Dehydrator",
    tagline: "Multi-tray electric food dehydrators — EM series",
    category: "food",
    image: imgFoodElectricDehydrator.url,
    isNew: true,
    models: [
      {
        name: "EM-06D",
        description: "Compact 6-tray electric dehydrator for small batches.",
        specs: [
          { label: "Capacity (Kg/Batch)", value: "3-5" },
          { label: "Power (W)", value: "700" },
          { label: "Tray Size", value: "30*28CM" },
          { label: "Temperature", value: "35-85°C" },
          { label: "Size (CM)", value: "36(L)*48(W)*81(H)" },
          { label: "Weight (Kg)", value: "9.5" },
        ],
      },
      {
        name: "EM-12D",
        description: "12-tray electric dehydrator.",
        specs: [
          { label: "Capacity (Kg/Batch)", value: "10-15" },
          { label: "Power (W)", value: "1000" },
          { label: "Tray Size", value: "40*38CM" },
          { label: "Temperature", value: "30-90°C" },
          { label: "Size (CM)", value: "45(L)*75(W)*81(H)" },
          { label: "Weight (Kg)", value: "20" },
        ],
      },
      {
        name: "EM-24D",
        description: "24-tray mid-capacity dehydrator.",
        specs: [
          { label: "Capacity (Kg/Batch)", value: "25-30" },
          { label: "Power (W)", value: "2000" },
          { label: "Tray Size", value: "40*38CM" },
          { label: "Temperature", value: "30-90°C" },
          { label: "Size (CM)", value: "48(L)*72(W)*91(H)" },
          { label: "Weight (Kg)", value: "29" },
        ],
      },
      {
        name: "EM-48D",
        description: "48-tray industrial dehydrator.",
        specs: [
          { label: "Capacity (Kg/Batch)", value: "50-80" },
          { label: "Power (W)", value: "4000" },
          { label: "Tray Size", value: "40*38CM" },
          { label: "Temperature", value: "30-90°C" },
          { label: "Size (CM)", value: "48(L)*73(W)*191(H)" },
          { label: "Weight (Kg)", value: "57" },
        ],
      },
      {
        name: "EM-116D",
        description: "116-tray large-capacity industrial dehydrator.",
        specs: [
          { label: "Capacity (Kg/Batch)", value: "140-155" },
          { label: "Power (W)", value: "7500" },
          { label: "Tray Size", value: "40*38CM" },
          { label: "Temperature", value: "30-90°C" },
          { label: "Size (CM)", value: "96(L)*73(W)*191(H)" },
          { label: "Weight (Kg)", value: "125" },
        ],
      },
    ],
    accessories: ["Other available models: EM-10D, EM-20D, EM-40D, EM-80D, EM-96D, EM-108D"],
  },
  {
    slug: "solar-dryer",
    name: "Solar Dryer",
    tagline: "Solar-powered food drying cabinets — EM-SD series",
    category: "food",
    image: imgFoodSolarDryer.url,
    isNew: true,
    models: [
      {
        name: "EM-01SD",
        description: "Single-cabinet solar dryer for small operations.",
        specs: [
          { label: "Capacity (Kg/Batch)", value: "10" },
          { label: "Power (W)", value: "800" },
          { label: "Tray Size (mm)", value: "460×420" },
          { label: "Solar Panel Size (mm)", value: "145×260" },
          { label: "Product Size (mm)", value: "1050(L)*512(W)*900(H)" },
          { label: "Weight (Kg)", value: "27.5" },
        ],
      },
      {
        name: "EM-02SD",
        description: "Larger dual-cabinet solar dryer.",
        specs: [
          { label: "Capacity (Kg/Batch)", value: "20" },
          { label: "Power (W)", value: "2000" },
          { label: "Tray Size (mm)", value: "850*500" },
          { label: "Solar Panel Size (mm)", value: "350×260" },
          { label: "Product Size (mm)", value: "89(L)*63.1(W)*91(H)" },
          { label: "Weight (Kg)", value: "40" },
        ],
      },
    ],
  },
  {
    slug: "heat-pump-dryer",
    name: "Heat Pump Dryer (Dehydrator)",
    tagline: "Energy-efficient heat pump dehydrator — DL series",
    category: "food",
    image: imgFoodHeatPumpDryer.url,
    isNew: true,
    models: [
      {
        name: "DL-A01",
        description: "Industrial heat pump dryer with low temperature drying.",
        specs: [
          { label: "Capacity (Ltr/Batch)", value: "600" },
          { label: "Power (W)", value: "3300" },
          { label: "Tray Size (cm)", value: "75.5*47" },
          { label: "Temperature", value: "20-70°C (68-158F)" },
          { label: "Product Size (cm)", value: "120(L)*68(W)*180(H)" },
          { label: "Weight (Kg)", value: "243" },
        ],
      },
    ],
  },
  {
    slug: "freeze-dryer",
    name: "Freeze Dryer",
    tagline: "Vacuum freeze drying systems — DFD series",
    category: "food",
    image: imgFoodFreezeDryer.url,
    isNew: true,
    models: [
      {
        name: "DFD-04",
        description: "Compact freeze dryer for small batches.",
        specs: [
          { label: "Capacity (Kg/Batch)", value: "4" },
          { label: "Power (W)", value: "1500" },
          { label: "Tray Size (mm)", value: "20*35.5*2" },
          { label: "Tray Qty.", value: "4" },
          { label: "Min. Cold Trap Temp.", value: "-40°C" },
          { label: "Min. Vacuum Pressure (Pa)", value: "≤40" },
          { label: "Product size (CM)", value: "440(L)*550(W)*68(H)" },
          { label: "Weight (KG)", value: "60" },
        ],
      },
      {
        name: "DFD-05",
        description: "Mid-size freeze dryer.",
        specs: [
          { label: "Capacity (Kg/Batch)", value: "4-6" },
          { label: "Power (W)", value: "1700" },
          { label: "Tray Size (mm)", value: "20*46*2" },
          { label: "Tray Qty.", value: "5" },
          { label: "Min. Cold Trap Temp.", value: "-40°C" },
          { label: "Min. Vacuum Pressure (Pa)", value: "≤15" },
          { label: "Product size (CM)", value: "48(L)*63(W)*73.5(H)" },
          { label: "Weight (KG)", value: "79" },
        ],
      },
      {
        name: "DFD-10",
        description: "10 Kg/batch freeze dryer.",
        specs: [
          { label: "Capacity (Kg/Batch)", value: "10" },
          { label: "Power (W)", value: "2000" },
          { label: "Tray Size (mm)", value: "23*52*2" },
          { label: "Tray Qty.", value: "6" },
          { label: "Min. Cold Trap Temp.", value: "-40°C" },
          { label: "Min. Vacuum Pressure (Pa)", value: "≤15" },
          { label: "Product size (CM)", value: "54(L)*70(W)*79.5(H)" },
          { label: "Weight (KG)", value: "97" },
        ],
      },
      {
        name: "DFD-20",
        description: "Large-capacity 20 Kg/batch freeze dryer.",
        specs: [
          { label: "Capacity (Kg/Batch)", value: "20" },
          { label: "Power (W)", value: "3200" },
          { label: "Tray Size (mm)", value: "23*52*2" },
          { label: "Tray Qty.", value: "7" },
          { label: "Min. Cold Trap Temp.", value: "-45°C" },
          { label: "Min. Vacuum Pressure (Pa)", value: "≤15" },
          { label: "Product size (CM)", value: "62(L)*95(W)*92(H)" },
          { label: "Weight (KG)", value: "120" },
        ],
      },
    ],
  },

  // ===== Food — Food Processing =====
  {
    slug: "slicer",
    name: "Slicer",
    tagline: "Commercial fruit and vegetable slicing machines",
    category: "food",
    image: imgFoodSlicer.url,
    isNew: true,
    models: [
      {
        name: "SL05",
        description: "Compact bench-top slicer for fruits and vegetables.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "50" },
          { label: "Power", value: "200W" },
          { label: "Cutting Thickness (mm)", value: "0-10" },
          { label: "Product Size (cm)", value: "32(L)*35(W)*42(H)" },
        ],
      },
      {
        name: "JQ300A",
        description: "Heavy-duty multi-blade vegetable slicer.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "150" },
          { label: "Power", value: "1.5KW" },
          { label: "Cutting Thickness (mm)", value: "1-10" },
          { label: "Product Size (cm)", value: "50(L)*40(W)*60(H)" },
        ],
      },
    ],
  },
  {
    slug: "grinder",
    name: "Grinder",
    tagline: "High-fineness food grinders — HR series",
    category: "food",
    image: imgFoodGrinder.url,
    isNew: true,
    models: [
      {
        name: "HR2200",
        description: "Mid-capacity food grinder.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "30-50" },
          { label: "Power (kW)", value: "2.2" },
          { label: "Fineness (M)", value: "50-200" },
          { label: "Product Size (cm)", value: "73(L)*33(W)*34(H)" },
          { label: "Weight (KG)", value: "47" },
        ],
      },
      {
        name: "HR3600",
        description: "High-capacity food grinder.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "60-80" },
          { label: "Power (kW)", value: "3.6" },
          { label: "Fineness (M)", value: "50-200" },
          { label: "Product Size (cm)", value: "76.5(L)*36.5(W)*41(H)" },
          { label: "Weight (KG)", value: "57.5" },
        ],
      },
    ],
  },
  {
    slug: "spice-grinder",
    name: "Spice Grinder",
    tagline: "Industrial spice powder grinding machines",
    category: "food",
    image: imgFoodSpiceGrinder.url,
    isNew: true,
    models: [
      {
        name: "280",
        description: "Compact industrial spice grinder.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "300-800" },
          { label: "Power (kW)", value: "3" },
          { label: "Product Size (mm)", value: "800(L)*450(W)*1100(H)" },
          { label: "Weight (Kg)", value: "40" },
        ],
      },
      {
        name: "320",
        description: "High-capacity spice grinder.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "1000-2000" },
          { label: "Power (kW)", value: "7.5" },
          { label: "Product Size (mm)", value: "1000(L)*600(W)*1150(H)" },
          { label: "Weight (Kg)", value: "100" },
        ],
      },
    ],
  },
  {
    slug: "manual-vegetable-slicer",
    name: "Manual Vegetable Slicer",
    tagline: "Hand-operated stainless steel vegetable slicer",
    category: "food",
    image: imgFoodManualSlicer.url,
    isNew: true,
    models: [
      {
        name: "LX-02",
        description: "Manual lever-action vegetable slicer with adjustable thickness.",
        specs: [
          { label: "Handle Length (cm)", value: "11.5" },
          { label: "Food Slot Size (cm)", value: "14(L)*14(W)*22(H)" },
          { label: "Cutting Thickness (mm)", value: "0-10" },
          { label: "Product Size (cm)", value: "35(L)*38(W)*44(H)" },
          { label: "Weight (Kg)", value: "7" },
        ],
      },
    ],
  },

  // ===== Food — Pasta / Noodle / Dumpling =====
  {
    slug: "pasta-macaroni-noodle-making-machine",
    name: "Pasta / Macaroni / Noodle Making Machine",
    tagline: "Multi-purpose pasta and noodle extruders — EM series",
    category: "food",
    image: imgFoodPasta.url,
    isNew: true,
    models: [
      {
        name: "EM60",
        description: "Compact pasta and macaroni machine.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "30" },
          { label: "Power (KW)", value: "2.5" },
          { label: "Voltage", value: "220V/50Hz" },
          { label: "Weight (Kg)", value: "95" },
        ],
      },
      {
        name: "EM80",
        description: "Mid-size pasta and noodle extruder.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "60" },
          { label: "Power (KW)", value: "4" },
          { label: "Voltage", value: "220V/50Hz" },
          { label: "Weight (Kg)", value: "110" },
        ],
      },
      {
        name: "EM100",
        description: "High-capacity pasta and noodle making machine.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "80" },
          { label: "Power (KW)", value: "4.5" },
          { label: "Voltage", value: "220V/50Hz" },
          { label: "Weight (Kg)", value: "150" },
        ],
      },
    ],
  },
  {
    slug: "noodle-making-machine",
    name: "Noodle Making Machine",
    tagline: "Industrial fresh noodle production machine",
    category: "food",
    image: imgFoodNoodle.url,
    isNew: true,
    models: [
      {
        name: "MTS250",
        description: "Continuous noodle sheeting and cutting line.",
        specs: [
          { label: "Capacity (Kg/Hr)", value: "150" },
          { label: "Power (W)", value: "3" },
          { label: "Voltage", value: "220V/50Hz" },
          { label: "Weight (KG)", value: "510" },
        ],
      },
    ],
  },
  {
    slug: "dumpling-making-machine",
    name: "Dumpling Making Machine",
    tagline: "Automatic dumpling forming machine",
    category: "food",
    image: imgFoodDumpling.url,
    isNew: true,
    models: [
      {
        name: "ZK-01",
        description: "Automatic dumpling maker with adjustable size.",
        specs: [
          { label: "Capacity (Piece/Hr)", value: "500-1000" },
          { label: "Power (W)", value: "1200" },
          { label: "Fineness (M)", value: "220V / 50Hz" },
          { label: "Product Size (mm)", value: "1600(L)*590(W)*1070(H)" },
          { label: "Weight (KG)", value: "170" },
        ],
      },
    ],
  },
  {
    slug: "momo-making-machine",
    name: "Momo Making Machine",
    tagline: "Automatic momo / steamed bun machine — BZJ series",
    category: "food",
    image: imgFoodMomo.url,
    isNew: true,
    models: [
      {
        name: "BZJ-200",
        description: "Automatic momo forming machine.",
        specs: [
          { label: "Capacity (Piece/Hr)", value: "100-2500" },
          { label: "Power (W)", value: "1200" },
          { label: "Voltage", value: "220V / 50Hz" },
          { label: "Dimension (mm)", value: "1530(L)*7310(W)*1585(H)" },
          { label: "Weight (KG)", value: "210" },
        ],
      },
      {
        name: "BZJ-200T",
        description: "Table-top momo making machine.",
        specs: [
          { label: "Capacity (Piece/Hr)", value: "100-2500" },
          { label: "Power (W)", value: "1200" },
          { label: "Voltage", value: "220V / 50Hz" },
          { label: "Dimension (mm)", value: "970(L)*830(W)*1220(H)" },
          { label: "Weight (KG)", value: "160" },
        ],
      },
    ],
  },

  // ===== Food — Bakery Machinery =====
  {
    slug: "gas-deck-oven",
    name: "Gas Deck Oven",
    tagline: "Commercial gas deck ovens for bakeries — HGB-Q series",
    category: "bakery",
    image: imgFoodGasDeckOven.url,
    isNew: true,
    models: [
      {
        name: "HGB-101Q",
        description: "1 Deck 1 Tray gas deck oven.",
        specs: [
          { label: "Description", value: "1 Deck 1 Tray" },
          { label: "Power (kW)", value: "0.1" },
          { label: "Temperature", value: "50°C-300°C" },
          { label: "Chamber Size (mm)", value: "670(L)*473(W)*180(H)" },
          { label: "Net Weight (Kg)", value: "65" },
          { label: "Dimension (mm)", value: "1050(L)*700(W)*550(H)" },
        ],
      },
      {
        name: "HGB-103Q",
        description: "1 Deck 3 Trays gas deck oven.",
        specs: [
          { label: "Description", value: "1 Deck 3 Trays" },
          { label: "Power (kW)", value: "0.1" },
          { label: "Temperature", value: "50°C-300°C" },
          { label: "Chamber Size (mm)", value: "1770(L)*860(W)*180(H)" },
          { label: "Net Weight (Kg)", value: "145" },
          { label: "Dimension (mm)", value: "1770(L)*1080(W)*780(H)" },
        ],
      },
      {
        name: "HGB-206Q",
        description: "2 Decks 6 Trays gas deck oven.",
        specs: [
          { label: "Description", value: "2 Decks 6 Trays" },
          { label: "Power (kW)", value: "0.2" },
          { label: "Temperature", value: "50°C-300°C" },
          { label: "Chamber Size (mm)", value: "1000(L)*542(W)*230(H)" },
          { label: "Net Weight (Kg)", value: "250" },
          { label: "Dimension (mm)", value: "1770(L)*700(W)*160(H)" },
        ],
      },
      {
        name: "HGB-99Q",
        description: "3 Decks 9 Trays gas deck oven.",
        specs: [
          { label: "Description", value: "3 Decks 9 Trays" },
          { label: "Power (kW)", value: "0.3" },
          { label: "Temperature", value: "50°C-300°C" },
          { label: "Chamber Size (mm)", value: "1000(L)*542(W)*230(H)" },
          { label: "Net Weight (Kg)", value: "340" },
          { label: "Dimension (mm)", value: "1770(L)*860(W)*1705(H)" },
        ],
      },
    ],
  },
  {
    slug: "electric-deck-oven",
    name: "Electric Deck Oven",
    tagline: "Commercial electric deck ovens for bakeries — HGB-D series",
    category: "bakery",
    image: imgFoodElectricDeckOven.url,
    isNew: true,
    models: [
      {
        name: "HGB-101D",
        description: "1 Deck 1 Tray electric deck oven.",
        specs: [
          { label: "Description", value: "1 Deck 1 Tray" },
          { label: "Power (kW)", value: "3.2" },
          { label: "Temperature", value: "20°C-300°C" },
          { label: "Chamber Size (mm)", value: "640(L)*455(W)*195(H)" },
          { label: "Net Weight (Kg)", value: "45" },
          { label: "Dimension (mm)", value: "945(L)*555(W)*450(H)" },
        ],
      },
      {
        name: "HGB-40D",
        description: "2 Deck 4 Trays electric deck oven.",
        specs: [
          { label: "Description", value: "2 Deck 4 Trays" },
          { label: "Power (kW)", value: "13.2" },
          { label: "Temperature", value: "20°C-300°C" },
          { label: "Chamber Size (mm)", value: "860(L)*640(W)*215(H)" },
          { label: "Net Weight (Kg)", value: "128" },
          { label: "Dimension (mm)", value: "1220(L)*820(W)*1123(H)" },
        ],
      },
      {
        name: "HGB-206D",
        description: "2 Decks 6 Trays electric deck oven.",
        specs: [
          { label: "Description", value: "2 Decks 6 Trays" },
          { label: "Power (kW)", value: "16.8" },
          { label: "Temperature", value: "20°C-400°C" },
          { label: "Chamber Size (mm)", value: "1300(L)*670(W)*210(H)" },
          { label: "Net Weight (Kg)", value: "138" },
          { label: "Dimension (mm)", value: "1660(L)*820(W)*1120(H)" },
        ],
      },
      {
        name: "HGB-60D",
        description: "3 Decks 6 Trays electric deck oven.",
        specs: [
          { label: "Description", value: "3 Decks 6 Trays" },
          { label: "Power (kW)", value: "19.8" },
          { label: "Temperature", value: "20°C-400°C" },
          { label: "Chamber Size (mm)", value: "860(L)*640(W)*210(H)" },
          { label: "Net Weight (Kg)", value: "210" },
          { label: "Dimension (mm)", value: "1220(L)*820(W)*1550(H)" },
        ],
      },
    ],
  },
  {
    slug: "professional-gas-pizza-oven",
    name: "Professional Gas Pizza Oven",
    tagline: "Commercial gas-fired pizza ovens — WGP series",
    category: "bakery",
    image: imgFoodGasPizzaOven.url,
    isNew: true,
    models: [
      {
        name: "WGP-1-4",
        description: "1 Deck gas pizza oven.",
        specs: [
          { label: "Description", value: "1 Deck" },
          { label: "Power (kW)", value: "0.1" },
          { label: "Temperature", value: "500°C" },
          { label: "Chamber Size (MM)", value: "600(L)*600(W)*150(H)" },
          { label: "Weight (Kg)", value: "55" },
          { label: "Dimension (MM)", value: "910(L)*790(W)*430(H)" },
        ],
      },
      {
        name: "WGP-2-6",
        description: "2 Decks gas pizza oven.",
        specs: [
          { label: "Description", value: "2 Decks" },
          { label: "Power (kW)", value: "0.2" },
          { label: "Temperature", value: "500°C" },
          { label: "Chamber Size (MM)", value: "600(L)*600(W)*150(H)" },
          { label: "Weight (Kg)", value: "100" },
          { label: "Dimension (MM)", value: "910(L)*1120(W)*780(H)" },
        ],
      },
    ],
  },
  {
    slug: "professional-electric-pizza-oven",
    name: "Professional Electric Pizza Oven",
    tagline: "Commercial electric pizza ovens — WEP series",
    category: "bakery",
    image: imgFoodElectricPizzaOven.url,
    isNew: true,
    models: [
      {
        name: "WEP-1-4",
        description: "1 Deck electric pizza oven.",
        specs: [
          { label: "Description", value: "1 Deck" },
          { label: "Power (kW)", value: "4.8" },
          { label: "Temperature", value: "500°C" },
          { label: "Chamber Size (MM)", value: "600(L)*600(W)*150(H)" },
          { label: "Weight (Kg)", value: "60" },
          { label: "Dimension (MM)", value: "910(L)*790(W)*430(H)" },
        ],
      },
      {
        name: "WEP-2-4",
        description: "2 Decks electric pizza oven.",
        specs: [
          { label: "Description", value: "2 Decks" },
          { label: "Power (kW)", value: "9.6" },
          { label: "Temperature", value: "500°C" },
          { label: "Chamber Size (MM)", value: "600(L)*600(W)*150(H)" },
          { label: "Weight (Kg)", value: "103" },
          { label: "Dimension (MM)", value: "910(L)*790(W)*760(H)" },
        ],
      },
    ],
  },

  // ===== Food — Mixers & Bread Slicer =====
  {
    slug: "planetary-mixer",
    name: "Planetary Mixer",
    tagline: "Planetary food mixers — WG series",
    category: "bakery",
    image: imgFoodPlanetaryMixer.url,
    isNew: true,
    models: [
      {
        name: "WG-B10",
        description: "10L planetary food mixer.",
        specs: [
          { label: "Description", value: "Planetary Food Mixer 10L" },
          { label: "Power (kW)", value: "0.37" },
          { label: "Working Speed (RPM)", value: "90/160/300" },
          { label: "Weight (Kg)", value: "50" },
          { label: "Dimension (MM)", value: "440(L)*360(W)*650(H)" },
        ],
      },
      {
        name: "WG-I30",
        description: "30L planetary food mixer.",
        specs: [
          { label: "Description", value: "Planetary Food Mixer 30L" },
          { label: "Power (kW)", value: "1.5" },
          { label: "Working Speed (RPM)", value: "80/160/388" },
          { label: "Weight (Kg)", value: "620(L)*605(W)*150(H)" },
          { label: "Dimension (MM)", value: "620(L)*500(W)*960(H)" },
        ],
      },
    ],
  },
  {
    slug: "dough-mixer",
    name: "Dough Mixer",
    tagline: "Dual-power spiral dough mixers — WG series",
    category: "bakery",
    image: imgFoodDoughMixer.url,
    isNew: true,
    models: [
      {
        name: "WG-20A",
        description: "20L Dual Power & speed Dough Mixer.",
        specs: [
          { label: "Description", value: "20L Dual Power & speed Dough Mixer" },
          { label: "Power (kW)", value: "0.45/0.75" },
          { label: "Hook Speed (RPM)", value: "125/250" },
          { label: "Bowl Speed (RPM)", value: "12.5/25" },
          { label: "Weight (Kg)", value: "92" },
          { label: "Dimension (MM)", value: "630(L)*390(W)*800(H)" },
        ],
      },
      {
        name: "WG-40A",
        description: "40L Dual Power & speed Dough Mixer.",
        specs: [
          { label: "Description", value: "40L Dual Power & speed Dough Mixer" },
          { label: "Power (kW)", value: "0.85/1.5" },
          { label: "Hook Speed (RPM)", value: "125/250" },
          { label: "Bowl Speed (RPM)", value: "12.5/25" },
          { label: "Weight (Kg)", value: "110" },
          { label: "Dimension (MM)", value: "760(L)*490(W)*920(H)" },
        ],
      },
    ],
  },
  {
    slug: "spiral-mixer",
    name: "Spiral Mixer",
    tagline: "30L spiral dough mixer — WG series",
    category: "bakery",
    image: imgFoodSpiralMixer.url,
    isNew: true,
    models: [
      {
        name: "WG-30A",
        description: "30L Dual Power spiral mixer.",
        specs: [
          { label: "Description", value: "30L Dual Power" },
          { label: "Power (kW)", value: "0.85/1.5" },
          { label: "Hook Speed (RPM)", value: "125/250" },
          { label: "Bowl Speed (RPM)", value: "12.5/25" },
          { label: "Weight (KG)", value: "57" },
          { label: "Dimension (MM)", value: "630(L)*390(W)*800(H)" },
        ],
      },
    ],
  },
  {
    slug: "bread-slicer",
    name: "Bread Slicer",
    tagline: "Commercial 31-blade bread slicer — WG-Q1M",
    category: "bakery",
    image: imgFoodBreadSlicer.url,
    isNew: true,
    models: [
      {
        name: "WG-Q1M",
        description: "Bread Slicer 31 Blades.",
        specs: [
          { label: "Description", value: "Bread Slicer 31 Blades" },
          { label: "Power (kW)", value: "0.25" },
          { label: "Knives Qty.", value: "31" },
          { label: "Bread Thickness (MM)", value: "12" },
          { label: "Bread Max Length (MM)", value: "380" },
          { label: "Weight (KG)", value: "67" },
          { label: "Dimension (MM)", value: "750(L)*650(W)*770(H)" },
        ],
      },
    ],
  },

  // ===== Food — Ice & Cream Machinery =====
  {
    slug: "table-vertical-cream-machine",
    name: "Table & Vertical Cream Machine",
    tagline: "Soft-serve ice cream machines — BQL series",
    category: "ice-cream",
    image: imgFoodCreamMachine.url,
    isNew: true,
    models: [
      {
        name: "BQL168YL",
        description: "Table ice cream machine with precooling function.",
        specs: [
          { label: "Description", value: "Table ice cream machine (With precooling function)" },
          { label: "Power (kW)", value: "1.6, 220V" },
          { label: "Output", value: "18-25L/H" },
          { label: "Refrigerant", value: "R22" },
          { label: "CBM", value: "0.4" },
          { label: "Weight (KG)", value: "75" },
          { label: "Dimension (CM)", value: "52.5(L)*67.4(W)*86.8(H)" },
        ],
      },
      {
        name: "BQL268",
        description: "Vertical ice cream machine.",
        specs: [
          { label: "Description", value: "Vertical ice cream machine" },
          { label: "Power (kW)", value: "1.3, 220V" },
          { label: "Output", value: "18-25L/H" },
          { label: "Refrigerant", value: "R22" },
          { label: "CBM", value: "0.56" },
          { label: "Weight (KG)", value: "68" },
          { label: "Dimension (CM)", value: "52.5(L)*67.4(W)*136.5(H)" },
        ],
      },
      {
        name: "BQL268YL",
        description: "Vertical ice cream machine with precooling function.",
        specs: [
          { label: "Description", value: "Vertical ice cream machine (With precooling function)" },
          { label: "Power (kW)", value: "1.3, 220V" },
          { label: "Output", value: "18-25L/H" },
          { label: "Refrigerant", value: "R22" },
          { label: "CBM", value: "0.6" },
          { label: "Weight (KG)", value: "89" },
          { label: "Dimension (CM)", value: "52.5(L)*67.4(W)*136.5(H)" },
        ],
      },
    ],
  },
  {
    slug: "softy-ice-making-machine",
    name: "Softy (Ice) Making Machine",
    tagline: "Table-top softy ice cream machine — BQL168",
    category: "ice-cream",
    image: imgFoodSoftyMachine.url,
    isNew: true,
    models: [
      {
        name: "BQL168",
        description: "Table ice cream machine.",
        specs: [
          { label: "Description", value: "Table ice cream machine" },
          { label: "Power (kW)", value: "1.3, 220V" },
          { label: "Output", value: "18-25L/H" },
          { label: "CBM", value: "0.4" },
          { label: "Refrigerant", value: "R22" },
          { label: "Dimension (CM)", value: "52.5(L)*67.4(W)*86.8(H)" },
          { label: "Weight (KG)", value: "69" },
        ],
      },
    ],
  },
  {
    slug: "snowflake-ice-machine",
    name: "Snowflake Ice Machine",
    tagline: "Commercial snowflake ice machines",
    category: "snowflake-ice",
    image: imgFoodSnowflakeMachine.url,
    isNew: true,
    models: [
      {
        name: "120F",
        description: "Compact snowflake ice machine.",
        specs: [
          { label: "CBM", value: "0.15" },
          { label: "Power (KW)", value: "750W 220V" },
          { label: "Ice Production", value: "120kg/24h" },
          { label: "Refrigerant", value: "R290" },
          { label: "Weight (KG)", value: "32" },
          { label: "Dimension (CM)", value: "31(L)*57(W)*42(H)" },
        ],
      },
      {
        name: "124FD",
        description: "Higher-capacity snowflake ice machine.",
        specs: [
          { label: "CBM", value: "0.15" },
          { label: "Power (KW)", value: "1200W 220V" },
          { label: "Ice Production", value: "120kg/24h" },
          { label: "Refrigerant", value: "R290" },
          { label: "Weight (KG)", value: "35.5" },
          { label: "Dimension (CM)", value: "34(L)*53.5(W)*41.5(H)" },
        ],
      },
    ],
  },
];

// Display order per category — groups similar machines together.
const CATEGORY_ORDER: Partial<Record<Category, string[]>> = {
  agricultural: [
    // Rice
    "combined-rice-mill-plant", "rice-mill-pro-max", "rice-mill-ultra-pro-max", "mini-rice-machine", "rice-transplanter", "power-weeder",
    // Oil
    "oil-expeller", "temperature-control-oil-expeller", "hydraulic-oil-press", "oil-roster", "oil-filter",
    // Feed & Pellet
    "pet-fish-feed-extruder", "cattle-feed-pellet-machine", "biomass-pellet-machine", "feed-mixer", "feed-grinder",
    // Dryers
    "feed-dryer", "biomass-dryer",
    // Mills & Conveyors
    "hammer-mill", "screw-conveyor",
  ],
  food: [
    // Dryers
    "electric-dehydrator", "solar-dryer", "heat-pump-dryer", "freeze-dryer",
    // Grinders
    "grinder", "spice-grinder",
    // Slicers
    "slicer", "manual-vegetable-slicer",
    // Pasta / Noodle / Dumpling
    "pasta-macaroni-noodle-making-machine", "noodle-making-machine", "dumpling-making-machine", "momo-making-machine",
  ],
  bakery: [
    "gas-deck-oven", "electric-deck-oven",
    "professional-gas-pizza-oven", "professional-electric-pizza-oven",
    "planetary-mixer", "dough-mixer", "spiral-mixer",
    "bread-slicer",
  ],
  industrial: [
    "vertical-turret-milling-machine", "universal-milling-machine", "multifunctional-drilling-cum-milling-machine",
    "radial-drilling",
    "all-geared-lathe-machine",
    "hydraulic-surface-grinder",
    "cnc-wire-cut-edm", "press-brake",
  ],
};

export const productsByCategory = (cat: Category) => {
  const list = PRODUCTS.filter((p) => p.category === cat);
  const order = CATEGORY_ORDER[cat];
  if (!order) return list;
  const rank = new Map(order.map((s, i) => [s, i]));
  return [...list].sort((a, b) => {
    const ra = rank.get(a.slug) ?? Number.MAX_SAFE_INTEGER;
    const rb = rank.get(b.slug) ?? Number.MAX_SAFE_INTEGER;
    return ra - rb;
  });
};

export const findProduct = (cat: Category, slug: string) =>
  PRODUCTS.find((p) => p.category === cat && p.slug === slug);

export const CONTACT = {
  name: "Emtex Machinery Pvt Ltd",
  phone: "+91-9811014184",
  phones: ["+91-9811014184", "+91-9811914184"] as const,
  // These emails must always be presented together, in this order.
  emails: ["delhi@emtex.in", "emtexmachinery@gmail.com", "agro@emtex.in"] as const,
  /** Primary email — used as the recipient for mailto forms. */
  email: "delhi@emtex.in",
};

