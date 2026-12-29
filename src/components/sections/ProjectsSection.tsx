"use client";

import { useState } from "react";
import { Folder, List, LayoutGrid, ArrowUpRight } from "lucide-react";
import {
  SiTailwindcss,
  SiTypescript,
  SiNextdotjs,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiPrisma,
  SiMongoose,
  
} from "react-icons/si";
import { projects } from "@/data/portfolio";

const TECH_ICONS: Record<
  string,
  React.ComponentType<{ size?: number; color?: string }>
> = {
  tailwind: SiTailwindcss,
  typescript: SiTypescript,
  nextjs: SiNextdotjs,
  react: SiReact,
  nodejs: SiNodedotjs,
  express: SiExpress,
  postgresql: SiPostgresql,
  prisma: SiPrisma,
  mongoose: SiMongoose,
//   openai: SiOpenai,
};

export default function ProjectsSection() {
  const [isGrid, setIsGrid] = useState(true);

  return (
    <section className="mt-14">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Folder
            size={20}
            className="text-neutral-700 dark:text-neutral-300"
          />
          <h2 className="text-3xl text-neutral-900 dark:text-white">
            Projects
          </h2>
        </div>

        {/* Grid / List toggle */}
        <div className="flex items-center gap-3 text-neutral-500 dark:text-neutral-400">
          <button
            type="button"
            onClick={() => setIsGrid(false)}
            aria-label="List view"
            className={`transition hover:text-black dark:hover:text-white ${
              !isGrid ? "text-black dark:text-white" : ""
            }`}
          >
            <List size={18} />
          </button>
          <button
            type="button"
            onClick={() => setIsGrid(true)}
            aria-label="Grid view"
            className={`transition hover:text-black dark:hover:text-white ${
              isGrid ? "text-black dark:text-white" : ""
            }`}
          >
            <LayoutGrid size={18} />
          </button>
        </div>
      </div>

      {/* Cards */}
      <div
        className={
          isGrid
            ? "grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2"
            : "flex flex-col gap-8"
        }
      >
        {projects.map((project) => (
          <div key={project.title} className="group flex flex-col">
            {/* Banner */}
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900"
            >
              <img
                src={project.image}
                alt={project.title}
                className="aspect-16/10 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              />

              {/* White wireframe overlay (matches screenshot) */}
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-white/85 p-6 text-center">
                <span className="text-xl font-bold text-black">
                  {project.title}
                </span>
                <span className="mt-1 text-[11px] font-medium text-neutral-700">
                  {project.subtitle}
                </span>
              </div>
            </a>

            {/* Title + arrow */}
            <div className="mt-4 flex items-center justify-between">
              <h3 className="text-2xl text-neutral-900 dark:text-white">
                {project.title}
              </h3>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title}`}
                className="text-neutral-400 transition hover:text-black dark:hover:text-white"
              >
                <ArrowUpRight size={20} />
              </a>
            </div>

            {/* Description */}
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {project.description}
            </p>

            {/* Footer */}
            <div className="mt-4 flex items-center justify-between">
              {/* Overlapping tech icons */}
              <div className="flex items-center">
                <div className="flex -space-x-2">
                  {project.tech.slice(0, 3).map((t) => {
                    const Icon = TECH_ICONS[t.icon];
                    return (
                      <span
                        key={t.name}
                        title={t.name}
                        className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-neutral-100 dark:border-neutral-950 dark:bg-neutral-800"
                      >
                        {Icon ? (
                          <Icon size={15} color={t.color} />
                        ) : (
                          <span className="text-[10px] font-bold">
                            {t.name[0]}
                          </span>
                        )}
                      </span>
                    );
                  })}
                </div>
                {project.tech.length > 3 && (
                  <span className="ml-2 text-xs font-medium text-neutral-500">
                    +{project.tech.length - 3} more
                  </span>
                )}
              </div>

              {/* Status pill */}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {project.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
