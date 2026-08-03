import monstera from "@/assets/plant-monstera.jpg";
import fiddle from "@/assets/plant-fiddle.jpg";
import snake from "@/assets/plant-snake.jpg";
import bird from "@/assets/plant-bird.jpg";
import olive from "@/assets/plant-olive.jpg";
import calathea from "@/assets/plant-calathea.jpg";
import lavender from "@/assets/plant-lavender.jpg";

export type Placement = "Indoor" | "Outdoor";

export interface Plant {
  slug: string;
  name: string;
  scientificName: string;
  price: number;
  compareAtPrice?: number;
  inStock: boolean;
  stockCount: number;
  rating: number;
  reviewCount: number;
  category: string;
  placement: Placement;
  description: string;
  care: string;
  water: string;
  sunlight: string;
  temperature: string;
  humidity: string;
  growthSpeed: string;
  potSize: string;
  height: string;
  fertilizer: string;
  image: string;
  addedAt: string;
  popularity: number;
  bestSeller?: boolean;
  newArrival?: boolean;
}

export const categories = [
  "Statement Foliage",
  "Low Light",
  "Trees",
  "Patterned Leaves",
  "Aromatic",
] as const;

export const plants: Plant[] = [
  {
    slug: "monstera-deliciosa",
    name: "Monstera Deliciosa",
    scientificName: "Monstera deliciosa",
    price: 89,
    compareAtPrice: 110,
    inStock: true,
    stockCount: 24,
    rating: 4.8,
    reviewCount: 214,
    category: "Statement Foliage",
    placement: "Indoor",
    description:
      "The swiss cheese plant — architectural fenestrated leaves that fill a corner within a single season.",
    care: "Wipe leaves monthly, rotate a quarter turn each week, repot every second spring.",
    water: "Every 7–10 days, when the top 5cm is dry",
    sunlight: "Bright indirect",
    temperature: "18–27°C",
    humidity: "50–70%",
    growthSpeed: "Fast",
    potSize: "24cm nursery pot",
    height: "80–100cm",
    fertilizer: "Balanced 20-20-20, monthly in spring and summer",
    image: monstera,
    addedAt: "2026-05-12",
    popularity: 98,
    bestSeller: true,
  },
  {
    slug: "fiddle-leaf-fig",
    name: "Fiddle Leaf Fig",
    scientificName: "Ficus lyrata",
    price: 145,
    inStock: true,
    stockCount: 9,
    rating: 4.5,
    reviewCount: 168,
    category: "Trees",
    placement: "Indoor",
    description:
      "A sculptural indoor tree with broad violin-shaped leaves. Rewards a consistent routine.",
    care: "Keep in one position — it dislikes moving. Dust leaves fortnightly.",
    water: "Every 7 days, allow the top third to dry",
    sunlight: "Bright, some direct morning sun",
    temperature: "16–24°C",
    humidity: "40–60%",
    growthSpeed: "Moderate",
    potSize: "28cm nursery pot",
    height: "120–150cm",
    fertilizer: "High-nitrogen feed, every 4 weeks in growing season",
    image: fiddle,
    addedAt: "2026-04-02",
    popularity: 88,
    bestSeller: true,
  },
  {
    slug: "snake-plant",
    name: "Snake Plant",
    scientificName: "Dracaena trifasciata",
    price: 45,
    compareAtPrice: 58,
    inStock: true,
    stockCount: 60,
    rating: 4.9,
    reviewCount: 402,
    category: "Low Light",
    placement: "Indoor",
    description:
      "Near indestructible upright blades. Tolerates neglect, low light, and dry air with grace.",
    care: "Err on the side of underwatering. Never let the crown sit wet.",
    water: "Every 3–4 weeks",
    sunlight: "Low to bright indirect",
    temperature: "15–29°C",
    humidity: "30–50%",
    growthSpeed: "Slow",
    potSize: "17cm nursery pot",
    height: "50–70cm",
    fertilizer: "Cactus feed, twice per year",
    image: snake,
    addedAt: "2026-03-18",
    popularity: 94,
    bestSeller: true,
  },
  {
    slug: "bird-of-paradise",
    name: "Bird of Paradise",
    scientificName: "Strelitzia reginae",
    price: 189,
    inStock: true,
    stockCount: 6,
    rating: 4.7,
    reviewCount: 91,
    category: "Statement Foliage",
    placement: "Indoor",
    description:
      "Paddle leaves and crane-like blooms. The most theatrical plant we grow.",
    care: "Give it the brightest spot you have; blooms need maturity and light.",
    water: "Every 7 days in summer, every 14 in winter",
    sunlight: "Direct to bright indirect",
    temperature: "18–30°C",
    humidity: "50–70%",
    growthSpeed: "Moderate",
    potSize: "30cm woven basket",
    height: "130–160cm",
    fertilizer: "Bloom booster feed, fortnightly in summer",
    image: bird,
    addedAt: "2026-06-21",
    popularity: 76,
    newArrival: true,
  },
  {
    slug: "olive-tree",
    name: "Mediterranean Olive",
    scientificName: "Olea europaea",
    price: 129,
    inStock: false,
    stockCount: 0,
    rating: 4.6,
    reviewCount: 57,
    category: "Trees",
    placement: "Outdoor",
    description:
      "Silvered leaves and a gnarled trunk. Thrives on a sunny terrace and improves with age.",
    care: "Prune lightly in late spring. Protect from prolonged hard frost.",
    water: "Every 10–14 days, deep soak",
    sunlight: "Full sun",
    temperature: "5–35°C",
    humidity: "30–50%",
    growthSpeed: "Slow",
    potSize: "26cm terracotta",
    height: "90–120cm",
    fertilizer: "Slow-release citrus feed, twice per year",
    image: olive,
    addedAt: "2026-02-08",
    popularity: 64,
  },
  {
    slug: "calathea-orbifolia",
    name: "Calathea Orbifolia",
    scientificName: "Goeppertia orbifolia",
    price: 68,
    inStock: true,
    stockCount: 15,
    rating: 4.3,
    reviewCount: 132,
    category: "Patterned Leaves",
    placement: "Indoor",
    description:
      "Wide silver-striped leaves that fold upward at dusk. A quietly animated plant.",
    care: "Use filtered or rainwater — sensitive to minerals in tap water.",
    water: "Every 5–7 days, keep evenly moist",
    sunlight: "Medium indirect, no direct sun",
    temperature: "18–26°C",
    humidity: "60–80%",
    growthSpeed: "Moderate",
    potSize: "19cm ribbed ceramic",
    height: "45–60cm",
    fertilizer: "Diluted balanced feed, monthly",
    image: calathea,
    addedAt: "2026-06-30",
    popularity: 71,
    newArrival: true,
  },
  {
    slug: "english-lavender",
    name: "English Lavender",
    scientificName: "Lavandula angustifolia",
    price: 32,
    compareAtPrice: 39,
    inStock: true,
    stockCount: 48,
    rating: 4.7,
    reviewCount: 220,
    category: "Aromatic",
    placement: "Outdoor",
    description:
      "Fragrant summer spikes, loved by pollinators and just as happy on a windowsill.",
    care: "Cut back by a third after flowering to keep the shape compact.",
    water: "Every 10 days, let soil dry fully",
    sunlight: "Full sun",
    temperature: "5–30°C",
    humidity: "30–45%",
    growthSpeed: "Fast",
    potSize: "16cm stone pot",
    height: "30–45cm",
    fertilizer: "Low-nitrogen feed, once in spring",
    image: lavender,
    addedAt: "2026-07-14",
    popularity: 82,
    newArrival: true,
  },
];

export const getPlant = (slug: string) => plants.find((p) => p.slug === slug);
