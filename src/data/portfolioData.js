import {
  Code2,
  Palette,
  Braces,
  Layers3,
  MonitorSmartphone,
  Github,
  Globe2,
  Workflow,
  Rocket,
  Cpu,
  Lightbulb,
} from "lucide-react";

export const navigation = [
  ["About", "#about"],
  ["Services", "#services"],
  ["Work", "#work"],
  ["Skills", "#skills"],
  ["Journey", "#journey"],
  ["Contact", "#contact"],
];

export const projects = [
  {
    number: "01",
    name: "Happy Bounty",
    category: "WEB3 · PRODUCT",
    description:
      "A multi-chain bounty platform where creators publish tasks with rewards and contributors earn by completing approved work.",
    stack: ["React", "Web3", "Smart contracts"],
    href: "https://botchain-bounty.vercel.app/",
    action: "Explore live project",
    visual: "bounty",
    status: "LIVE",
    button: "View Project",
  },

  {
    number: "02",
    name: "Pay-Per-Use AI",
    category: "AI · SAAS · FRONTEND",
    description:
      "A flexible AI platform that allows users to access powerful AI tools and services while paying only for what they use, making AI more accessible, affordable, and scalable.",
    stack: [
      "React",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "OpenAI API",
    ],
    href: "https://pay-per-use-ai.vercel.app/",
    action: "Explore live project",
    visual: "AI",
    status: "LIVE",
    button: "View Project",
  },

  {
    number: "03",
    name: "MiniLend",
    category: "WEB3 · DEFI · FINTECH",
    description:
      "A decentralized on-chain lending and borrowing platform that allows users to supply assets, earn through liquidity provision, borrow against collateral, and manage their positions transparently through smart contracts.",
    stack: [
      "React",
      "JavaScript",
      "Solidity",
      "Smart Contracts",
      "Ethereum",
      "Web3",
    ],
    href: "https://mini-lend-v2.vercel.app/",
    action: "Explore live project",
    visual: "minilend",
    status: "TESTNET",
    button: "View Project",
  },

  {
    number: "04",
    name: "CertiCraft",
    category: "BLOCKCHAIN · CERTIFICATE VERIFICATION",
    description:
      "A certificate platform focused on creating and verifying digital credentials, making it easier to validate achievements and build trust in issued certificates.",
    stack: [
      "React",
      "JavaScript",
      "Web3",
      "Frontend Development",
    ],
    href: "https://certicraft-frontend.onrender.com/",
    action: "Explore live project",
    visual: "certificate",
    status: "LIVE",
    button: "View Project",
  },

  {
    number: "05",
    name: "XOGrid",
    category: "BLOCKCHAIN · WEB3 DEVELOPMENT",
    description:
      "Building a modern blockchain platform with a focus on responsive UI, intuitive user experiences, and smart contract template discovery and verification.",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Lucide React",
      "Git",
      "GitHub",
    ],
    href: "https://xogrid.vercel.app/",
    action: "Explore live project",
    visual: "xogrid",
    status: "LIVE",
    button: "View Project",
  },

  {
    number: "06",
    name: "Open-source contributions",
    category: "COMMUNITY · DEVELOPMENT",
    description:
      "Learning through practical contributions, collaborating with developers and improving real-world frontend interfaces.",
    stack: ["JavaScript", "React", "GitHub"],
    href: "https://github.com/Johnpii1",
    action: "Explore GitHub",
    visual: "code",
    status: "ONGOING",
    button: "View Contributions",
  },

  // ==========================
  // NEW PROJECTS
  // ==========================

  {
    number: "07",
    name: "Circle Funding",
    category: "FINTECH · COMMUNITY · CROWDFUNDING",
    description:
      "A community-powered funding platform that enables users to create funding circles, invite community members, contribute towards shared goals, and track funding progress through an interactive dashboard.",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Framer Motion",
    ],
    href: "https://github.com/Johnpii1/circlefund",
    action: "Explore source code",
    visual: "circlefund",
    status: "IN DEVELOPMENT",
    button: "View Project",
  },

  {
    number: "08",
    name: "AgentPit",
    category: "AI · STELLAR · AGENT PAYMENTS",
    description:
      "An AI agent payment evaluation arena built on Stellar that tests autonomous agents against spending policies, authorized budgets, and financial rules before real funds are placed at risk.",
    stack: [
      "React",
      "TypeScript",
      "Stellar",
      "AI Agents",
      "Web3",
    ],
    href: "https://agent-pit-72qh.vercel.app/",
    action: "Explore live project",
    visual: "agentpit",
    status: "LIVE",
    button: "View Project",
  },

  {
    number: "09",
    name: "Bulwark",
    category: "STELLAR · FINTECH · WEB3",
    description:
      "A Stellar-powered financial application featuring a readiness dashboard and scanner, designed to present financial readiness information through a precise, intuitive, and responsive interface.",
    stack: [
      "React",
      "TypeScript",
      "Stellar",
      "Web3",
      "Frontend Development",
    ],
    href: "https://github.com/Johnpii1/bulwark",
    action: "Explore source code",
    visual: "bulwark",
    status: "IN DEVELOPMENT",
    button: "View Project",
  },
];

export const skills = [
  {
    name: "HTML5",
    level: "Frontend foundation",
    icon: Code2,
  },
  {
    name: "CSS & Tailwind",
    level: "Styling and layout",
    icon: Palette,
  },
  {
    name: "JavaScript",
    level: "Programming",
    icon: Braces,
  },
  {
    name: "React",
    level: "Frontend development",
    icon: Layers3,
  },
  {
    name: "Responsive design",
    level: "Mobile-first interfaces",
    icon: MonitorSmartphone,
  },
  {
    name: "Git & GitHub",
    level: "Version control",
    icon: Github,
  },
  {
    name: "Web3",
    level: "Blockchain applications",
    icon: Globe2,
  },
  {
    name: "UI implementation",
    level: "Design to code",
    icon: Workflow,
  },
];

export const services = [
  {
    icon: MonitorSmartphone,
    title: "Responsive websites",
    text: "Clean, mobile-friendly websites that adapt naturally to different screen sizes.",
  },
  {
    icon: Braces,
    title: "React development",
    text: "Reusable components and interactive interfaces built with modern frontend tools.",
  },
  {
    icon: Palette,
    title: "Landing pages & UI",
    text: "Clear layouts that present your product, service or idea with purpose.",
  },
  {
    icon: Rocket,
    title: "MVP interfaces",
    text: "Early product experiences that help teams communicate an idea and test it with users.",
  },
];

export const focusAreas = [
  {
    icon: Cpu,
    title: "Frontend engineering",
    text: "Growing stronger with React, JavaScript and maintainable component architecture.",
  },
  {
    icon: Globe2,
    title: "Web3 products",
    text: "Exploring how blockchain can support useful products and new digital opportunities.",
  },
  {
    icon: Lightbulb,
    title: "Problem solving",
    text: "Learning to identify real user problems and turn them into practical solutions.",
  },
];

export const process = [
  [
    "01",
    "Understand",
    "Get clear on the goal, audience and problem the product needs to solve.",
  ],
  [
    "02",
    "Plan",
    "Break the idea into useful sections, user journeys and a practical build plan.",
  ],
  [
    "03",
    "Build",
    "Develop the interface with responsive layouts and reusable components.",
  ],
  [
    "04",
    "Refine",
    "Test, improve the details and make the experience feel complete.",
  ],
];

export const values = [
  [
    "01",
    "Stay curious",
    "Keep asking questions and learning new things.",
  ],
  [
    "02",
    "Build with purpose",
    "Focus on solving a real problem, not just adding features.",
  ],
  [
    "03",
    "Improve together",
    "Share ideas, accept feedback and grow through collaboration.",
  ],
];

export const contact = {
  email: "okolichimobi08@gmail.com",
  whatsapp: "https://wa.me/2347049713444",
  github: "https://github.com/Johnpii1",
  linkedin: "https://www.linkedin.com/",
};