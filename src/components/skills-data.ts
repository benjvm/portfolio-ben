import type { ComponentType } from "react";
import { Blocks, Code2, Database, Smartphone, Terminal, Waypoints } from "lucide-react";
import {
  SiCss,
  SiDart,
  SiDocker,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiN8N,
  SiNodedotjs,
  SiPhp,
  SiPython,
  SiReact,
  SiSupabase,
  SiPostgresql,
  SiWordpress,
} from "react-icons/si";
import { FaAws, FaJava } from "react-icons/fa";

export const skillGroups = [
  { id: "frontend", icon: Code2, skills: ["HTML", "CSS", "JavaScript", "React", "WordPress"] },
  { id: "backend", icon: Terminal, skills: ["Java", "PHP", "Python", "Node.js"] },
  { id: "databases", icon: Database, skills: ["MySQL", "Firebase", "Supabase", "PostgreSQL"] },
  { id: "tools", icon: Blocks, skills: ["Git", "GitHub", "REST APIs", "Docker", "AWS", "n8n"] },
  { id: "mobile", icon: Smartphone, skills: ["Flutter", "Dart"] },
];

export const skillIcons: Record<string, ComponentType<{ className?: string }>> = {
  HTML: SiHtml5,
  CSS: SiCss,
  JavaScript: SiJavascript,
  React: SiReact,
  Java: FaJava,
  PHP: SiPhp,
  Python: SiPython,
  "Node.js": SiNodedotjs,
  MySQL: SiMysql,
  Firebase: SiFirebase,
  Supabase: SiSupabase,
  PostgreSQL: SiPostgresql,
  Git: SiGit,
  GitHub: SiGithub,
  "REST APIs": Waypoints,
  Docker: SiDocker,
  Flutter: SiFlutter,
  Dart: SiDart,
  AWS: FaAws,
  n8n: SiN8N,
  WordPress: SiWordpress,
};

export const skillColors: Record<string, string> = {
  HTML: "#e44d26",
  CSS: "#7039a4",
  JavaScript: "#f7ce19",
  React: "#15b9e6",
  Java: "#ed6c30",
  PHP: "#777bb4",
  Python: "#3776ab",
  "Node.js": "#50a447",
  MySQL: "#26769e",
  Firebase: "#ff9800",
  Supabase: "#32bd88",
  PostgreSQL: "#4169ab",
  Git: "#f05032",
  Docker: "#2496ed",
  Flutter: "#209ceb",
  Dart: "#00a0d4",
  AWS: "#e77d00",
  n8n: "#ea4b71",
  WordPress: "#23749c",
  "REST APIs": "#7080bd",
};

const allSkills = skillGroups.flatMap(({ skills }) => skills);
export const skillRows = Array.from({ length: 3 }, (_, row) =>
  allSkills.filter((_, index) => index % 3 === row),
);
