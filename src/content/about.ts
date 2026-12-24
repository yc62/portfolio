import portrait from "@/assets/portrait.webp";

export const about = {
  portrait: {
    image: portrait,
    alt: "Yong Hwan Cho in a dark suit and blue tie, hands in pockets.",
  },
  lead: "I like making technology work reliably for the people who depend on it. Some days that means keeping systems running, and some days it means writing the software.",
  details: [
    "I’ve lived in Vietnam, Hawaii and South Korea, and I’m fluent in English and Korean. I do my best work on teams that cross cultures, where being clear matters most.",
    "I graduate in May 2027 and I’m looking for a full-time role in systems engineering, IT operations or technical coordination. I’m open to relocating to any major U.S. tech hub.",
  ],
} as const;

export type Experience = { title: string; place?: string; when?: string; detail: string };

/** Most relevant first, with the degree last. Leave out `when` until the owner wants it shown. */
export const experience: readonly Experience[] = [
  {
    title: "Helpdesk technician",
    place: "Calvin Information Technology",
    detail:
      "I handle 20 to 30 tickets a week for a campus of more than 4,500 users: accounts, sign-in, Wi-Fi and software. I’ve set up 50 to 100 Windows and Mac computers with SCCM and PXE boot, and written guides so the next person can do it faster.",
  },
  {
    title: "Chief technology officer",
    place: "Abstraction, Calvin University",
    when: "2025 to now",
    detail:
      "I organize workshops and hackathons for 20 to 40 students, and mentor teams as they plan and ship their projects.",
  },
  {
    title: "AI engineer intern",
    place: "Seagulls Labs, remote",
    when: "June to August 2026",
    detail:
      "I prototyped features that use language models to review skills submitted by users, and structured the output so the app could read it reliably. Testing against the staging app turned up more than 15 bugs and edge cases.",
  },
  {
    title: "Research assistant intern",
    place: "EVmode, Seoul",
    when: "May to August 2025",
    detail:
      "I fixed bugs in a React Native app for electric car charging, translated it between Korean and English, and demoed the company’s software at OCPP Plugfest Korea.",
  },
  {
    title: "Military police sergeant",
    place: "Republic of Korea Air Force",
    when: "July 2022 to April 2024",
    detail:
      "I led a platoon of 40 to 50 in base security, and kept more than 130 networked cameras running around the clock.",
  },
  {
    title: "Computer science",
    place: "Calvin University",
    when: "Class of 2027",
    detail:
      "Senior. My coursework has included a team app tested with real students, a game across three web frameworks, and a senior project on degree planning.",
  },
];

/** Everything here is on the IT resume. Keep it short: only what the owner has used and can talk about. */
export const tools = [
  { area: "Systems", names: ["Windows", "Windows Server", "macOS", "Linux", "VMware"] },
  { area: "Devices and access", names: ["SCCM", "PXE boot", "BitLocker", "Duo MFA", "Microsoft 365"] },
  { area: "Networking", names: ["TCP/IP", "DNS", "DHCP", "VLANs", "802.1X", "Wireshark"] },
  { area: "Scripting and automation", names: ["Python", "PowerShell", "Bash", "Docker", "GitHub Actions"] },
] as const;
