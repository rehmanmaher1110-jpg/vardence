import { plants, type Plant } from "./plants";

export interface PlantFaq {
  question: string;
  answer: string;
}

export interface PlantReview {
  author: string;
  location: string;
  rating: number;
  date: string;
  body: string;
}

export interface PlantContent {
  benefits: string[];
  faqs: PlantFaq[];
  reviews: PlantReview[];
}

const overrides: Record<string, Partial<PlantContent>> = {
  "monstera-deliciosa": {
    benefits: [
      "Fills a large corner quickly — visible new growth every few weeks in summer.",
      "Tolerant of average indoor humidity once established.",
      "Easy to propagate from a node cutting, so one plant becomes several.",
    ],
    faqs: [
      {
        question: "Why do the new leaves have no holes?",
        answer:
          "Fenestration develops with maturity and light. Young leaves emerge solid; move the plant closer to a bright window and the next flush will usually split.",
      },
      {
        question: "Does a monstera need a moss pole?",
        answer:
          "Not to survive, but aerial roots that grip a damp pole support noticeably larger leaves. Add one once stems reach about a metre.",
      },
      {
        question: "Is Monstera deliciosa safe around pets?",
        answer:
          "No. The sap contains calcium oxalate and irritates cats and dogs if chewed. Place it out of reach of curious pets.",
      },
    ],
  },
  "snake-plant": {
    benefits: [
      "Survives weeks without water, ideal for travellers and first-time plant owners.",
      "Grows happily in low light where most foliage plants sulk.",
      "Upright form fits narrow hallways, shelves and bathroom corners.",
    ],
    faqs: [
      {
        question: "How often should I water a snake plant?",
        answer:
          "Every three to four weeks in summer and roughly every six in winter. When in doubt, wait — root rot from overwatering is the only common way to lose one.",
      },
      {
        question: "Will it really grow in a dark room?",
        answer:
          "It will persist in low light but grows faster and keeps stronger variegation in bright indirect light.",
      },
    ],
  },
  "english-lavender": {
    benefits: [
      "Draws bees and butterflies through the whole of midsummer.",
      "Flowers dry well for scenting drawers and linen.",
      "Hardy down to about -10°C in free-draining soil.",
    ],
    faqs: [
      {
        question: "Can lavender be grown in a pot?",
        answer:
          "Yes. Use a gritty, free-draining mix and a pot with generous drainage holes; lavender dislikes sitting in wet compost far more than it dislikes drought.",
      },
      {
        question: "When should I prune it?",
        answer:
          "Cut back by about a third straight after flowering, staying above the woody base. Old wood rarely reshoots.",
      },
    ],
  },
};

const genericFaqs = (plant: Plant): PlantFaq[] => [
  {
    question: `How often should I water ${plant.name}?`,
    answer: `${plant.water}. Check the soil before watering rather than following a fixed schedule — a light pot means it is ready for another drink.`,
  },
  {
    question: `How much light does ${plant.name} need?`,
    answer: `${plant.sunlight}. Pale, stretched growth means it wants more light; bleached or crisp leaf edges mean it is getting too much direct sun.`,
  },
  {
    question: "How does it arrive?",
    answer: `Rooted in its ${plant.potSize}, packed in a moisture-locked crate and dispatched within 48 hours, with a care sheet written by the grower who raised it.`,
  },
];

const genericReviews = (plant: Plant): PlantReview[] => [
  {
    author: "Hannah W.",
    location: "Manchester",
    rating: 5,
    date: "2026-06-08",
    body: `The ${plant.name} arrived in better condition than anything I've had from a garden centre — well rooted, no damaged leaves, and it settled in within a fortnight.`,
  },
  {
    author: "Daniel R.",
    location: "Cardiff",
    rating: Math.max(4, Math.round(plant.rating)),
    date: "2026-05-21",
    body: `Exactly as described and the care card matched what the plant actually needed. Packaging was excellent.`,
  },
];

export function getPlantContent(plant: Plant): PlantContent {
  const o = overrides[plant.slug] ?? {};
  return {
    benefits: o.benefits ?? [
      `Grown and hardened in our Kent glasshouses, so it adapts to a home environment quickly.`,
      `Suited to ${plant.placement.toLowerCase()} positions with ${plant.sunlight.toLowerCase()} light.`,
      `Low-fuss routine: ${plant.water.toLowerCase()}.`,
    ],
    faqs: o.faqs ?? genericFaqs(plant),
    reviews: o.reviews ?? genericReviews(plant),
  };
}

export const relatedPlants = (plant: Plant, count = 3) => {
  const sameCategory = plants.filter(
    (p) => p.slug !== plant.slug && p.category === plant.category,
  );
  const rest = plants.filter((p) => p.slug !== plant.slug && p.category !== plant.category);
  return [...sameCategory, ...rest].slice(0, count);
};
