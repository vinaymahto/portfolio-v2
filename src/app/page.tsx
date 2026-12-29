import ProfileSidebar from "@/components/sections/ProfileSidebar";
import BioSection from "@/components/sections/BioSection";
import TechStack from "@/components/sections/TechStack";
import ProjectsSection from "@/components/sections/ProjectsSection";
import GithubHeatmap from "@/components/sections/GithubHeatmap";
import PersonalSection from "@/components/sections/PersonalSection";
import QuoteSection from "@/components/sections/QuoteSection";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-neutral-900 transition-colors dark:bg-neutral-950 dark:text-neutral-100">
      {/* Fixed Theme Toggle */}
      <div className="fixed right-4 top-4 z-[200] sm:right-6 sm:top-6">
        <div className="rounded-full bg-white/80 p-1 shadow-sm backdrop-blur-md dark:bg-neutral-900/80">
          <ThemeToggle />
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:px-10 lg:py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[280px_1fr] lg:gap-14">
          {/* LEFT SIDEBAR — high z-index so hover cards sit on top */}
          <div className="relative z-50 lg:sticky lg:top-10 lg:self-start">
            <ProfileSidebar />
          </div>

          {/* RIGHT CONTENT — lower z-index */}
          <section className="relative z-0 min-w-0">
            <BioSection />
            <TechStack />
            <ProjectsSection />
            <GithubHeatmap />
            <PersonalSection />
            <QuoteSection />
          </section>
        </div>
      </div>
    </main>
  );
}
