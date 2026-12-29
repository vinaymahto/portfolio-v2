import ProfileSidebar from "@/components/sections/ProfileSidebar";
import BioSection from "@/components/sections/BioSection";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-neutral-900 transition-colors dark:bg-neutral-950 dark:text-neutral-100">
      <div className="mx-auto flex min-h-screen max-w-6xl justify-center px-6 py-10">
        <div className="grid h-[85vh] w-full grid-cols-1 overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-colors dark:border-neutral-800 dark:bg-neutral-950 lg:grid-cols-[300px_1fr]">
          {/* LEFT COLUMN */}
          <ProfileSidebar />

          {/* RIGHT COLUMN */}
          <section className="relative overflow-y-auto p-8 lg:p-10">
            {/* Theme toggle in top-right corner */}
            <div className="absolute right-6 top-6 z-10">
              <ThemeToggle />
            </div>

            <BioSection />
          </section>
        </div>
      </div>
    </main>
  );
}
