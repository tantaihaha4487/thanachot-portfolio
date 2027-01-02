export const SITE_URL = "https://www.thanachot.xyz";
export const SITE_NAME = "Thanachot Phomthong";
export const SITE_ROLE = "Software Developer & DSSI Student";
export const SITE_TITLE = `${SITE_NAME} (ธนโชติ พรมทอง) | Software Developer`;
export const SITE_DESCRIPTION =
  "Thanachot Phomthong (ธนโชติ พรมทอง) is a software developer and DSSI student at Ubon Ratchathani University selected for Google Student Ambassador Batch 2.";

export const PROFILE_IMAGE =
  "/images/thanachot-phomthong-school-portrait.webp";
export const HERO_BACKGROUND_IMAGE = "/images/school-bench-hero.webp";
export const HERO_PORTRAIT_IMAGE =
  "/images/thanachot-portrait-cutout.webp";
export const SOCIAL_PREVIEW_BACKGROUND =
  "/images/social-preview-background.jpg";

export function absoluteUrl(path: string) {
  return new URL(path, `${SITE_URL}/`).toString();
}

export interface WorkLink {
  label: string;
  href: string;
}

export interface WorkItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  links: readonly WorkLink[];
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
}

export const selectedWork = [
  {
    id: "kebngein",
    title: "KebNgein",
    category: "Web application · Team project",
    summary:
      "A payment management tool used by the DSSI program at Ubon Ratchathani University to track payments and review slips. I contribute to the admin UX, validation, testing, and code review.",
    links: [
      { label: "View on GitHub", href: "https://github.com/tantaihaha4487/KebNgein" },
    ],
    image: undefined,
  },
  {
    id: "rov-draft",
    title: "RoV Draft",
    category: "Esports tool · MVP testing",
    summary:
      "A pick and ban tool for esports operators with a live OBS overlay. My teammate and I are validating the MVP.",
    links: [],
    image: undefined,
  },
  {
    id: "codie",
    title: "Codie",
    category: "Education tool · In planning",
    summary:
      "A proposed Python auto-grader for a course project. We're designing how students submit code and teachers review results.",
    links: [],
    image: undefined,
  },
  {
    id: "mashiro",
    title: "Mashiro",
    category: "Creative AI project",
    summary:
      "An AI VTuber and chatbot experiment built around a character named Mashiro.",
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/tantaihaha4487/Discord-AI-Chat-Bot",
      },
    ],
    image: {
      src: "/mashiro.png",
      alt: "Mashiro, an AI VTuber character with white and purple hair",
      width: 387,
      height: 645,
    },
  },
  {
    id: "labgate",
    title: "LabGate",
    category: "TypeScript utility",
    summary:
      "A TypeScript tool to book shared Ubuntu lab machines and issue temporary guest credentials.",
    links: [
      {
        label: "View on GitHub",
        href: "https://github.com/tantaihaha4487/LabGate",
      },
    ],
    image: undefined,
  },
] as const satisfies readonly WorkItem[];

export const minecraftMods = [
  {
    id: "superpickaxe",
    image: {
      src: "/images/mods/superpickaxe.webp",
      alt: "",
      width: 96,
      height: 96,
    },
    title: "SuperPickaxe",
    category: "Fabric mod",
    summary:
      "A Fabric mod for 3×3 pickaxe mining, balanced for multiplayer servers.",
    links: [
      {
        label: "Modrinth",
        href: "https://modrinth.com/project/superpickaxemod",
      },
      {
        label: "GitHub",
        href: "https://github.com/tantaihaha4487/SuperPickaxeMod",
      },
    ],
  },
  {
    id: "auto-item-in-action-bar",
    image: {
      src: "/images/mods/autoiteminactionbar.webp",
      alt: "",
      width: 96,
      height: 96,
    },
    title: "AutoItemInActionBar",
    category: "Fabric and Paper utility",
    summary:
      "A Fabric and Paper utility that refills hotbar and off-hand items from your inventory.",
    links: [
      {
        label: "Modrinth",
        href: "https://modrinth.com/project/autoiteminactionbar",
      },
      {
        label: "GitHub",
        href: "https://github.com/tantaihaha4487/AutoItemInActionbar-fabric",
      },
    ],
  },
  {
    id: "deathsound-broadcast",
    image: {
      src: "/images/mods/deathsound-broadcast.webp",
      alt: "",
      width: 96,
      height: 96,
    },
    title: "DeathSound Broadcast",
    category: "Server-side Fabric mod",
    summary:
      "A server-side Fabric mod that plays a configurable sound for nearby players when someone dies.",
    links: [
      {
        label: "Modrinth",
        href: "https://modrinth.com/project/deathsound-broadcast",
      },
      {
        label: "GitHub",
        href: "https://github.com/tantaihaha4487/DeathSound-Broadcast",
      },
    ],
  },
] as const satisfies readonly WorkItem[];

export const heroCards = [
  {
    eyebrow: "Projects",
    title: "Selected work",
    description: "What I am building",
    href: "#projects",
  },
  {
    eyebrow: "Creative AI",
    title: "Mashiro",
    description: "My character experiment",
    href: "#mashiro",
  },
  {
    eyebrow: "Minecraft",
    title: "Minecraft mods",
    description: "Tools for players and servers",
    href: "#mods",
  },
] as const;

export interface GalleryImage {
  src: string;
  alt: string;
  layout: "wide" | "tall" | "small" | "strip";
  position: string;
}

export const galleryImages = [
  {
    src: "/images/woodworking-classroom.webp",
    alt: "Woodworking classroom with a chalk-covered blackboard, timber offcuts, and two finished stools",
    layout: "wide",
    position: "center",
  },
  {
    src: "/images/sunlit-lake-fishing-rafts.webp",
    alt: "Fishing rigs and a floating shelter silhouetted on a sunlit lake",
    layout: "wide",
    position: "center",
  },
  {
    src: "/images/thanachot-sunglasses-portrait.webp",
    alt: "Thanachot Phomthong wearing sunglasses in a dimly lit room",
    layout: "tall",
    position: "center",
  },
  {
    src: "/images/thanachot-school-open-house-electronics.webp",
    alt: "Thanachot Phomthong beside an electronics project at a school open house",
    layout: "small",
    position: "center",
  },
  {
    src: "/images/backlit-pink-rose.webp",
    alt: "A pale pink rose backlit by sunlight against green foliage",
    layout: "strip",
    position: "center",
  },
  {
    src: "/images/pink-mechanical-keyboard.webp",
    alt: "A pink mechanical keyboard on a floral desk mat",
    layout: "strip",
    position: "center",
  },
  {
    src: "/images/fabric-mod-development-workspace.webp",
    alt: "A widescreen monitor showing four terminal sessions for Fabric mod development",
    layout: "strip",
    position: "center",
  },
] as const satisfies readonly GalleryImage[];
