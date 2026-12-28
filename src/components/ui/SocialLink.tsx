"use client";

import { Mail, ExternalLink } from "lucide-react";
import { Github, Linkedin, Twitter } from "lucide-brands";

const ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  mail: Mail,
};

export default function SocialLink({
  label,
  href,
  icon,
}: {
  label: string;
  href: string;
  icon: string;
}) {
  const Icon = ICONS[icon] ?? ExternalLink;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-3 text-sm text-neutral-400 transition-colors hover:text-white"
    >
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-neutral-900 text-neutral-300">
        <Icon size={14} />
      </span>
      <span>{label}</span>
    </a>
  );
}
