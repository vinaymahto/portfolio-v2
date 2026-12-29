import { Code2 } from "lucide-react";
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiOpenjdk,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiSupabase,
  SiPrisma,
  SiMongoose,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
} from "react-icons/si";
import { techStack } from "@/data/portfolio";

const ICONS: Record<
  string,
  React.ComponentType<{ size?: number; color?: string; className?: string }>
> = {
  javascript: SiJavascript,
  typescript: SiTypescript,
  python: SiPython,
  java: SiOpenjdk,
  react: SiReact,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  html: SiHtml5,
  css: SiCss,
  nodejs: SiNodedotjs,
  express: SiExpress,
  postgresql: SiPostgresql,
  supabase: SiSupabase,
  prisma: SiPrisma,
  mongoose: SiMongoose,
  git: SiGit,
  github: SiGithub,
  docker: SiDocker,
  postman: SiPostman,
};

export default function TechStack() {
  const items = [...techStack, ...techStack];

  return (
    <section className="mt-12">
      {/* Heading */}
      <div className="mb-5 flex items-center gap-2">
        <Code2 size={18} className="text-neutral-700 dark:text-neutral-300" />
        <h2 className="text-2xl text-neutral-900 dark:text-white">
          Tech Stack
        </h2>
      </div>

      {/* Marquee wrapper */}
      <div className="relative overflow-hidden">
        {/* Edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-linear-to-r from-white to-transparent dark:from-neutral-950" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-linear-to-l from-white to-transparent dark:from-neutral-950" />

        {/* Scrolling track */}
        <div className="flex w-max animate-marquee gap-3 py-2">
          {items.map((tech, i) => {
            const Icon = ICONS[tech.icon];
            return (
              <div
                key={`${tech.name}-${i}`}
                className="flex shrink-0 items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50/70 px-4 py-2 text-sm font-medium text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900/60 dark:text-neutral-300"
              >
                {Icon && (
                  <Icon size={16} color={tech.color} className="shrink-0" />
                )}
                <span>{tech.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
