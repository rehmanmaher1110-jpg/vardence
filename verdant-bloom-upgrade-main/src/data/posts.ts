export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readMinutes: number;
  sections: { heading: string; body: string[] }[];
}

export const posts: BlogPost[] = [
  {
    slug: "indoor-plant-buying-guide",
    title: "Indoor Plant Buying Guide: Choosing a Plant That Suits Your Room",
    excerpt:
      "How to match light, humidity and your own routine to the right houseplant — before you spend anything.",
    category: "Buying guides",
    date: "2026-07-06",
    readMinutes: 6,
    sections: [
      {
        heading: "Start with light, not looks",
        body: [
          "Light is the single factor you cannot change with effort. Stand where the plant will live at midday: if you can read a book comfortably without a lamp, you have bright indirect light and most tropical foliage will thrive. If you need a lamp, you are in low-light territory, which suits snake plants, ZZ plants and aspidistra.",
          "South-facing windowsills receive direct sun for hours. That suits olives, lavender and cacti, and scorches calathea within a week.",
        ],
      },
      {
        heading: "Be honest about your routine",
        body: [
          "Plants fail from inconsistency far more than from neglect. If you travel often, choose species that tolerate a missed month — a snake plant is genuinely happier forgotten than fussed over.",
          "If you enjoy a weekly ritual, thirstier plants such as calathea and ferns will reward the attention with fast, visible growth.",
        ],
      },
      {
        heading: "Check the root ball, not the leaves",
        body: [
          "A glossy display plant with a loose, underdeveloped root ball will stall for months. Every plant we ship is rooted through its nursery pot and hardened under real light for a full season before it is listed, which is why it settles quickly after delivery.",
        ],
      },
    ],
  },
  {
    slug: "outdoor-planting-seasonal-guide",
    title: "Outdoor Planting: A Season-by-Season Gardening Guide",
    excerpt:
      "What to plant, feed, prune and protect through spring, summer, autumn and winter in a temperate garden.",
    category: "Seasonal tips",
    date: "2026-06-15",
    readMinutes: 7,
    sections: [
      {
        heading: "Spring — establish and feed",
        body: [
          "March to May is the planting window. Soil is warming, rainfall is reliable, and roots establish before summer stress arrives. Start a balanced feed as new growth appears and repot anything that dried out unusually fast last year.",
        ],
      },
      {
        heading: "Summer — water deeply, less often",
        body: [
          "A long soak twice a week builds deeper roots than a daily sprinkle. Mulch containers to slow evaporation, and move young trees out of harsh afternoon sun in a heatwave.",
          "Cut lavender back by a third once flowering finishes to keep the plant compact rather than woody.",
        ],
      },
      {
        heading: "Autumn — plant trees, stop feeding",
        body: [
          "Warm soil and cool air make autumn the best moment to plant trees and shrubs. Stop feeding by late September so soft growth is not caught by the first frost.",
        ],
      },
      {
        heading: "Winter — protect and wait",
        body: [
          "Raise pots onto feet so they drain freely, wrap terracotta that could crack, and fleece anything borderline hardy such as young olives. Water sparingly; frozen roots cannot drink.",
        ],
      },
    ],
  },
  {
    slug: "why-houseplant-leaves-turn-yellow",
    title: "Why Houseplant Leaves Turn Yellow — And How to Fix It",
    excerpt:
      "Six common causes of yellowing leaves, how to tell them apart, and what to change this week.",
    category: "Plant care",
    date: "2026-05-28",
    readMinutes: 5,
    sections: [
      {
        heading: "Overwatering is the usual culprit",
        body: [
          "Soft, uniformly yellow lower leaves with damp soil point to roots that cannot breathe. Let the top third of the compost dry fully, and check that the pot actually drains.",
        ],
      },
      {
        heading: "Underwatering looks different",
        body: [
          "Thirst yellows leaves from the edges inward and leaves them crisp rather than limp. Soak the pot in a basin for twenty minutes and let it drain.",
        ],
      },
      {
        heading: "Light, feed and age",
        body: [
          "Pale new growth means too little light. Yellowing between green veins usually means a nutrient shortfall — feed at half strength during the growing season. And an occasional old leaf yellowing at the base is simply the plant retiring it, not a problem to solve.",
        ],
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
