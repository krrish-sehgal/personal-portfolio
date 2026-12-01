export const identity = {
  name: "Krrish Sehgal",
  role: "Founding Engineer at ElipAI (YC W25)",
  location: "New Delhi, India",
  email: "krrishsehgal03@gmail.com",
  phone: "+91 8851077964",
  osVersion: "KrrishOS 26.1 (Elip)",
  tagline: "Conversational AI agents and Bitcoin tooling.",
  bio: "Founding engineer at ElipAI (YC W25) — conversational AI for job seekers, 10k+ users. Bitcoin open source on the side.",
  currently: "Founding Engineer at ElipAI (YC W25)",
  education: {
    school: "JIIT, Noida",
    degree: "B.Tech CSE",
    period: "2023 – 2027",
    cgpa: "8.3/10",
  },
};

export const links = {
  github: { label: "GitHub", href: "https://github.com/krrish-sehgal", handle: "krrish-sehgal" },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/krrish-sehgal-5a268b24b",
    handle: "krrish-sehgal",
  },
  x: { label: "X / Twitter", href: "https://x.com/KrrishSehgal3", handle: "@KrrishSehgal3" },
  nostr: {
    label: "Nostr",
    href: "https://njump.me/npub1qzq0ffcuvt4apyp00sp06g52qwexgp9e54sd0yeqc67uu3lls2wsa4z7wc",
    handle: "npub1qzq…4z7wc",
  },
  medium: {
    label: "Medium",
    href: "https://medium.com/@krrishsehgal03/how-i-cracked-google-summer-of-code-and-summer-of-bitcoin-all-in-my-second-year-of-college-aa399093ca14",
    handle: "@krrishsehgal03",
  },
  cv: {
    label: "Resume PDF",
    href: "https://drive.google.com/file/d/1eVuA4NnhOicSNwGLd_BXiEps-cdZMa5V/view?usp=drivesdk",
    handle: "krrish_sehgal.pdf",
  },
};

export const programs = [
  {
    name: "Google Summer of Code",
    org: "OWASP Foundation",
    year: "2025",
    detail: "Bitcoin Runes rewards + LLM scoring engine for OWASP BLT",
  },
  {
    name: "Summer of Bitcoin",
    org: "Unchained Capital",
    year: "2025",
    detail: "Animated-QR PSBT signing in the Caravan multisig wallet",
  },
  {
    name: "LFX Mentorship",
    org: "CNCF Headlamp",
    year: "2026",
    detail: "Strimzi (Kafka) plugin for the Kubernetes web UI",
  },
];

export type Experience = {
  org: string;
  role: string;
  period: string;
  current?: boolean;
  summary: string;
  metrics: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    org: "ElipAI",
    role: "Founding Engineer (YC W25)",
    period: "Nov 2025 – Present",
    current: true,
    summary: "Conversational AI over WhatsApp for job seekers. Own the data layer end to end.",
    metrics: ["10k+ users", "ingestion days → hours", "agent-built features ship same day"],
    stack: ["LLM Agents", "WhatsApp", "AWS", "PostHog"],
  },
  {
    org: "CNCF Headlamp",
    role: "LFX Mentorship",
    period: "Mar – Jun 2026",
    summary: "Strimzi (Kafka operator) plugin for the extensible Kubernetes web UI.",
    metrics: ["alpha released"],
    stack: ["Go", "TypeScript", "Kafka"],
  },
  {
    org: "OWASP Foundation",
    role: "Google Summer of Code",
    period: "May – Aug 2025",
    summary: "AI-driven blockchain rewards system for OWASP BLT.",
    metrics: ["+35% participation", "50+ hrs/mo saved", "500+ test txns"],
    stack: ["Bitcoin Runes", "Solana", "LLMs"],
  },
  {
    org: "Unchained Capital",
    role: "Summer of Bitcoin",
    period: "May – Aug 2025",
    summary: "Caravan — Bitcoin multisig wallet coordination.",
    metrics: ["-60% signing friction", "-40% signing errors"],
    stack: ["TypeScript", "PSBT", "BC-UR"],
  },
];

export type Project = {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  status: "active" | "shipped";
  links: { label: string; href: string }[];
};

export const projects: Project[] = [
  {
    name: "Dots",
    tagline: "AI copilot for job seekers",
    description: "Dashboard + WhatsApp chatbot with matching recommendation engines.",
    stack: ["LLM Agents", "WhatsApp", "AWS"],
    status: "active",
    links: [{ label: "Visit", href: "https://dashboard.tryelip.ai" }],
  },
  {
    name: "Ties",
    tagline: "Event recommendations from LLMs",
    description: "Scraped events → derived metrics → LLM recommendation engine.",
    stack: ["Scraping", "LLMs", "Recsys"],
    status: "active",
    links: [{ label: "Visit", href: "https://ties.tryelip.ai/bits/events" }],
  },
  {
    name: "Bitcoin QR Tools",
    tagline: "QR suite for addresses, txs and PSBT workflows",
    description: "Validation, parsing, multi-format QR generation.",
    stack: ["React", "bitcoinjs"],
    status: "shipped",
    links: [
      { label: "Code", href: "https://github.com/krrish-sehgal/bitcoin-qr-tools" },
      { label: "Live", href: "https://bitcoin-qr-tool.vercel.app" },
    ],
  },
  {
    name: "WebAuthn Bitcoin Playground",
    tagline: "Passwordless auth meets Bitcoin keys",
    description: "FIDO2 key management for Bitcoin transactions.",
    stack: ["Next.js", "WebAuthn"],
    status: "shipped",
    links: [
      { label: "Code", href: "https://github.com/krrish-sehgal/webauthn-bitcoin-playground" },
      { label: "Live", href: "https://webauthn-bitcoin-playground.vercel.app" },
    ],
  },
  {
    name: "NWC Playground",
    tagline: "Nostr Wallet Connect playground",
    description: "All NWC commands, zaps and tx history over Lightning.",
    stack: ["Next.js", "NWC"],
    status: "shipped",
    links: [
      { label: "Code", href: "https://github.com/krrish-sehgal/nwc-playground" },
      { label: "Live", href: "https://nwc-playground.vercel.app" },
    ],
  },
];

export type Achievement = {
  title: string;
  detail: string;
  year: string;
  amount?: string;
  href?: string;
};

export const achievements: Achievement[] = [
  {
    title: "Smart India Hackathon",
    detail: "National winner among 300,000+ teams — ML security for UIDAI.",
    year: "2024",
    amount: "#1 of 300k+",
    href: "https://www.linkedin.com/posts/krrish-sehgal-5a268b24b_sih2024-persistence-innovation-activity-7274058004285562880-GQyp?utm_source=share&utm_medium=member_desktop",
  },
  {
    title: "Alby Bug Bounty",
    detail: "Find in bitcoin-connect, paid on Lightning.",
    year: "2025",
    amount: "+75,000 sats",
    href: "https://github.com/getAlby/bitcoin-connect/issues/182",
  },
  {
    title: "TON Hackathon",
    detail: "Web3 hackathon win.",
    year: "2025",
    amount: "+$250 TON",
    href: "https://www.linkedin.com/posts/krrish-sehgal-5a268b24b_ton-web3-blockchain-activity-7385245567557414912-kJJW?utm_source=share&utm_medium=member_desktop",
  },
];

export const skillGroups: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["Go", "TypeScript", "Python", "JavaScript", "C/C++", "Dart", "Bash"],
  },
  {
    group: "AI & Agents",
    items: [
      "LLM agents",
      "agent orchestration",
      "evals",
      "conversational AI (WhatsApp)",
      "chatbots",
      "recommendation engines",
      "Claude/Codex agent workflows",
    ],
  },
  {
    group: "Data & Infrastructure",
    items: [
      "AWS",
      "GCP",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "large-scale ingestion",
      "PostHog",
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "SQLite",
    ],
  },
  {
    group: "Frameworks & Tools",
    items: [
      "React",
      "Node.js",
      "Express",
      "FastAPI",
      "Flask",
      "Django",
      "Flutter",
      "Git",
      "Linux",
      "Nginx",
      "Grafana",
      "Prometheus",
      "WebRTC",
      "Jenkins",
      "Ansible",
    ],
  },
  {
    group: "Blockchain",
    items: ["Bitcoin", "Solana", "Runes", "Ordinals", "PSBT signing", "hardware wallets"],
  },
];
