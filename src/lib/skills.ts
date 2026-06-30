export type SkillItem = {
  name: string;
  icon: string;
  iconLight?: string;
  color?: string;
  colorLight?: string;
};

const SKILL_CATALOG: Record<string, SkillItem> = {
  "Next.js": {
    name: "Next.js",
    icon: "simple-icons:nextdotjs",
    iconLight: "simple-icons:nextdotjs",
    color: "#ffffff",
    colorLight: "#000000",
  },
  "React.js": {
    name: "React",
    icon: "simple-icons:react",
    color: "#61DAFB",
    colorLight: "#61DAFB",
  },
  React: {
    name: "React",
    icon: "simple-icons:react",
    color: "#61DAFB",
    colorLight: "#61DAFB",
  },
  "Node.js": {
    name: "Node.js",
    icon: "simple-icons:nodedotjs",
    color: "#5FA04E",
    colorLight: "#5FA04E",
  },
  "Nest.js": {
    name: "NestJS",
    icon: "simple-icons:nestjs",
    color: "#E0234E",
    colorLight: "#E0234E",
  },
  TypeScript: {
    name: "TypeScript",
    icon: "simple-icons:typescript",
    color: "#3178C6",
    colorLight: "#3178C6",
  },
  "Tailwind CSS": {
    name: "Tailwind CSS",
    icon: "simple-icons:tailwindcss",
    color: "#06B6D4",
    colorLight: "#06B6D4",
  },
  Figma: {
    name: "Figma",
    icon: "logos:figma",
    color: undefined,
    colorLight: undefined,
  },
  PostgreSQL: {
    name: "PostgreSQL",
    icon: "simple-icons:postgresql",
    color: "#4169E1",
    colorLight: "#4169E1",
  },
  Prisma: {
    name: "Prisma",
    icon: "simple-icons:prisma",
    color: "#A9B5C5",
    colorLight: "#2D3748",
  },
  Git: {
    name: "Git",
    icon: "simple-icons:git",
    color: "#F05032",
    colorLight: "#F05032",
  },
  GitHub: {
    name: "GitHub",
    icon: "simple-icons:github",
    color: "#ffffff",
    colorLight: "#000000",
  },
  Docker: {
    name: "Docker",
    icon: "simple-icons:docker",
    color: "#2496ED",
    colorLight: "#2496ED",
  },
  MongoDB: {
    name: "MongoDB",
    icon: "simple-icons:mongodb",
    color: "#47A248",
    colorLight: "#47A248",
  },
  Vercel: {
    name: "Vercel",
    icon: "simple-icons:vercel",
    color: "#ffffff",
    colorLight: "#000000",
  },
  "REST API": {
    name: "REST API",
    icon: "simple-icons:openapiinitiative",
    color: "#6BA539",
    colorLight: "#6BA539",
  },
  Postman: {
    name: "Postman",
    icon: "simple-icons:postman",
    color: "#FF6C37",
    colorLight: "#FF6C37",
  },
  Swagger: {
    name: "Swagger",
    icon: "simple-icons:swagger",
    color: "#85EA2D",
    colorLight: "#173647",
  },
  Render: {
    name: "Render",
    icon: "simple-icons:render",
    color: "#ffffff",
    colorLight: "#000000",
  },
};

export const skillsRows: SkillItem[][] = [
  [
    SKILL_CATALOG["Next.js"],
    SKILL_CATALOG["React.js"],
    SKILL_CATALOG["TypeScript"],
    SKILL_CATALOG["Node.js"],
    SKILL_CATALOG["Nest.js"],
  ],
  [
    SKILL_CATALOG["Tailwind CSS"],
    SKILL_CATALOG.Figma,
    SKILL_CATALOG.PostgreSQL,
    SKILL_CATALOG.Prisma,
    SKILL_CATALOG.MongoDB,
  ],
  [
    SKILL_CATALOG.Git,
    SKILL_CATALOG.GitHub,
    SKILL_CATALOG.Docker,
    SKILL_CATALOG.Vercel,
    SKILL_CATALOG["REST API"],
  ],
  [
    SKILL_CATALOG.Postman,
    SKILL_CATALOG.Swagger,
    SKILL_CATALOG.Render,
  ],
];

export function resolveProjectStack(stack: string[]): SkillItem[] {
  return stack.map((name) => SKILL_CATALOG[name] ?? { name, icon: "lucide:code-2" });
}
