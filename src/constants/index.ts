import { FaDiscord, FaTwitch, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

export const BRAND = {
  name: "Plutoz",
  fullName: "Plutoz Gaming",
  partner: "Ozmo Innovations",
  tagline: "Command the Outer Orbit",
  subtitle: "Tactical 3D Combat & Squad Progression",
} as const;

export const NAV_ITEMS = [
  { label: "Arena", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Features", href: "#features" },
  { label: "Realms", href: "#realms" },
  { label: "Lore", href: "#story" },
  { label: "Beta", href: "#contact" },
] as const;

export const SOCIAL_LINKS = [
  {
    label: "Discord",
    href: "https://discord.com",
    icon: FaDiscord,
  },
  {
    label: "X (Twitter)",
    href: "https://x.com",
    icon: FaXTwitter,
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: FaYoutube,
  },
  {
    label: "Twitch",
    href: "https://twitch.tv",
    icon: FaTwitch,
  },
] as const;

export const VIDEO_LINKS = {
  feature1: "/videos/feature-1.mp4",
  feature2: "/videos/feature-2.mp4",
  feature3: "/videos/feature-3.mp4",
  feature4: "/videos/feature-4.mp4",
  feature5: "/videos/feature-5.mp4",
  hero1: "/videos/hero-1.mp4",
  hero2: "/videos/hero-2.mp4",
  hero3: "/videos/hero-3.mp4",
  hero4: "/videos/hero-4.mp4",
} as const;

export const HERO_REALMS = [
  { id: 1, title: "Cryo Core", subtitle: "Orbit Sector 01" },
  { id: 2, title: "Neon Rift", subtitle: "Orbit Sector 02" },
  { id: 3, title: "Void Citadel", subtitle: "Orbit Sector 03" },
  { id: 4, title: "Solar Forge", subtitle: "Orbit Sector 04" },
] as const;

export const UNIVERSE_METRICS = [
  { value: "120+", label: "Connected Realms" },
  { value: "4K / 120FPS", label: "Zero-Latency Engine" },
  { value: "2.4M+", label: "Orbital Pioneers" },
  { value: "Cross-Play", label: "PC · Console · Cloud" },
] as const;

export const PLUTO_REALMS = [
  {
    id: "combat",
    badge: "01 // COMPETITIVE",
    title: "Orbital Combat",
    headline: "Zero-gravity arena mastery",
    description:
      "Engage in high-velocity 5v5 tactical skirmishes across shifting orbital stations where gravity bends every trajectory.",
    video: VIDEO_LINKS.feature1,
    stats: [
      { label: "Tick Rate", value: "128 Hz" },
      { label: "Arena Size", value: "6.4 km²" },
      { label: "Squad Size", value: "5v5 / Trio" },
    ],
  },
  {
    id: "crafting",
    badge: "02 // PROGRESSION",
    title: "Chrono Forge",
    headline: "Evolve gear across dimensions",
    description:
      "Harvest dark-ice shards from the outer belt and synthesize adaptive weapons whose stats persist across every Plutoz realm.",
    video: VIDEO_LINKS.feature3,
    stats: [
      { label: "Blueprints", value: "340+" },
      { label: "Sync State", value: "Cloud Save" },
      { label: "Loadouts", value: "Unlimited" },
    ],
  },
  {
    id: "raids",
    badge: "03 // CO-OP RAIDS",
    title: "Abyssal Raids",
    headline: "Conquer living cosmic titans",
    description:
      "Unite 12-player syndicates to breach the frozen core of Plutoz, decode ancient monoliths, and claim seasonal mythic relics.",
    video: VIDEO_LINKS.feature4,
    stats: [
      { label: "Raid Tier", value: "12-Player" },
      { label: "Boss Phases", value: "Dynamic AI" },
      { label: "Season Drop", value: "Weekly" },
    ],
  },
] as const;
