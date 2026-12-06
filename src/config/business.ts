// Central business configuration for Classmates Gaming Studio.
// VERIFIED vs UNVERIFIED is tracked per field. Nothing here is invented:
// see VERIFICATION.md for sources. Edit this file to update rates, specs,
// branches or links — every page reads from here.
export const business = {
  name: "Classmates Gaming Studio",
  tagline: "GAME ON. TOGETHER.",
  siteUrl: "https://princee090800-cell.github.io/classmates-gaming-studio", // placeholder until a domain is chosen
  phoneDisplay: "+91 86551 66496",
  phoneHref: "tel:+918655166496",
  whatsappNumber: "918655166496",
  whatsappBase: "https://wa.me/918655166496",
  googleListing: "https://share.google/Q6dd5UJrVptUuAjSt",
  googleMapsBranch1:
    "https://www.google.com/maps/search/?api=1&query=Classmates+Gaming+Studio+Jesal+Park+Bhayandar+East+401105",
  instagramHandle: "@classmates_gaming_studio",
  instagramUrl: "https://www.instagram.com/classmates_gaming_studio/",
  // Google rating is verified (5.0). Review COUNT is not shown on-site:
  // sources disagree (brief 316; directory crawls 319 / 244).
  googleRating: "5.0",
  // Hours are UNVERIFIED: Google lists 7:00 AM–midnight, another directory
  // lists 10:00 AM–midnight. Shown on-site only with the "as listed" qualifier.
  hoursListed: "7:00 AM – 12:00 midnight",
  hoursNote: "as listed on Google — please confirm with the studio",
  hoursVerified: false,
  branches: [
    {
      id: "branch-1",
      label: "Branch 1",
      status: "Open",
      address:
        "Shop No. 1, Excellency Building, A-Wing, Old Raviraj Complex, Jesal Park, Bhayandar East, Mira Bhayandar, Maharashtra 401105, India",
      shortAddress: "Jesal Park, Bhayandar East",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Classmates+Gaming+Studio+Jesal+Park+Bhayandar+East+401105",
      verified: true,
      source: "Google business listing",
    },
    {
      id: "branch-2",
      label: "Branch 2",
      status: "Open",
      address:
        "Shop No. 13, Building No. 6, Eden Park, Pill Height, Indralok, Bhayandar East 401105, India",
      shortAddress: "Indralok, Bhayandar East",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Eden+Park+Indralok+Bhayandar+East+401105",
      verified: true,
      source: "Places lookup + studio's own Instagram",
    },
  ],
  // PC specs + combo rates come from the studio's OWN Instagram flyers
  // (Sep 2026). They are ADVERTISED, not owner-confirmed — shown on-site
  // only with that label and a "confirm current rates" note.
  advertisedSpecs: {
    source: "As advertised on the studio's Instagram (Sep 2026)",
    confirmed: false,
    cpu: "AMD Ryzen 9600X",
    gpu: "RTX 5060",
    ram: "16GB DDR5 RAM",
    storage: "1TB NVMe SSD",
    monitor: "180Hz monitor",
  },
  advertisedOffers: {
    source: "As advertised on the studio's Instagram (Sep 2026)",
    confirmed: false,
    pcCombo5h: { hours: 5, ratePerHour: 60 },
    pcCombo10h: { hours: 10, ratePerHour: 50 },
    ps5Available: true,
    freeTimeOffer: "Play 2 hours, get 30 minutes free",
  },
  // Games named in the studio's own posts ONLY. Availability must be
  // confirmed by enquiry — the site never claims a title is installed.
  games: [
    { title: "Valorant", genre: "Tactical Shooter", platform: "PC", age: "16+", players: "5v5" },
    { title: "Counter-Strike 2", genre: "Tactical Shooter", platform: "PC", age: "18+", players: "5v5" },
    { title: "GTA VI", genre: "Action / Open World", platform: "Console", age: "18+", players: "Solo / Online" },
    { title: "EA Sports FC 26", genre: "Sports", platform: "Console", age: "3+", players: "1–4" },
    { title: "WWE 2K26", genre: "Sports / Fighting", platform: "Console", age: "16+", players: "1–4" },
    { title: "Mortal Kombat", genre: "Fighting", platform: "Console", age: "18+", players: "1–2" },
  ],
  // Unconfirmed services — disabled / "coming soon" on-site until verified.
  unconfirmed: {
    stationCount: true,
    racingSimulator: true,
    memberships: true,
    consoleBeyondPs5: true,
    tournaments: true,
    events: true,
  },
} as const;

export type ExperienceId = "pc" | "solo" | "squad" | "ps5";

export const experiences: {
  id: ExperienceId;
  name: string;
  tagline: string;
  description: string;
  players: string;
  available: boolean;
  note?: string;
}[] = [
  {
    id: "pc",
    name: "PC Gaming",
    tagline: "Your squad. Your arena.",
    description:
      "High-performance PC setups in a clean, comfortable room — built for the way you play, whether it's a quick ranked match or a long session with friends.",
    players: "1–5+ players",
    available: true,
  },
  {
    id: "solo",
    name: "Solo Gaming",
    tagline: "Find your next game.",
    description:
      "Your own station, your own pace. Settle in for a focused solo session on a well-maintained setup with friendly staff nearby if you need anything.",
    players: "1 player",
    available: true,
  },
  {
    id: "squad",
    name: "Squad Gaming",
    tagline: "Bring your squad.",
    description:
      "Book together and play together. Squad sessions are the heart of Classmates — friends side by side, sharing the wins and the near-misses.",
    players: "2–5+ players",
    available: true,
  },
  {
    id: "ps5",
    name: "PS5 Sessions",
    tagline: "Console, on the big screen.",
    description:
      "PlayStation 5 sessions, as advertised on the studio's Instagram. Enquire to confirm current availability and rates.",
    players: "1–4 players",
    available: true,
    note: "As advertised on the studio's Instagram — confirm current availability.",
  },
];

export function whatsappLink(message: string): string {
  return `${business.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function bookingMessage(opts: {
  branch: string;
  experience: string;
  date: string;
  time: string;
  duration: string;
  players: string;
  cost?: string;
  name: string;
}): string {
  return [
    "Hello Classmates Gaming Studio, I would like to enquire about a gaming session.",
    "",
    `Branch: ${opts.branch}`,
    `Experience: ${opts.experience}`,
    `Preferred date: ${opts.date}`,
    `Preferred time: ${opts.time}`,
    `Duration: ${opts.duration}`,
    `Number of players: ${opts.players}`,
    ...(opts.cost ? [`Estimated cost: ${opts.cost}`] : []),
    `Name: ${opts.name}`,
    "",
    "Please confirm availability and pricing.",
  ].join("\n");
}
