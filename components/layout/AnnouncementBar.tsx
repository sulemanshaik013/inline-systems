import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AnnouncementBar() {
  return (
    <div className="bg-teal-950 text-white">
      <div className="container-page flex h-9 items-center justify-center gap-2 text-[0.72rem] sm:text-[0.76rem]">
        <span className="hidden h-1 w-1 rounded-full bg-teal-200 sm:block" aria-hidden="true" />
        <span className="truncate text-white/70 sm:hidden">24x7 NOC coverage</span>
        <span className="hidden truncate text-white/70 sm:inline">
          24x7 NOC coverage for hybrid and multi-cloud environments
        </span>
        <Link
          href="/how-we-do-it/managed-services/"
          className="inline-flex shrink-0 items-center gap-1 font-medium text-teal-200 transition-colors hover:text-white"
        >
          Explore managed services
          <ArrowRight aria-hidden="true" className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
}
