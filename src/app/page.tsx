import ProfileSidebar from "@/components/sections/ProfileSidebar";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <ProfileSidebar />
      </div>
    </main>
  );
}
