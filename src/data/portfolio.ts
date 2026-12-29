export type SocialItem = {
  label: string;
  href: string;
  icon: "twitter" | "github" | "linkedin" | "email";
  showHoverCard?: boolean;
  hover?: {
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
export const profile = {
  name: "Vinay Mahto",
  description:
    "I am a Full Stack Software Engineer building fast, scalable web applications and clean digital experiences.",
  images: ["/profile.png", "/anime.png"],
};

export const socials: SocialItem[] = [
  {
    label: "Twitter",
    href: "https://x.com/vinaytwtt",
    icon: "twitter",
    showHoverCard: true,
    hover: {
      name: "Vinay Mahto",
      handle: "@vinaytwtt",
      avatar: "/anime.png",
      banner:
        "https://i.pinimg.com/1200x/d8/b3/ae/d8b3aea0d549027cc2e10005c3ebe1f1.jpg",
      bio: "Exploring Tech & AI\nCurrently on Internet",
      location: "Internet",
      joined: "2024",
      following: "66",
      followers: "47",
      verified: true,
    },
  },
  {
    label: "GitHub",
    href: "https://github.com/vinaymahto",
    icon: "github",
    showHoverCard: true,
    hover: {
      name: "vinaymahto",
      handle: "@vinaymahto",
      avatar: "/anime.png",
      banner:
        "https://i.pinimg.com/1200x/d8/b3/ae/d8b3aea0d549027cc2e10005c3ebe1f1.jpg",
      bio: "FullStack Developer.",
      location: "India",
      joined: "2023",
      following: "16",
      followers: "4",
    },
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/vinay-kumar-38357233a/",
    icon: "linkedin",
    showHoverCard: true,
    hover: {
      name: "Vinay Kumar",
      handle: "in/vinay-kumar-38357233a",
      avatar: "/profile.png",
      banner:
        "https://i.pinimg.com/1200x/d8/b3/ae/d8b3aea0d549027cc2e10005c3ebe1f1.jpg",
      bio: "Full Stack Software Engineer",
      location: "India",
      joined: "2023",
      followers: "500",
    },
  },
  {
    label: "Email",
    href: "mailto:hello.vinaymahto.@gmail.com",
    icon: "email",
    showHoverCard: false,
  },
];

// ⬇️ Right column intro — fresher-focused bio.
// highlight: true → bright white text; normal → soft gray.

export const about = {
  paragraph1: [
    { text: "I'm a " },
    { text: "Full Stack Developer", highlight: true },
    {
      text: " and passionate about building clean, scalable web applications.  I work across the stack with ",
    },
    {
      text: "I work across the stack with ",
    },

    { text: "React, Next.js, Node.js", highlight: true },
    {
      text: " and modern backend technologies, focusing on writing maintainable code and solving real problems.",
    },
  ],
  paragraph2: [
    { text: "I'm actively exploring " },
    { text: "Tech & AI", highlight: true },
    {
      text: ", learning in public, and always got something cooking — whether it's a ",
    },
    { text: "side project", highlight: true },
    { text: " or the next big idea. Open to " },
    {
      text: "internships, freelance work, and full-time opportunities",
      highlight: true,
    },
    { text: "." },
  ],
};
