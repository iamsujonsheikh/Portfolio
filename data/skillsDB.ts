import { ISkills, SkillCategory } from "@/types";
import type { Accent } from "@/lib/accents";
import type { IconKey } from "@/lib/icons";

// Technical expertise, grouped into engineering categories.
// Basic skills (HTML, CSS, Tailwind, Git, GitHub, Figma) are intentionally left out.
// Skills without a logo file use `icon` (a key from lib/icons.ts).
const skillsDB: ISkills[] = [
  // Frontend engineering
  { id: 30, title: "TypeScript", img: "/assets/skills/typescript.webp", category: "frontend", rating: 4 },
  { id: 26, title: "React", img: "/assets/skills/react.webp", category: "frontend", rating: 5 },
  { id: 20, title: "Next.js", img: "/assets/skills/next.webp", darkLogo: true, category: "frontend", rating: 4 },
  { id: 27, title: "Redux", img: "/assets/skills/redux.webp", category: "frontend", rating: 5 },
  { id: 14, title: "JavaScript", img: "/assets/skills/javascript.webp", category: "frontend", rating: 4 },

  // Backend engineering
  { id: 21, title: "Node.js", img: "/assets/skills/node.webp", category: "backend", rating: 4 },
  { id: 6, title: "Express", img: "/assets/skills/express.webp", darkLogo: true, category: "backend", rating: 4 },
  { id: 18, title: "NestJS", img: "/assets/skills/nestjs.webp", category: "backend", rating: 4 },
  { id: 34, title: "Zod", img: "/assets/skills/zod.webp", category: "backend", rating: 4 },
  { id: 53, title: "Python", icon: "code", category: "backend", rating: 3 },
  { id: 10, title: "Go", img: "/assets/skills/golang.webp", category: "backend", rating: 2 },

  // Databases & data management
  { id: 16, title: "MongoDB", img: "/assets/skills/mongodb.webp", category: "data", rating: 4 },
  { id: 17, title: "Mongoose", img: "/assets/skills/mongoose.webp", category: "data", rating: 4 },
  { id: 23, title: "PostgreSQL", img: "/assets/skills/postgres.webp", category: "data", rating: 3 },
  { id: 25, title: "Prisma", img: "/assets/skills/prisma.webp", darkLogo: true, category: "data", rating: 3 },
  { id: 8, title: "Firebase", img: "/assets/skills/firebase.webp", category: "data", rating: 3 },
  { id: 44, title: "Vector search (pgvector)", icon: "vector", category: "data", rating: 3 },

  // AI & LLM engineering
  { id: 40, title: "LLM APIs (OpenAI · Anthropic)", icon: "brain", category: "ai", rating: 4 },
  { id: 52, title: "Prompt engineering", icon: "prompt", category: "ai", rating: 4 },
  { id: 43, title: "RAG pipelines", icon: "rag", category: "ai", rating: 4 },
  { id: 48, title: "Vercel AI SDK", icon: "brain", category: "ai", rating: 4 },
  { id: 41, title: "Ollama (local LLMs)", icon: "cpu", category: "ai", rating: 3 },
  { id: 42, title: "llama.cpp · GGUF", icon: "cpu", category: "ai", rating: 3 },
  { id: 49, title: "Hugging Face", icon: "brain", category: "ai", rating: 3 },
  { id: 51, title: "LLM evals", icon: "gauge", category: "ai", rating: 3 },
  { id: 50, title: "Fine-tuning (LoRA)", icon: "tune", category: "ai", rating: 2 },

  // Automation & integrations
  { id: 55, title: "REST APIs & webhooks", icon: "plug", category: "automation", rating: 4 },
  { id: 45, title: "AI agents & tool calling", icon: "agent", category: "automation", rating: 3 },
  { id: 46, title: "MCP servers", icon: "workflow", category: "automation", rating: 3 },
  { id: 47, title: "LangChain", icon: "workflow", category: "automation", rating: 3 },

  // Infrastructure & deployment
  { id: 31, title: "Vercel", img: "/assets/skills/vercel.webp", darkLogo: true, category: "infra", rating: 4 },
  { id: 54, title: "CI/CD (GitHub Actions)", icon: "git", category: "infra", rating: 3 },
  { id: 15, title: "Linux", img: "/assets/skills/linux.webp", category: "infra", rating: 3 },
  { id: 4, title: "Docker", img: "/assets/skills/docker.webp", category: "infra", rating: 2 },
  { id: 1, title: "AWS", img: "/assets/skills/aws.webp", darkLogo: true, category: "infra", rating: 1 },

  // Development tools
  { id: 24, title: "Postman", img: "/assets/skills/postman.webp", category: "tools", rating: 5 },
  { id: 13, title: "Jest", img: "/assets/skills/jest.webp", category: "tools", rating: 3 },
  { id: 3, title: "Bun", img: "/assets/skills/bun.webp", category: "tools", rating: 2 },
];

/** Display order, labels and domain colors for the expertise section. */
export const skillCategories: { value: SkillCategory; label: string; accent: Accent; icon: IconKey; note: string }[] = [
  { value: "ai", label: "AI & LLM Engineering", accent: "violet", icon: "brain", note: "Models, retrieval and evaluation" },
  { value: "automation", label: "Automation & Integrations", accent: "cyan", icon: "workflow", note: "Connecting systems and agents" },
  { value: "frontend", label: "Frontend Engineering", accent: "blue", icon: "layers", note: "Interfaces people use daily" },
  { value: "backend", label: "Backend Engineering", accent: "emerald", icon: "server", note: "APIs, services and business logic" },
  { value: "data", label: "Databases & Data", accent: "amber", icon: "database", note: "Storage, modelling and search" },
  { value: "infra", label: "Infrastructure & Deployment", accent: "orange", icon: "rocket", note: "Shipping and running in production" },
  { value: "tools", label: "Development Tools", accent: "rose", icon: "tools", note: "Testing and day-to-day tooling" },
];

export default skillsDB;
