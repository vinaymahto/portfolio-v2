import { quote } from "@/data/portfolio";

export default function QuoteSection() {
  return (
    <section className="mt-14 mb-6">
      <div className="relative flex items-center overflow-hidden rounded-2xl border border-neutral-200 bg-white px-8 py-10 transition-colors dark:border-neutral-800 dark:bg-neutral-950">
        {/* Giant faint opening quote */}
        <span
          aria-hidden="true"
          className="pointer-events-none select-none font-serif text-[140px] leading-none text-neutral-200 dark:text-neutral-800"
        >
          “
        </span>

        {/* Quote text + author */}
        <div className="-ml-10 flex-1">
          <p className="font-serif text-lg italic leading-relaxed text-neutral-700 dark:text-neutral-300 sm:text-xl">
            “{quote.text}”
          </p>
          <p className="mt-3 text-right font-serif text-sm italic text-neutral-500 dark:text-neutral-400">
            — {quote.author}
          </p>
        </div>
      </div>
    </section>
  );
}
