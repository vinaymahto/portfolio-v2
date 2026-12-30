# Vinay Mahto — Developer Portfolio

A modern, responsive personal portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**. Features light/dark mode, an animated tech stack marquee, project cards, live GitHub contributions heatmap, interactive bookshelf & movie reel, and social hover cards.

---

## ✨ Features

- **Dark / Light Mode** — sticky floating toggle with saved preference (`localStorage`)
- **Sticky Profile Sidebar** — avatar with slow 3D flip on hover, italic serif headings, vertical dashed social pills
- **Social Hover Cards** — floating profile previews for Twitter/X, GitHub, and LinkedIn
- **Bio Section** — key phrases highlighted in bright text
- **Tech Stack Marquee** — infinite horizontal scroll with real brand icons
- **Projects Grid** — 2-column responsive cards with overlapping tech badges, status pills, and grid/list toggle
- **GitHub Activity** — live circular contribution heatmap fetched from `vinaymahto` + latest commits
- **Personal Section** — expandable Bookshelf (vertical spines) and Movies reel (cinematic cards) with click-to-view details
- **Quote Section** — elegant italic serif quote card
- **Fully Responsive** — mobile-first layout, single column below `lg`, sticky sidebar on desktop

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| Framework | Next.js (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Icons | `lucide-react`, `lucide-brands`, `react-icons` |
| Fonts | Instrument Serif (italic headings), Poppins (body) |
| Data | GitHub public API + GitHub Contributions API |
| Deployment | Vercel |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm / pnpm / yarn

### Installation

```bash
git clone https://github.com/vinaymahto/my-portfolio.git
cd my-portfolio
npm install
Run Development Server
bash
npm run dev
Open http://localhost:3000 in your browser.

Build for Production
bash
npm run build
npm start


📁 Project Structure


my-portfolio/
├── public/
│   ├── profile.png              # Main profile image
│   ├── anime.png                # Hover flip image
│   ├── avatar.png               # Social hover card avatar
│   ├── twitter-banner.png       # Twitter hover card banner
│   ├── linkedin-banner.png      # LinkedIn hover card banner
│   ├── projects/
│   │   ├── civic-sense.png
│   │   ├── teamos-ai.png
│   │   └── session.png
│   ├── books/
│   │   └── ...                  # Book covers
│   └── movies/
│       └── ...                  # Movie posters
├── src/
│   ├── app/
│   │   ├── globals.css          # Theme tokens, fonts, marquee, scrollbar
│   │   ├── layout.tsx           # Fonts & metadata
│   │   └── page.tsx             # Main two-column layout
│   ├── components/
│   │   ├── sections/
│   │   │   ├── ProfileSidebar.tsx
│   │   │   ├── BioSection.tsx
│   │   │   ├── TechStack.tsx
│   │   │   ├── ProjectsSection.tsx
│   │   │   ├── GithubHeatmap.tsx
│   │   │   ├── PersonalSection.tsx
│   │   │   └── QuoteSection.tsx
│   │   └── ui/
│   │       └── ThemeToggle.tsx
│   ├── data/
│   │   └── portfolio.ts         # All content lives here
│   └── lib/
└── package.json
✏️ Editing Content
Almost all personal content lives in src/data/portfolio.ts:

Export	What it controls
profile	Name, description, GitHub username, profile images
socials	Social links + hover card profile data
about	Right-column bio paragraphs and highlighted phrases
techStack	Tech pill names, icons, and colors
projects	Project cards (title, subtitle, description, image, tech, status)
books	Bookshelf items
movies	Movies reel items
quote	Quote text and author
🖼️ Image Checklist
Place these files in public/:

profile.png — main avatar

anime.png — image shown when avatar flips on hover

avatar.png — avatar used in social hover cards

twitter-banner.png — Twitter/X hover card banner

linkedin-banner.png — LinkedIn hover card banner

projects/civic-sense.png

projects/teamos-ai.png

projects/session.png

books/… — covers for books in books array

movies/… — posters for movies in movies array

🔗 Social Links
GitHub: github.com/vinaymahto

Twitter/X: x.com/vinaytwtt

LinkedIn: linkedin.com/in/vinay-kumar-38357233a