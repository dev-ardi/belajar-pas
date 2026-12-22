import Link from "next/link";

interface BrandMarkProps {
  inverted?: boolean;
  href?: string;
}

export function BrandMark({ inverted = false, href = "/" }: BrandMarkProps) {
  const content = (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="2" y="2" width="28" height="28" rx="8" fill={inverted ? "#FFFFFF" : "#27455C"} />
        <path
          d="M9 11.5C9 10.6716 9.67157 10 10.5 10H15.5C17.433 10 19 11.567 19 13.5V22C19 20.8954 18.1046 20 17 20H10.5C9.67157 20 9 19.3284 9 18.5V11.5Z"
          fill={inverted ? "#27455C" : "#FFFFFF"}
        />
        <path
          d="M16 13.5C16 11.567 17.567 10 19.5 10H21.5C22.3284 10 23 10.6716 23 11.5V18.5C23 19.3284 22.3284 20 21.5 20H17.5C16.6716 20 16 20.6716 16 21.5V13.5Z"
          fill="#456DFF"
        />
        <circle cx="21.5" cy="8.5" r="2.5" fill="#FFA95A" />
      </svg>
      <span
        translate="no"
        className={`text-lg font-bold tracking-tight ${
          inverted ? "text-white" : "text-brand-navy"
        }`}
      >
        Belajar<span className={inverted ? "text-brand-purple-light" : "text-primary"}>Pas</span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {content}
    </Link>
  );
}
