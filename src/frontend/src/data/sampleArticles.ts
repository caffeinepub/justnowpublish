import type { Article } from "../backend.d";

const now = BigInt(Date.now());
const hour = BigInt(3600000);

export const sampleArticles: Article[] = [
  {
    id: BigInt(1),
    title:
      "Federal Reserve Signals Potential Rate Cuts as Inflation Cools to 2.1%",
    snippet:
      "The Federal Reserve indicated it may begin cutting interest rates as early as Q2 after inflation data showed a steady decline toward its 2% target, sparking a broad market rally.",
    category: "Finance",
    imageUrl: "https://picsum.photos/seed/finance1/800/500",
    source: "Reuters",
    sourceUrl: "#",
    publishedAt: now - hour,
    isBreaking: true,
    isTrending: true,
  },
  {
    id: BigInt(2),
    title:
      "Apple Unveils Revolutionary AI-Powered Neural Engine in M4 Pro Chip",
    snippet:
      "Apple's latest silicon breakthrough promises 3x faster on-device AI inference, enabling real-time language translation and image generation without cloud connectivity.",
    category: "Tech",
    imageUrl: "https://picsum.photos/seed/tech-apple/800/500",
    source: "The Verge",
    sourceUrl: "#",
    publishedAt: now - hour * BigInt(2),
    isBreaking: true,
    isTrending: true,
  },
  {
    id: BigInt(3),
    title:
      "UN Emergency Summit Convenes as Climate Tipping Points Reached in Three Regions",
    snippet:
      "World leaders gather in Geneva for an emergency session after scientists confirmed critical climate thresholds have been crossed in the Arctic, Amazon, and West Antarctic Ice Sheet.",
    category: "World",
    imageUrl: "https://picsum.photos/seed/world-climate/800/500",
    source: "BBC World",
    sourceUrl: "#",
    publishedAt: now - hour * BigInt(3),
    isBreaking: true,
    isTrending: false,
  },
  {
    id: BigInt(4),
    title:
      "Champions League Final: Real Madrid Stuns Manchester City 4-3 in Extra Time",
    snippet:
      "In a breathtaking final at Wembley, Vinicius Jr. scored a hat-trick as Real Madrid completed a historic comeback to claim their 16th European Cup title.",
    category: "Sports",
    imageUrl: "https://picsum.photos/seed/sports-soccer/800/500",
    source: "ESPN",
    sourceUrl: "#",
    publishedAt: now - hour * BigInt(4),
    isBreaking: false,
    isTrending: true,
  },
  {
    id: BigInt(5),
    title: "OpenAI Releases GPT-5 with Multimodal Reasoning Capabilities",
    snippet:
      "The latest model from OpenAI can process video, audio, and code simultaneously, marking a significant leap toward artificial general intelligence according to leading researchers.",
    category: "Tech",
    imageUrl: "https://picsum.photos/seed/tech-ai/800/500",
    source: "Wired",
    sourceUrl: "#",
    publishedAt: now - hour * BigInt(5),
    isBreaking: false,
    isTrending: true,
  },
  {
    id: BigInt(6),
    title: "Bitcoin Surges Past $120,000 as Institutional Adoption Accelerates",
    snippet:
      "Major pension funds and sovereign wealth funds have collectively allocated over $50 billion to Bitcoin ETFs, driving the cryptocurrency to new all-time highs.",
    category: "Finance",
    imageUrl: "https://picsum.photos/seed/finance-crypto/800/500",
    source: "CoinDesk",
    sourceUrl: "#",
    publishedAt: now - hour * BigInt(6),
    isBreaking: false,
    isTrending: true,
  },
  {
    id: BigInt(7),
    title: "NATO Expands Eastern Flank Presence with New Rapid Response Units",
    snippet:
      "Alliance ministers approved a €12 billion defense package to station permanent multinational battalions across Baltic states and Poland amid rising security concerns.",
    category: "World",
    imageUrl: "https://picsum.photos/seed/world-nato/600/400",
    source: "Politico",
    sourceUrl: "#",
    publishedAt: now - hour * BigInt(7),
    isBreaking: false,
    isTrending: false,
  },
  {
    id: BigInt(8),
    title: "SpaceX Starship Completes First Commercial Lunar Cargo Mission",
    snippet:
      "Elon Musk's aerospace company successfully delivered 22 tons of equipment to the lunar south pole, paving the way for NASA's Artemis crewed landing scheduled for 2027.",
    category: "Tech",
    imageUrl: "https://picsum.photos/seed/tech-space/800/500",
    source: "Space.com",
    sourceUrl: "#",
    publishedAt: now - hour * BigInt(8),
    isBreaking: false,
    isTrending: true,
  },
  {
    id: BigInt(9),
    title:
      "Global Semiconductor Shortage Eases as TSMC Taiwan Fab Reaches Full Capacity",
    snippet:
      "The world's largest chipmaker has ramped production at its newest 2nm facility, signaling relief for automotive and consumer electronics industries that have faced supply constraints.",
    category: "Tech",
    imageUrl: "https://picsum.photos/seed/tech-chips/800/500",
    source: "Bloomberg",
    sourceUrl: "#",
    publishedAt: now - hour * BigInt(9),
    isBreaking: false,
    isTrending: false,
  },
  {
    id: BigInt(10),
    title:
      "World Bank Approves $8 Billion Green Infrastructure Fund for Southeast Asia",
    snippet:
      "The landmark funding package will finance renewable energy grids, sustainable transport, and climate resilience projects across Vietnam, Indonesia, Philippines, and Thailand.",
    category: "Finance",
    imageUrl: "https://picsum.photos/seed/finance-green/800/500",
    source: "FT",
    sourceUrl: "#",
    publishedAt: now - hour * BigInt(10),
    isBreaking: false,
    isTrending: false,
  },
  {
    id: BigInt(11),
    title:
      "LeBron James Announces Retirement After Record-Breaking 22nd NBA Season",
    snippet:
      "The all-time scoring leader confirmed his retirement in an emotional press conference, citing his desire to invest full time in his media and education ventures.",
    category: "Sports",
    imageUrl: "https://picsum.photos/seed/sports-nba/800/500",
    source: "ESPN",
    sourceUrl: "#",
    publishedAt: now - hour * BigInt(11),
    isBreaking: false,
    isTrending: true,
  },
  {
    id: BigInt(12),
    title: "G20 Leaders Agree on Landmark Global Minimum Tax Framework",
    snippet:
      "Finance ministers from the world's 20 largest economies reached consensus on a 15% corporate minimum tax rate, targeting profit-shifting by multinational corporations.",
    category: "World",
    imageUrl: "https://picsum.photos/seed/world-g20/600/400",
    source: "Reuters",
    sourceUrl: "#",
    publishedAt: now - hour * BigInt(12),
    isBreaking: false,
    isTrending: false,
  },
  {
    id: BigInt(13),
    title:
      "Tesla Cybertruck 2.0 Sets New EV Range Record at 620 Miles Per Charge",
    snippet:
      "The updated Cybertruck featuring Tesla's next-generation 4680 battery cells achieved a record range during independent testing, outpacing all existing competitors.",
    category: "Tech",
    imageUrl: "https://picsum.photos/seed/tech-tesla/800/500",
    source: "Electrek",
    sourceUrl: "#",
    publishedAt: now - hour * BigInt(13),
    isBreaking: false,
    isTrending: false,
  },
  {
    id: BigInt(14),
    title:
      "Argentina Wins FIFA World Cup 2026 in Stunning Final Against France",
    snippet:
      "Lionel Messi's farewell tournament ended in glory as Argentina defeated defending champions France 3-2 in a penalty shootout at the expanded 48-team World Cup final.",
    category: "Sports",
    imageUrl: "https://picsum.photos/seed/sports-worldcup/800/500",
    source: "Sky Sports",
    sourceUrl: "#",
    publishedAt: now - hour * BigInt(14),
    isBreaking: false,
    isTrending: true,
  },
  {
    id: BigInt(15),
    title: "Middle East Peace Accord: Historic Agreement Signed in Cairo",
    snippet:
      "After months of negotiations brokered by Egypt, a landmark ceasefire and normalization agreement was signed by multiple regional powers, drawing cautious optimism from global leaders.",
    category: "World",
    imageUrl: "https://picsum.photos/seed/world-peace/600/400",
    source: "Al Jazeera",
    sourceUrl: "#",
    publishedAt: now - hour * BigInt(15),
    isBreaking: false,
    isTrending: false,
  },
];

export function getSampleByCategory(category: string): Article[] {
  return sampleArticles.filter(
    (a) => a.category.toLowerCase() === category.toLowerCase(),
  );
}

export function getSampleBreaking(): Article[] {
  return sampleArticles.filter((a) => a.isBreaking);
}

export function getSampleTrending(): Article[] {
  return sampleArticles.filter((a) => a.isTrending);
}

export function searchSample(keyword: string): Article[] {
  const q = keyword.toLowerCase();
  return sampleArticles.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.snippet.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q),
  );
}
