// ⬇️ EDIT ONLY THIS FILE for your personal info, images, and socials.

export const profile = {
  name: "Vinay Mahto",
  description:
    "I am a Full Stack Software Engineer building fast, scalable web applications and clean digital experiences",
  images: [
    "/profile.png", // default image
    "/anime.png", // second image when clicked
  ],
};

export type SocialItem = {
  label: string;
  href: string;
  icon: "twitter" | "github" | "linkedin" | "email" | "resume";
  hover: {
    name: string;
    handle: string;
    avatar: string;
    banner?: string;
    bio: string;
    location?: string;
    website?: string;
    joined?: string;
    following?: string;
    followers?: string;
    verified?: boolean;
  };
};

export const socials: SocialItem[] = [
  {
    label: "Twitter",
    href: "https://twitter.com/vinaymahto",
    icon: "twitter",
    hover: {
      name: "Vinay Mahto",
      handle: "@vinaymahto",
      avatar: "/profile.png",
      banner:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80",
      bio: "developer • build app/agents • dm for work/collab",
      location: "earth",
      website: "vinaymahto.dev",
      joined: "April 2024",
      following: "522",
      followers: "4,095",
      verified: true,
    },
  },
  {
    label: "GitHub",
    href: "https://github.com/vinaymahto",
    icon: "github",
    hover: {
      name: "Vinay Mahto",
      handle: "@vinaymahto",
      avatar: "/profile.png",
      bio: "Full-stack developer building scalable web apps and open-source tools.",
      location: "India",
      joined: "2021",
      following: "120",
      followers: "350",
    },
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/vinaymahto",
    icon: "linkedin",
    hover: {
      name: "Vinay Mahto",
      handle: "in/vinaymahto",
      avatar: "/profile.png",
      bio: "Full Stack Software Engineer",
      location: "India",
      joined: "2021",
      followers: "500+",
    },
  },
  {
    label: "Email",
    href: "mailto:hello@vinaymahto.dev",
    icon: "email",
    hover: {
      name: "Vinay Mahto",
      handle: "hello@vinaymahto.dev",
      avatar: "/profile.png",
      bio: "Drop me a message — I usually reply within 24 hours.",
    },
  },
  {
    label: "Resume",
    href: "/resume.pdf",
    icon: "resume",
    hover: {
      name: "Vinay Mahto — Resume",
      handle: "PDF Document",
      avatar: "/profile.png",
      bio: "Click to open my full resume in a new tab.",
    },
  },
];

