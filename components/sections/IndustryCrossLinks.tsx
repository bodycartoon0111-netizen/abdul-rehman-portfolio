import Link from "next/link";
import { industries } from "@/data/industries";

export default function IndustryCrossLinks({ currentSlug }: { currentSlug: string }) {
  const others = industries.filter((i) => i.slug !== currentSlug);
  if (others.length === 0) return null;
  return (
    <section aria-labelledby="other-industries-heading" className="mt-16">
      <h2
        id="other-industries-heading"
        className="text-2xl font-bold tracking-tight text-neutral-900"
      >
        Other industries
      </h2>
      <div className="mt-6 flex flex-wrap gap-3">
        {others.map((industry) => (
          <Link
            key={industry.slug}
            href={`/industries/${industry.slug}`}
            prefetch={false}
            className="rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-700 transition hover:border-pine hover:bg-pine hover:text-white"
          >
            {industry.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
