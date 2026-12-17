import { NewsStory, BriefingItem } from "@/types/news";


export const topStories: NewsStory[] = [
  {
    id: 2,
    category: "Energy Tech",
    title: "Offshore Wind Deals Become Big Tech's New Data Center Advantage",
    description:
      "Direct subsea power contracts are locking in decade-long electricity rates for hyperscale AI campuses.",
    author: "Henrik Solberg",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51",
    href: "/news/trending",
  },
  {
    id: 3,
    category: "Semiconductors",
    title: "Inside the Quiet Race to Reinvent Chip Packaging",
    description:
      "With transistor shrinking slowing down, engineers are stacking glass substrates to double compute density.",
    author: "Priya Menon",
    readTime: "5 min read",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475",
    href: "/news/ai",
  },
  {
    id: 4,
    category: "Startups",
    title: "Rail-Tech Startups Are Automating Europe's Freight & Commuter Corridors",
    description:
      "AI scheduling platforms and sensor-equipped locomotives are cutting delays and attracting record Series B rounds.",
    author: "Daniel Okafor",
    readTime: "4 min read",
    image:
      "https://images.unsplash.com/photo-1474487548417-781cb71495f3",
    href: "/news/startups",
  },
];

export const briefingItems: BriefingItem[] = [
  {
    id: 1,
    time: "14:02 UTC",
    category: "Markets",
    title: "Tech equities rally as central banks signal steady rates through Q1",
    description:
      "Nasdaq and European semiconductor indices gained following coordinated policy minutes.",
  },
  {
    id: 2,
    time: "13:35 UTC",
    category: "Startups",
    title: "Enterprise security startup VaultGrid closes $180M Series C at $1.9B valuation",
    description:
      "The funding will expand automated cloud-compliance tools across financial services.",
  },
  {
    id: 3,
    time: "12:48 UTC",
    category: "AI",
    title: "Open-weights coding models narrow the gap in enterprise benchmark tests",
    description:
      "Mid-market engineering teams are increasingly running quantized models on private clusters.",
  },
  {
    id: 4,
    time: "11:20 UTC",
    category: "Fintech",
    title: "Instant cross-border B2B settlement volume doubles in Q4",
    description:
      "Treasury platforms report faster settlement as regional banks adopt real-time payment rails.",
  },
];
