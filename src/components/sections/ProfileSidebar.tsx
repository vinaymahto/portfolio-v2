import { profile } from "@/data/portfolio";

export default function ProfileSidebar() {
  return (
    <aside className="flex flex-col items-start">
      {/* Profile image */}
      <div className="relative mb-6">
        <div className="absolute -inset-3 rounded-full border border-neutral-800" />
        <img
          src={profile.image}
          alt={profile.name}
          className="relative h-44 w-44 rounded-2xl object-cover"
        />
      </div>

      {/* Name */}
      <h1 className="text-3xl font-bold tracking-tight text-white">
        {profile.name}
      </h1>

      {/* Description */}
      <p className="mt-3 max-w-70 text-sm leading-relaxed text-neutral-400">
        {profile.descriptionBefore}{" "}
        <span className="text-white underline decoration-sky-400 decoration-2 underline-offset-4">
          {profile.descriptionHighlight}
        </span>
      </p>
    </aside>
  );
}
