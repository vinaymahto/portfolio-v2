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
  githubUsername: "vinaymahto",
  description:
    "I am a Full Stack Software Engineer building fast, scalable web applications and clean digital experiences.",
  images: ["/anime.png", "/profile.png"],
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

export const techStack = [
  // Languages
  { name: "JavaScript", icon: "javascript", color: "#F7DF1E" },
  { name: "TypeScript", icon: "typescript", color: "#3178C6" },
  { name: "Python", icon: "python", color: "#3776AB" },
  { name: "Java", icon: "java", color: "#f89820" },

  // Frontend
  { name: "React", icon: "react", color: "#61DAFB" },
  { name: "Next.js", icon: "nextjs", color: "#000000" },
  { name: "Tailwind CSS", icon: "tailwind", color: "#38BDF8" },
  { name: "HTML", icon: "html", color: "#E34F26" },
  { name: "CSS", icon: "css", color: "#1572B6" },

  // Backend
  { name: "Node.js", icon: "nodejs", color: "#339933" },
  { name: "Express.js", icon: "express", color: "#000000" },

  // Database
  { name: "PostgreSQL", icon: "postgresql", color: "#4169E1" },
  { name: "Supabase", icon: "supabase", color: "#3ECF8E" },
  { name: "Prisma", icon: "prisma", color: "#2D3748" },
  { name: "Mongoose", icon: "mongoose", color: "#880000" },

  // Tools
  { name: "Git", icon: "git", color: "#F05032" },
  { name: "GitHub", icon: "github", color: "#181717" },
  { name: "Docker", icon: "docker", color: "#2496ED" },
  { name: "Postman", icon: "postman", color: "#FF6C37" },
];

export type ProjectItem = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  link: string;
  status: "Working" | "Completed" | "Building";
  tech: {
    name: string;
    icon: string;
    color: string;
  }[];
};

export const projects: ProjectItem[] = [
  {
    title: "CivicSense",
    subtitle: "Civic Issue Reporting and Resolution Platform",
    description:
      "Designed a platform enabling citizens to report local issues with photos and location, track complaints through Pending, In Progress, and Resolved statuses, and a centralized admin dashboard for managing complaints.",
    image: "/projects/civic-sense.png",
    link: "https://github.com/vinaymahto",
    status: "Working",
    tech: [
      { name: "Next.js", icon: "nextjs", color: "#000000" },
      { name: "React", icon: "react", color: "#61DAFB" },
      { name: "TypeScript", icon: "typescript", color: "#3178C6" },
      { name: "Tailwind CSS", icon: "tailwind", color: "#38BDF8" },
      { name: "Node.js", icon: "nodejs", color: "#339933" },
      { name: "Express", icon: "express", color: "#000000" },
      { name: "Mongoose", icon: "mongoose", color: "#880000" },
    ],
  },
  {
    title: "TeamOS AI",
    subtitle: "AI-Powered Team Workspace",
    description:
      "Centralized workspace connecting projects, tasks, meetings, docs, and GitHub activity with AI meeting summaries, action-item extraction, semantic search, blocker detection, RBAC, and approval-based AI actions.",
    image: "/projects/teamos-ai.png",
    link: "https://github.com/vinaymahto",
    status: "Working",
    tech: [
      { name: "Next.js", icon: "nextjs", color: "#000000" },
      { name: "React", icon: "react", color: "#61DAFB" },
      { name: "TypeScript", icon: "typescript", color: "#3178C6" },
      { name: "Node.js", icon: "nodejs", color: "#339933" },
      { name: "PostgreSQL", icon: "postgresql", color: "#4169E1" },
      { name: "Prisma", icon: "prisma", color: "#2D3748" },
      { name: "AI/LLM APIs", icon: "openai", color: "#10A37F" },
    ],
  },
  {
    title: "Session",
    subtitle: "Productivity & Focus Tracking Web App",
    description:
      "Productivity web application featuring an interactive clock, stopwatch, and countdown timer, plus an analytics dashboard displaying total tracked time, daily activity, average focus duration, and consistency streaks.",
    image: "/projects/session.png",
    link: "https://github.com/vinaymahto",
    status: "Working",
    tech: [
      { name: "Next.js", icon: "nextjs", color: "#000000" },
      { name: "React", icon: "react", color: "#61DAFB" },
      { name: "TypeScript", icon: "typescript", color: "#3178C6" },
      { name: "Tailwind CSS", icon: "tailwind", color: "#38BDF8" },
      { name: "Node.js", icon: "nodejs", color: "#339933" },
      { name: "Express", icon: "express", color: "#000000" },
      { name: "Mongoose", icon: "mongoose", color: "#880000" },
    ],
  },
];

export type BookItem = {
  title: string;
  author: string;
  cover: string;
  spineColor: string;
  height: number;
  link?: string;
  note?: string;
};

export const books: BookItem[] = [
  {
    title: "Atomic Habits",
    author: "James Clear",
    cover: "/books/atomic-habits.jpg",
    spineColor: "#1f2937",
    height: 165,
    note: "Tiny changes, remarkable results.",
  },
  {
    title: "Deep Work",
    author: "Cal Newport",
    cover: "/books/deep-work.jpg",
    spineColor: "#7c2d12",
    height: 155,
    note: "Focus is the new IQ in the knowledge economy.",
  },
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    cover: "/books/clean-code.jpg",
    spineColor: "#0f766e",
    height: 172,
    note: "Code is read much more often than it is written.",
  },
  {
    title: "The Pragmatic Programmer",
    author: "Hunt & Thomas",
    cover: "/books/pragmatic-programmer.jpg",
    spineColor: "#4338ca",
    height: 160,
    note: "Care about your craft.",
  },
];

export const quote = {
  text: "Work hard— your family is still waiting to see you win",
  author: "Unknown",
};



export type MovieItem = {
  title: string;
  year: string;
  cover: string; // poster (2:3 ratio) in /public/movies/
  accent: string; // gradient/accent color for the film card
  note?: string;
  link?: string;
};

export const movies: MovieItem[] = [
  {
    title: "Interstellar",
    year: "2014",
    cover: "/movies/interstellar.jpg",
    accent: "#1e3a8a",
    note: "Love is the one thing we're capable of perceiving that transcends time and space.",
  },
  {
    title: "3 Idiots",
    year: "2009",
    cover: "/movies/3-idiots.jpg",
    accent: "#b45309",
    note: "All is well.",
  },
  {
    title: "The Pursuit of Happyness",
    year: "2006",
    cover: "/movies/pursuit.jpg",
    accent: "#065f46",
    note: "Don't ever let somebody tell you you can't do something.",
  },
  {
    title: "Spirited Away",
    year: "2001",
    cover: "/movies/spirited-away.jpg",
    accent: "#7f1d1d",
    note: "Once you've met someone, you never really forget them.",
  },
];