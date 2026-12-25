import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
}

export function PageBanner({
  eyebrow,
  title,
  description,
  breadcrumb,
}: PageBannerProps) {
  return (
    <section className="border-b border-white/10 bg-navy py-12 text-white sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <div className="flex items-center gap-1.5 text-xs text-white/60">
          <Link href="/" className="hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-brass">{breadcrumb}</span>
        </div>

        <p className="mt-4 text-xs font-semibold tracking-[0.18em] text-brass uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-2 max-w-3xl font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
          {description}
        </p>
      </div>
    </section>
  );
}
