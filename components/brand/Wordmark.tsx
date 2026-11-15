import Image from "next/image";
import Link from "next/link";

type WordmarkProps = {
  tone?: "dark" | "light";
  className?: string;
};

export function Wordmark({ tone = "dark", className = "" }: WordmarkProps) {
  return (
    <Link href="/" aria-label="Inline Systems — home" className={`inline-flex items-center ${className}`}>
      <Image
        src={tone === "light" ? "/brand/inline-systems-logo-light.png" : "/brand/inline-systems-logo.png"}
        alt=""
        width={934}
        height={321}
        className={tone === "light" ? "h-11 w-auto sm:h-12" : "h-9 w-auto sm:h-10"}
      />
    </Link>
  );
}
