import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/"
      aria-label="KHA. home"
      className="inline-flex min-h-11 items-center font-heading text-2xl font-bold tracking-tight"
    >
      KHA.
    </Link>
  );
}
