import ProfileSidebar from "@/components/sections/ProfileSidebar";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      {/* Outer centering wrapper */}
      <div className="mx-auto flex min-h-screen max-w-6xl justify-center px-6 py-10">
        {/* The actual two-column box, centered in the middle */}
        <div className="grid h-[85vh] w-full grid-cols-1 overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950 lg:grid-cols-[300px_1fr]">
          {/* LEFT SIDEBAR */}
          <ProfileSidebar />

          {/* RIGHT AREA (placeholder for now) */}
          <section className="hidden p-10 text-sm text-neutral-500 lg:block">
            Right area coming next…
          </section>
        </div>
      </div>
    </main>
  );
}
