import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
};

export function ArrowLink({ href, children, external = false, className = "" }: ArrowLinkProps) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" className={`link-arrow ${className}`}>
        {children}
        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
      </a>
    );
  }

  return (
    <Link href={href} className={`link-arrow ${className}`}>
      {children}
      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
    </Link>
  );
}
