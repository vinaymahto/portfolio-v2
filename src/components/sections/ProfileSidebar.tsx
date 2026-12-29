"use client";

import {
  Mail,
  MapPin,
  Link as LinkIcon,
  Calendar,
  Check,
  
} from "lucide-react";
import { Github, Linkedin, Twitter } from "lucide-brands";
import { profile, socials } from "@/data/portfolio";

const ICONS = {
  twitter: Twitter,
  github: Github,
  linkedin: Linkedin,
  email: Mail,
  
};

export default function ProfileSidebar() {
  return (
    <aside className="flex w-full flex-col items-start border-b border-neutral-200 bg-white p-6 transition-colors dark:border-neutral-800 dark:bg-neutral-950 lg:border-b-0 lg:border-r">
      {/* 1. Image — flips on hover, resets when cursor leaves */}
      <div className="group relative mb-6 h-44 w-44 perspective-[1000px]">
        <div className="relative h-full w-full transform-3d transition-transform duration-2000 group-hover:transform-[rotateY(180deg)]">
          {/* Front: original image */}
          <img
            src={profile.images[0]}
            alt={profile.name}
            className="absolute inset-0 h-full w-full rounded-2xl border border-neutral-800 object-cover backface-hidden"
          />
          {/* Back: hover image (anime) */}
          <img
            src={profile.images[1]}
            alt={`${profile.name} alternate`}
            className="absolute inset-0 h-full w-full rounded-2xl border border-neutral-800 object-cover backface-hidden transform-[rotateY(180deg)]"
          />
        </div>
      </div>

      {/* 2. Heading */}
      <h1 className="text-3xl text-neutral-900 dark:text-white">
        {profile.name}
      </h1>

      {/* 3. Description */}
      <p className="mt-3 text-[15px] font-normal leading-[1.7] tracking-normal text-neutral-600 dark:text-neutral-400">
        {profile.description}
      </p>

      {/* 4. Social links — vertical column + hover cards ONLY for Twitter, GitHub, LinkedIn */}
      <div className="mt-8 flex w-full flex-col gap-3">
        {socials.map((item) => {
          const Icon = ICONS[item.icon];

          return (
            <div key={item.label} className="group relative w-full">
              {/* Dashed pill button */}
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-dashed border-neutral-400 bg-transparent px-4 py-2.5 text-sm font-medium text-neutral-800 transition hover:border-neutral-700 dark:border-neutral-600 dark:text-neutral-200 dark:hover:border-neutral-400"
              >
                <Icon
                  size={16}
                  className="shrink-0 text-neutral-800 dark:text-neutral-200"
                />
                <span>{item.label}</span>
              </a>

              {/* Hover card — ONLY rendered if showHoverCard is true */}
              {item.showHoverCard && item.hover && (
                <div className="pointer-events-none absolute left-full top-0 z-50 ml-3 w-80 translate-y-1 opacity-0 shadow-2xl transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100">
                  <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white text-black">
                    <div className="flex items-center justify-between px-4 py-2.5">
                      <Icon size={16} className="text-black" />
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold">Log in</span>
                        <span className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
                          Sign up
                        </span>
                      </div>
                    </div>

                    {item.hover.banner ? (
                      <img
                        src={item.hover.banner}
                        alt=""
                        className="h-24 w-full object-cover"
                      />
                    ) : (
                      <div className="h-16 w-full bg-gradient-to-r from-neutral-200 to-neutral-300" />
                    )}

                    <div className="px-4 pb-4">
                      <div className="-mt-9 mb-2">
                        <img
                          src={item.hover.avatar}
                          alt={item.hover.name}
                          className="h-16 w-16 rounded-full border-4 border-white object-cover"
                        />
                      </div>

                      <div className="flex items-center gap-1">
                        <h3 className="text-base font-bold">
                          {item.hover.name}
                        </h3>
                        {item.hover.verified && (
                          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-sky-500 text-white">
                            <Check size={10} strokeWidth={3} />
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-neutral-500">
                        {item.hover.handle}
                      </p>

                      <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-neutral-800">
                        {item.hover.bio}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-neutral-600">
                        {item.hover.location && (
                          <span className="flex items-center gap-1">
                            <MapPin size={11} /> {item.hover.location}
                          </span>
                        )}
                        {item.hover.website && (
                          <span className="flex items-center gap-1 text-sky-600">
                            <LinkIcon size={11} /> {item.hover.website}
                          </span>
                        )}
                        {item.hover.joined && (
                          <span className="flex items-center gap-1">
                            <Calendar size={11} /> Joined {item.hover.joined}
                          </span>
                        )}
                      </div>

                      {(item.hover.following || item.hover.followers) && (
                        <div className="mt-2 flex gap-4 text-[11px]">
                          {item.hover.following && (
                            <span>
                              <strong>{item.hover.following}</strong> Following
                            </span>
                          )}
                          {item.hover.followers && (
                            <span>
                              <strong>{item.hover.followers}</strong> Followers
                            </span>
                          )}
                        </div>
                      )}

                      <div className="mt-3 flex gap-2">
                        <span className="flex-1 rounded-full border border-neutral-300 py-1.5 text-center text-xs font-medium">
                          Mention
                        </span>
                        <span className="flex-1 rounded-full bg-black py-1.5 text-center text-xs font-medium text-white">
                          Follow
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
