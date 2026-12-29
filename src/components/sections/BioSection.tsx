import { about } from "@/data/portfolio";

export default function BioSection() {
  return (
    <section className="space-y-6 text-lg leading-[1.7] text-neutral-600 dark:text-neutral-400">
      <p>
        {about.paragraph1.map((part, i) => (
          <span
            key={i}
            className={
              part.highlight
                ? "font-medium text-neutral-900 dark:text-white"
                : ""
            }
          >
            {part.text}
          </span>
        ))}
      </p>
      <p>
        {about.paragraph2.map((part, i) => (
          <span
            key={i}
            className={
              part.highlight
                ? "font-medium text-neutral-900 dark:text-white"
                : ""
            }
          >
            {part.text}
          </span>
        ))}
      </p>
    </section>
  );
}
