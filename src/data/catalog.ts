export interface BagProduct {
  id: string;
  name: string;
  shortName: string;
  price: number;
  priceFormatted: string;
  image: string;
  category: "recent" | "top" | "trending" | "foryou";
  specs: {
    style: string;
    size: string;
    carry: string;
    bestFor: string;
    color: string;
    summaryNote: string;
  };
}

export const BAG_CATALOG: BagProduct[] = [
  {
    id: "tabby-26",
    name: "Tabby Shoulder Bag 26",
    shortName: "Tabby 26",
    price: 475,
    priceFormatted: "$475",
    image: "/assets/figma/bag-tabby-26.png",
    category: "top",
    specs: {
      style: "Structured icon",
      size: "Medium",
      carry: "Shoulder + Crossbody",
      bestFor: "Day to evening",
      color: "Black / Brass",
      summaryNote:
        "The Tabby 26 pairs archival structured polish with two detachable straps that transition effortlessly from daytime tailoring to evening.",
    },
  },
  {
    id: "soft-tabby-20",
    name: "Soft Tabby Shoulder Bag 20",
    shortName: "Soft Tabby 20",
    price: 375,
    priceFormatted: "$375",
    image: "/assets/figma/bag-soft-tabby-20.png",
    category: "foryou",
    specs: {
      style: "Relaxed flap shoulder",
      size: "Small",
      carry: "Handle + Crossbody",
      bestFor: "Dinner / Weekends",
      color: "Maple / Brass",
      summaryNote:
        "The Soft Tabby 20 softens our iconic C hardware in supple smooth leather for a compact, easygoing silhouette.",
    },
  },
  {
    id: "juliet-25",
    name: "Juliet Shoulder Bag 25 With Quilting And Charms",
    shortName: "Juliet 25",
    price: 525,
    priceFormatted: "$525",
    image: "/assets/figma/bag-juliet-25.png",
    category: "recent",
    specs: {
      style: "Crescent hobo",
      size: "Small / Medium",
      carry: "Shoulder + Chain",
      bestFor: "Going out / Statement",
      color: "Black",
      summaryNote:
        "The Juliet 25 brings plush quilting and sculptural chain charms for an unmistakable statement silhouette.",
    },
  },
  {
    id: "ergo-26",
    name: "Belted Ergo Shoulder Bag 26 In Signature Jacquard",
    shortName: "Belted Ergo 26",
    price: 295,
    priceFormatted: "$295",
    image: "/assets/figma/bag-ergo-jacquard.png",
    category: "trending",
    specs: {
      style: "Curved hobo",
      size: "Small / Medium",
      carry: "Shoulder Only",
      bestFor: "Casual days",
      color: "Oak / Maple",
      summaryNote:
        "The Belted Ergo 26 nods to 90s Coach heritage in woven Signature jacquard with a sleek belted buckle.",
    },
  },
  {
    id: "chelsea-30",
    name: "Chelsea Shoulder Bag 30",
    shortName: "Chelsea 30",
    price: 325,
    priceFormatted: "$325",
    image: "/assets/figma/bag-chelsea-30.png",
    category: "trending",
    specs: {
      style: "Structured satchel",
      size: "Medium",
      carry: "Handle + Strap",
      bestFor: "Work / Events",
      color: "Dark Cherry",
      summaryNote:
        "The Chelsea 30 balances a relaxed East-West flap with rich dark cherry leather that transitions seamlessly from office to dinner.",
    },
  },
  {
    id: "brooklyn-28",
    name: "Brooklyn Shoulder Bag 28",
    shortName: "Brooklyn 28",
    price: 295,
    priceFormatted: "$295",
    image: "/assets/figma/bag-brooklyn-28.png",
    category: "recent",
    specs: {
      style: "Minimalist hobo",
      size: "Medium",
      carry: "Shoulder Only",
      bestFor: "Everyday carry",
      color: "Dark Ruby",
      summaryNote:
        "The Brooklyn 28 is an effortlessly draped natural grain leather hobo with generous room and clean lines.",
    },
  },
  {
    id: "tabby-chain-19",
    name: "Tabby Chain Crossbody 19",
    shortName: "Tabby Chain Crossbody 19",
    price: 295,
    priceFormatted: "$295",
    image: "/assets/figma/bag-soft-tabby-20.png",
    category: "recent",
    specs: {
      style: "Compact chain crossbody",
      size: "Mini / Small",
      carry: "Chain + Crossbody",
      bestFor: "Evenings / Hands-free",
      color: "Black / Brass",
      summaryNote:
        "The Tabby Chain Crossbody 19 distills our structured Signature C hardware into a compact leather silhouette with a gleaming detachable chain.",
    },
  },
  {
    id: "tabby-26-crystal",
    name: "Tabby Shoulder Bag 26 in Crystal Signature Jacquard",
    shortName: "Tabby 26 Crystal",
    price: 495,
    priceFormatted: "$495",
    image: "/assets/figma/bag-tabby-26-crystal.jpg",
    category: "top",
    specs: {
      style: "Structured icon",
      size: "Medium",
      carry: "Shoulder + Crossbody",
      bestFor: "Going out / Statement",
      color: "Crystal Signature Jacquard",
      summaryNote:
        "The Tabby 26 in Crystal Signature Jacquard catches every light with shimmering C motifs and our sculpted Signature clasp.",
    },
  },
  {
    id: "kisslock-30",
    name: "Kisslock Frame Bag 30 in Dark Cherry",
    shortName: "Kisslock Frame",
    price: 475,
    priceFormatted: "$475",
    image: "/assets/figma/bag-kisslock-30.jpg",
    category: "trending",
    specs: {
      style: "Frame clutch",
      size: "Medium",
      carry: "Shoulder + Frame",
      bestFor: "Evenings / Vintage polish",
      color: "Dark Cherry",
      summaryNote:
        "The Kisslock Frame Bag 30 in Dark Cherry brings polished, vintage-inspired structure with a gleaming gold kisslock closure.",
    },
  },
];

/** v2 only: "Hardware & detail" line in the compare spec rows. Additive; keyed by BagProduct.id. */
export const BAG_HARDWARE_DETAIL: Record<string, string> = {
  "tabby-26": "Signature C brass pushlock",
  "soft-tabby-20": "Soft C brass pushlock",
  "juliet-25": "Quilted nappa + detachable charms",
  "ergo-26": "Horsebit-style belt hardware",
  "chelsea-30": "Polished brass turnlock",
  "brooklyn-28": "Brass hardware + zip top",
  "tabby-chain-19": "Brass C pushlock + detachable chain",
  "tabby-26-crystal": "Crystal jacquard + brass pushlock",
  "kisslock-30": "Gold kisslock frame closure",
};

/** v2 only: short "why it matches" tag + colorway dots shown on in-thread recommendation cards. Additive; keyed by BagProduct.id. */
export interface BagMatchMeta {
  matchTag: string;
  /** Colorway dot fills (data values, not design tokens) */
  swatches: string[];
  /** Extra colorways not shown as dots, rendered as "+N" */
  moreColors?: number;
}

export const BAG_MATCH_META: Record<string, BagMatchMeta> = {
  "tabby-26": {
    matchTag: "Iconic C clasp",
    swatches: ["#111111", "#b08d57", "#8c5a3c", "#d8c7ae"],
    moreColors: 3,
  },
  "soft-tabby-20": {
    matchTag: "Soft & compact",
    swatches: ["#b9794a", "#111111", "#d8c7ae"],
    moreColors: 2,
  },
  "juliet-25": {
    matchTag: "Bold charms",
    swatches: ["#111111", "#7a1f2b", "#d8c7ae", "#6e7f6a"],
    moreColors: 3,
  },
  "ergo-26": {
    matchTag: "90s heritage",
    swatches: ["#8a6b4a", "#111111", "#3b4a63"],
    moreColors: 1,
  },
  "chelsea-30": {
    matchTag: "Desk to dinner",
    swatches: ["#5a1a24", "#111111", "#8a6b4a"],
    moreColors: 2,
  },
  "brooklyn-28": {
    matchTag: "Everyday carry",
    swatches: ["#6b1a2a", "#111111", "#c9b8a0"],
    moreColors: 2,
  },
  "tabby-chain-19": {
    matchTag: "Hands-free chain",
    swatches: ["#111111", "#b08d57"],
    moreColors: 3,
  },
  "tabby-26-crystal": {
    matchTag: "Crystal shimmer",
    swatches: ["#c9c4d4", "#111111"],
    moreColors: 1,
  },
  "kisslock-30": {
    matchTag: "Vintage frame",
    swatches: ["#5a1a24", "#111111", "#b08d57"],
    moreColors: 2,
  },
};

export const DEFAULT_RECENT_COMPARE_BAGS: [BagProduct, BagProduct] = [
  BAG_CATALOG[0], // Tabby Shoulder Bag 26 ($475)
  BAG_CATALOG[6], // Tabby Chain Crossbody 19 ($295)
];

export const PLP_ROWS: [BagProduct, BagProduct][] = [
  [BAG_CATALOG[0], BAG_CATALOG[1]],
  [BAG_CATALOG[2], BAG_CATALOG[3]],
  [BAG_CATALOG[4], BAG_CATALOG[5]],
  [BAG_CATALOG[1], BAG_CATALOG[2]],
  [BAG_CATALOG[5], BAG_CATALOG[0]],
  [BAG_CATALOG[3], BAG_CATALOG[4]],
  [BAG_CATALOG[2], BAG_CATALOG[1]],
];

export const PLP_COMPARE_ROWS: [BagProduct, BagProduct][] = [
  [BAG_CATALOG[0], BAG_CATALOG[6]],
  [BAG_CATALOG[1], BAG_CATALOG[2]],
  [BAG_CATALOG[4], BAG_CATALOG[5]],
  [BAG_CATALOG[3], BAG_CATALOG[1]],
  [BAG_CATALOG[2], BAG_CATALOG[4]],
  [BAG_CATALOG[5], BAG_CATALOG[3]],
  [BAG_CATALOG[1], BAG_CATALOG[4]],
];

/** Figma chat 22 product row (nodes 2014:12839–2014:12841). */
export const STATEMENT_CAROUSEL_BAGS: BagProduct[] = [
  BAG_CATALOG[2], // Juliet Shoulder Bag 25 ($525)
  BAG_CATALOG[0], // Tabby Shoulder Bag 26 ($475)
  BAG_CATALOG[8], // Kisslock Frame ($475)
];

/** Figma chat 22 intro bubble (node 2301:54339). */
export const STATEMENT_LEAD =
  "Statement styles come down to the details. Pick one that feels like you and let it carry the look";

/** Figma chat 22 curation bubble after the carousel (node 2014:12842). */
export const STATEMENT_CURATION =
  "Wear the Tabby when you want every light to find you. Reach for the Kisslock Frame when you want high shine and a vintage shape. Choose the Chelsea when you want to keep it moody in dark cherry.";

/** Flip to `"demo-chat"` to restore the floating bubble ad layout. */
export type ContentSpotAdLayout = "prompts" | "demo-chat";
export const CONTENT_SPOT_AD_LAYOUT: ContentSpotAdLayout = "prompts";

export type ContentSpotMode = "general" | "prompted" | "compare";

/**
 * How the shopper is offered the assistant on the results page. One at a time, so a demo
 * shows each surface on its own. Figma "SRP 2 Entry Points" (node 2221:49717).
 */
export type EntryPoint = "content-spot" | "prompt-rail" | "floating-button";

export const ENTRY_POINT_LABELS: Record<EntryPoint, string> = {
  "content-spot": "Content spot",
  "prompt-rail": "Prompt rail",
  "floating-button": "Floating button",
};

export const DEFAULT_ENTRY_POINT: EntryPoint = "content-spot";

export const STATEMENT_PROMPT = "Show me something that makes a statement";
export const COMPARE_TABBYS_PROMPT = "Compare the Tabbys I viewed";
export const COMPARE_LOADING_COPY = "Comparing side by side...";
export const HOW_TO_WEAR_PROMPT = "Show me how to wear it";
export const UGC_PLAY_PROMPT = "Play this look";

/** Figma chat 22 option pills (node 2220:24010). */
export const STATEMENT_FOLLOW_UP_OPTIONS = [
  "Which is best for going out?",
  "Show me something more unexpected",
  "More with gold hardware",
];

export const STUB_FOLLOW_UP_OPTIONS = [
  "Show me something that makes a statement",
  "Which is best for going out?",
  "More with gold hardware",
];

export interface ContentSpotAdCopy {
  /** Two-line headline as authored in Figma. */
  headlineLines: [string, string];
  prompts: string[];
}

/**
 * The three shopper journeys the demo can run, each starting from a different search.
 * Switching one swaps the results headline and every contextual prompt in the experience
 * (content spot, prompt rail, floating button) so all entry points stay on the same story.
 */
export type DemoUseCase = "product-type" | "product-name" | "use-case";

export interface DemoUseCaseCopy {
  id: DemoUseCase;
  /** Shown in the demo widget, e.g. "Work tote". */
  label: string;
  /** How she got here, e.g. "by use case". Pairs with `label` in the demo widget. */
  method: string;
  /** What she typed into search. */
  query: string;
  resultsHeadline: string;
  /** Two-line content-spot ad headline. */
  adHeadlineLines: [string, string];
  /** Contextual prompts in Figma order. Entry points with less room take the first N. */
  prompts: string[];
  /** The two bags she viewed in this journey; the compare scenario starts from them. */
  comparePair: [BagProduct, BagProduct];
}

export const DEMO_USE_CASES: Record<DemoUseCase, DemoUseCaseCopy> = {
  "product-type": {
    id: "product-type",
    label: "Shoulder bag",
    method: "by product type",
    query: "shoulder bag",
    comparePair: [BAG_CATALOG[0], BAG_CATALOG[2]],
    resultsHeadline: "150 results for shoulder bags",
    adHeadlineLines: ["Still looking for the one?", "Just ask."],
    prompts: [
      "Show me something that makes a statement",
      "Small but can still fit my phone",
      "Wear it two ways",
      "Match my going-out look",
      "Perfect everyday go-to's",
    ],
  },
  "product-name": {
    id: "product-name",
    label: "Tabby",
    method: "by product name",
    query: "tabby",
    comparePair: [BAG_CATALOG[0], BAG_CATALOG[6]],
    resultsHeadline: "24 results for Tabby",
    adHeadlineLines: ["Not sure which Tabby?", "Just ask."],
    prompts: [
      "Which Tabby size is right for me?",
      "What fits inside?",
      "Help me pick a look and feel",
      "Show me how it wears",
      "Can I wear it as crossbody?",
    ],
  },
  "use-case": {
    id: "use-case",
    label: "Work tote",
    method: "by use case",
    query: "work tote",
    comparePair: [BAG_CATALOG[5], BAG_CATALOG[4]],
    resultsHeadline: "86 results for work totes",
    adHeadlineLines: ["Need one that works harder?", "Just ask."],
    prompts: [
      "Will my laptop fit?",
      "Totes that won't weigh me down",
      "Keeps my essentials from falling out",
      "Made to move with me",
      "Pockets that keep me organized",
    ],
  },
};

export const DEFAULT_DEMO_USE_CASE: DemoUseCase = "product-type";

/** Shoulder Bag content-spot ad prompts (Kelcie Mohr copy, Nov 2026). */
export const PROMPTED_AD_PROMPTS = [
  "Show me something that makes a statement",
  "Perfect everyday go-to's",
  "Match my going-out look",
] as const;

export function getContentSpotAdCopy(
  mode: ContentSpotMode,
  recentPair: [BagProduct, BagProduct] = DEFAULT_RECENT_COMPARE_BAGS,
  useCase: DemoUseCase = DEFAULT_DEMO_USE_CASE
): ContentSpotAdCopy {
  if (mode === "compare") {
    const [bagA, bagB] = recentPair;
    const bothTabby =
      bagA.name.toLowerCase().includes("tabby") &&
      bagB.name.toLowerCase().includes("tabby");

    return {
      headlineLines: bothTabby
        ? ["Torn between two Tabbys?", "Just ask."]
        : ["Torn between two styles?", "Just ask."],
      prompts: bothTabby
        ? [
            COMPARE_TABBYS_PROMPT,
            "Show me what fits inside",
            "Can I wear as a crossbody?",
          ]
        : [
            `Compare the ${bagA.shortName} and ${bagB.shortName} I viewed`,
            "Show me what fits inside",
            "Can I wear as a crossbody?",
          ],
    };
  }

  // Figma assistant ad 2219:49477 — three prompts fit the card at 430px.
  const copy = DEMO_USE_CASES[useCase];
  return {
    headlineLines: [...copy.adHeadlineLines],
    prompts: copy.prompts.slice(0, 3),
  };
}

export function getCompareSpotCopy(recentPair: [BagProduct, BagProduct]): {
  userPrompt: string;
  assistantPreview: string;
} {
  const [bagA, bagB] = recentPair;
  const bothTabby =
    bagA.name.toLowerCase().includes("tabby") &&
    bagB.name.toLowerCase().includes("tabby");

  return {
    userPrompt: bothTabby
      ? COMPARE_TABBYS_PROMPT
      : `Compare ${bagA.shortName} and ${bagB.shortName}`,
    assistantPreview: COMPARE_LOADING_COPY,
  };
}

export interface UgcClip {
  id: string;
  image: string;
  alt: string;
}

export const HOW_TO_WEAR_UGC_CLIPS: UgcClip[] = [
  {
    id: "ugc-tabby-1",
    image: "/assets/figma/ugc-tabby-1.jpg",
    alt: "Tabby bag styled in a UGC clip",
  },
  {
    id: "ugc-tabby-2",
    image: "/assets/figma/ugc-tabby-2.jpg",
    alt: "Tabby bag on a counter in a UGC clip",
  },
  {
    id: "ugc-tabby-3",
    image: "/assets/figma/ugc-tabby-3.jpg",
    alt: "Crystal Tabby bag in a UGC clip",
  },
];

export interface StarterAction {
  id: "narrow" | "outfit" | "compare" | "gift";
  label: string;
  icon: string;
  row: 1 | 2;
}

export const COLD_START_ACTIONS: StarterAction[] = [
  {
    id: "narrow",
    label: "Narrow down results in this page",
    icon: "/assets/figma/icon-feature-search.svg",
    row: 1,
  },
  {
    id: "outfit",
    label: "Match a bag to my outfit",
    icon: "/assets/figma/icon-ar-outfit.svg",
    row: 1,
  },
  {
    id: "compare",
    label: "Compare two bags",
    icon: "/assets/figma/icon-split-compare.svg",
    row: 2,
  },
  {
    id: "gift",
    label: "Help me find something for...",
    icon: "/assets/figma/icon-forum.svg",
    row: 2,
  },
];

export interface CannedReply {
  leadParagraphs: string[];
  bags?: BagProduct[];
  featuredBag?: BagProduct;
  followUpNote?: string;
  ugcClips?: UgcClip[];
  options?: string[];
}

export const OUTFIT_STARTER_PROMPT = "Match a bag to my outfit";

export const STORIES_COMPARE_PAIR: [BagProduct, BagProduct] = [
  BAG_CATALOG[2], // Juliet Shoulder Bag 25 ($525) — Quilted Leather
  BAG_CATALOG[0], // Tabby Shoulder Bag 26 ($475) — Soft Leather
];

export interface StoriesStarterCard {
  id: "two-ways" | "statement" | "going-out";
  lines: [string, string];
  prompt: string;
}

export const STORIES_STARTER_CARDS: StoriesStarterCard[] = [
  {
    id: "two-ways",
    lines: ["Can be worn", "two ways"],
    prompt: "Show me bags that can be worn two ways",
  },
  {
    id: "statement",
    lines: ["Something that", "makes a statement"],
    prompt: STATEMENT_PROMPT,
  },
  {
    id: "going-out",
    lines: ["Match my going", "out look"],
    prompt: "Match my going out look",
  },
];

export const OUTFIT_SELFIE_PREVIEW = {
  image: "/assets/figma/ad-model.png",
  title: "Your look",
  /** Two-line caption matching Outfit / Selfie picked in Figma */
  subtitleLines: ["Cream & navy knit", "with gold accents"] as const,
} as const;

export const OUTFIT_MATCH_REPLY: CannedReply = {
  leadParagraphs: [
    "Love the cream and navy knit with warm gold jewelry. Rich maple, dark cherry, and sculpted brass hardware will ground the pattern without competing with it.",
  ],
  bags: [BAG_CATALOG[1], BAG_CATALOG[4], BAG_CATALOG[0]],
  options: [
    "Compare Soft Tabby 20 and Chelsea 30",
    "Which is best for going out?",
    "More with gold hardware",
  ],
};

export function findMentionedBagsInPrompt(prompt: string): BagProduct[] {
  const lower = prompt.toLowerCase();
  const occupied: Array<[number, number]> = [];
  const hits: Array<{ bag: BagProduct; index: number }> = [];

  const isRangeFree = (start: number, end: number) =>
    occupied.every(([s, e]) => end <= s || start >= e);

  const byLongestShortName = [...BAG_CATALOG].sort(
    (a, b) => b.shortName.length - a.shortName.length
  );

  for (const bag of byLongestShortName) {
    const needle = bag.shortName.toLowerCase();
    const idx = lower.indexOf(needle);
    if (idx !== -1 && isRangeFree(idx, idx + needle.length)) {
      occupied.push([idx, idx + needle.length]);
      hits.push({ bag, index: idx });
    }
  }

  if (hits.length < 2) {
    const keywordAliases: Array<{ bag: BagProduct; keyword: string }> = [
      { bag: BAG_CATALOG[6], keyword: "chain crossbody" },
      { bag: BAG_CATALOG[6], keyword: "tabby 19" },
      { bag: BAG_CATALOG[7], keyword: "crystal" },
      { bag: BAG_CATALOG[8], keyword: "kisslock" },
      { bag: BAG_CATALOG[1], keyword: "soft tabby" },
      { bag: BAG_CATALOG[3], keyword: "ergo" },
      { bag: BAG_CATALOG[2], keyword: "juliet" },
      { bag: BAG_CATALOG[4], keyword: "chelsea" },
      { bag: BAG_CATALOG[5], keyword: "brooklyn" },
      { bag: BAG_CATALOG[0], keyword: "tabby" },
    ];

    for (const { bag, keyword } of keywordAliases) {
      if (hits.some((h) => h.bag.id === bag.id)) continue;
      const idx = lower.indexOf(keyword);
      if (idx !== -1 && isRangeFree(idx, idx + keyword.length)) {
        occupied.push([idx, idx + keyword.length]);
        hits.push({ bag, index: idx });
      }
    }
  }

  return hits.sort((a, b) => a.index - b.index).map((h) => h.bag);
}

export function getCannedReplyForPrompt(prompt: string): CannedReply {
  const lower = prompt.toLowerCase();

  if (lower === UGC_PLAY_PROMPT.toLowerCase() || lower.includes("feature coming soon")) {
    return {
      leadParagraphs: [
        "Feature coming soon — wear videos and UGC playback are on the way.",
      ],
      options: STATEMENT_FOLLOW_UP_OPTIONS,
    };
  }

  if (lower.includes("how to wear") || lower.includes("how it wears")) {
    return {
      leadParagraphs: [
        "Here’s how people are wearing these styles right now — tap a clip for the full video experience.",
      ],
      ugcClips: HOW_TO_WEAR_UGC_CLIPS,
      options: STATEMENT_FOLLOW_UP_OPTIONS,
    };
  }

  if (
    lower.includes("everyday go-to") ||
    lower.includes("everyday go to") ||
    lower.includes("go-to's") ||
    lower.includes("go-tos")
  ) {
    return {
      leadParagraphs: [
        "Everyday go-tos are coming into focus — this path is still a stub while we lock the final edit.",
      ],
      bags: [BAG_CATALOG[5], BAG_CATALOG[1], BAG_CATALOG[0]],
      options: STUB_FOLLOW_UP_OPTIONS,
    };
  }

  if (lower.includes("match my going-out") || lower.includes("match my going out")) {
    return {
      leadParagraphs: [
        "Going-out matches are coming into focus — this path is still a stub while we lock the final edit.",
      ],
      bags: [BAG_CATALOG[2], BAG_CATALOG[7], BAG_CATALOG[8]],
      options: STUB_FOLLOW_UP_OPTIONS,
    };
  }

  if (lower.includes("fits inside") || lower.includes("what fits")) {
    return {
      leadParagraphs: [
        "Capacity details are coming soon — this path is still a stub while we lock the final edit.",
      ],
      bags: [BAG_CATALOG[0], BAG_CATALOG[6], BAG_CATALOG[1]],
      options: STUB_FOLLOW_UP_OPTIONS,
    };
  }

  if (lower.includes("wear as a crossbody") || lower.includes("as a crossbody")) {
    return {
      leadParagraphs: [
        "Crossbody wear tips are coming soon — this path is still a stub while we lock the final edit.",
      ],
      bags: [BAG_CATALOG[0], BAG_CATALOG[6], BAG_CATALOG[1]],
      options: STUB_FOLLOW_UP_OPTIONS,
    };
  }

  // Product-name journey: sizing and look-and-feel questions about one family.
  if (lower.includes("size is right") || lower.includes("which tabby size")) {
    return {
      leadParagraphs: [
        "Tabby comes in three carries. The 26 is the everyday one, the 20 stays close and compact, and the 19 is the night-out size that still takes your phone and cards.",
      ],
      bags: [BAG_CATALOG[0], BAG_CATALOG[1], BAG_CATALOG[6]],
      options: [
        "Compare Tabby 26 and Soft Tabby 20",
        "What fits inside?",
        "Can I wear it as crossbody?",
      ],
    };
  }

  if (lower.includes("look and feel")) {
    return {
      leadParagraphs: [
        "Start with the mood. Polished leather reads tailored, quilted reads soft and evening-ready, and jacquard reads collected and archival.",
      ],
      bags: [BAG_CATALOG[0], BAG_CATALOG[2], BAG_CATALOG[3]],
      options: STUB_FOLLOW_UP_OPTIONS,
    };
  }

  // Use-case journey: the work tote questions.
  if (lower.includes("laptop")) {
    return {
      leadParagraphs: [
        "These carry a 13 to 14 inch laptop flat against the back wall, so the shape stays clean and nothing presses through the front.",
      ],
      bags: [BAG_CATALOG[5], BAG_CATALOG[4], BAG_CATALOG[3]],
      options: [
        "Pockets that keep me organized",
        "Totes that won't weigh me down",
        "Made to move with me",
      ],
    };
  }

  if (lower.includes("weigh me down") || lower.includes("lightweight")) {
    return {
      leadParagraphs: [
        "Lighter totes come down to the leather weight and the lining. Softer, unstructured bodies carry full without adding much before you even pack.",
      ],
      bags: [BAG_CATALOG[1], BAG_CATALOG[5], BAG_CATALOG[3]],
      options: STUB_FOLLOW_UP_OPTIONS,
    };
  }

  if (lower.includes("falling out") || lower.includes("essentials")) {
    return {
      leadParagraphs: [
        "For peace of mind on a commute, look for a zip top or a magnetic flap that closes over a deep interior rather than an open throat.",
      ],
      bags: [BAG_CATALOG[5], BAG_CATALOG[0], BAG_CATALOG[4]],
      options: STUB_FOLLOW_UP_OPTIONS,
    };
  }

  if (lower.includes("move with me")) {
    return {
      leadParagraphs: [
        "These shift between shoulder and crossbody without changing hardware, so the same bag works for the commute and the rest of the day.",
      ],
      bags: [BAG_CATALOG[0], BAG_CATALOG[3], BAG_CATALOG[6]],
      options: STUB_FOLLOW_UP_OPTIONS,
    };
  }

  if (lower.includes("pockets") || lower.includes("organized")) {
    return {
      leadParagraphs: [
        "Interior organisation is the difference here — slip pockets for a phone and transit card, plus a zip pocket for the things you don't want loose.",
      ],
      bags: [BAG_CATALOG[5], BAG_CATALOG[4], BAG_CATALOG[1]],
      options: STUB_FOLLOW_UP_OPTIONS,
    };
  }

  if (lower.includes("fit my phone") || lower.includes("small but")) {
    return {
      leadParagraphs: [
        "Small without being precious — each of these takes a phone, cards, and a lipstick, and still closes cleanly.",
      ],
      bags: [BAG_CATALOG[6], BAG_CATALOG[1], BAG_CATALOG[8]],
      options: STUB_FOLLOW_UP_OPTIONS,
    };
  }

  if (lower.startsWith("tell me more about") || lower.startsWith("tell me about ")) {
    const mentioned = findMentionedBagsInPrompt(prompt);
    const bag = mentioned[0];
    if (bag) {
      const companion =
        BAG_CATALOG.find((candidate) => candidate.id !== bag.id) ?? BAG_CATALOG[0];
      return {
        leadParagraphs: [
          bag.specs.summaryNote,
          `Styled as a ${bag.specs.style.toLowerCase()} in ${bag.specs.color} (${bag.priceFormatted}), it offers ${bag.specs.carry.toLowerCase()} versatility suited for ${bag.specs.bestFor.toLowerCase()}.`,
        ],
        featuredBag: bag,
        followUpNote: `Would you like to add the ${bag.shortName} to your bag or view full product details?`,
        options: [
          `Compare ${bag.shortName} and ${companion.shortName}`,
          "Which is best for going out?",
          "More with gold hardware",
        ],
      };
    }
  }

  if (lower.includes("work") || lower.includes("holds more")) {
    return {
      leadParagraphs: [
        "For workdays and fuller carry, look for generous interiors with a clean, sculptural shoulder profile — room for the day without losing shape.",
      ],
      bags: [BAG_CATALOG[5], BAG_CATALOG[4], BAG_CATALOG[0]],
      options: [
        "Compare Brooklyn 28 and Chelsea 30",
        "More with gold hardware",
        "Which is best for going out?",
      ],
    };
  }

  if (lower.includes("two ways") || lower.includes("crossbody")) {
    return {
      leadParagraphs: [
        "Convertible straps give you two distinct looks in one bag — tuck one under your arm for dinner, then clip on the long strap when you want hands-free ease.",
      ],
      bags: [BAG_CATALOG[0], BAG_CATALOG[1], BAG_CATALOG[2]],
      options: [
        "Compare Tabby 26 and Soft Tabby 20",
        "Which is best for going out?",
        "More with gold hardware",
      ],
    };
  }

  if (lower.includes("going out") || lower.includes("going-out")) {
    return {
      leadParagraphs: [
        "For evenings out, look for light-catching texture, compact carry, and hardware that reads like jewelry once the lights go low.",
      ],
      bags: [BAG_CATALOG[2], BAG_CATALOG[1], BAG_CATALOG[0]],
      options: [
        "Compare Juliet 25 and Tabby 26",
        "Show me something more unexpected",
        "More with gold hardware",
      ],
    };
  }

  if (lower.includes("sparkle") || lower.includes("crystal")) {
    return {
      leadParagraphs: [
        "For sparkle with substance, crystal jacquard, charm detail, and polished frame hardware turn evening light into the whole look.",
      ],
      bags: [BAG_CATALOG[7], BAG_CATALOG[2], BAG_CATALOG[8]],
      options: STATEMENT_FOLLOW_UP_OPTIONS,
    };
  }

  if (lower.includes("unexpected")) {
    return {
      leadParagraphs: [
        "For an unexpected twist, look to rich oxblood tones and archival silhouettes — deep cherry leather and woven jacquard feel collected rather than predictable.",
      ],
      bags: [BAG_CATALOG[4], BAG_CATALOG[3], BAG_CATALOG[5]],
      options: [
        "Which is best for going out?",
        "More with gold hardware",
        "Compare two bags",
      ],
    };
  }

  if (lower.includes("gold") || lower.includes("brass") || lower.includes("hardware")) {
    return {
      leadParagraphs: [
        "Warm brass hardware gives structured leather an unmistakable Coach signature — bold enough to read as jewelry against a minimalist coat or dress.",
      ],
      bags: [BAG_CATALOG[0], BAG_CATALOG[2], BAG_CATALOG[1]],
      options: [
        "Which is best for going out?",
        "Show me something more unexpected",
        "Compare two bags",
      ],
    };
  }

  if (lower.includes("narrow")) {
    return {
      leadParagraphs: [
        "From these 172 handbags, here are the three most-loved shoulder silhouettes balancing everyday ease with signature Coach craft.",
      ],
      bags: [BAG_CATALOG[0], BAG_CATALOG[5], BAG_CATALOG[4]],
      options: [
        "Show me something that makes a statement",
        "Which is best for going out?",
        "More with gold hardware",
      ],
    };
  }

  if (lower.includes("outfit")) {
    return {
      leadParagraphs: [
        "Tell me what you're wearing — denim and a trench, tailored suiting, or an evening slip — or start with one of these versatile statement shapes.",
      ],
      bags: [BAG_CATALOG[1], BAG_CATALOG[2], BAG_CATALOG[4]],
      options: [
        "Which is best for going out?",
        "Show me something that makes a statement",
        "More with gold hardware",
      ],
    };
  }

  if (lower.includes("compare feature")) {
    return {
      leadParagraphs: [
        "Looking closer at interior layout and strap versatility: structured flaps keep essentials compartmentalized, while crescent hobos give quick one-zip access.",
      ],
      options: [
        "Which holds more for work?",
        "Which is best for going out?",
        "Help me with something else",
      ],
    };
  }

  if (lower.includes("something else")) {
    return {
      leadParagraphs: [
        "Of course — tell me who you’re shopping for, an occasion, or a silhouette you love, and I’ll curate the best matches.",
      ],
      bags: STATEMENT_CAROUSEL_BAGS,
      options: [
        "Show me something that makes a statement",
        "Which is best for going out?",
        "More with gold hardware",
      ],
    };
  }

  // Canonical Figma "statement" reply — chat 22 (also default for free-typed prompts & gift starter)
  // Structure: Coach AI lead → product carousel → curation followUpNote → Pick an option
  return {
    leadParagraphs: [STATEMENT_LEAD],
    bags: STATEMENT_CAROUSEL_BAGS,
    followUpNote: STATEMENT_CURATION,
    options: STATEMENT_FOLLOW_UP_OPTIONS,
  };
}
