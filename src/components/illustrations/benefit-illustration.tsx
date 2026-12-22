interface BenefitCardIconProps {
  variant: "preference" | "categories" | "tips" | "exploration";
}

export function BenefitCardIcon({ variant }: BenefitCardIconProps) {
  if (variant === "preference") {
    return (
      <div className="flex size-20 shrink-0 items-center justify-center rounded-[18px] bg-[#EEF4FF] sm:size-24">
        <svg width="68" height="68" viewBox="0 0 68 68" fill="none" aria-hidden="true">
          {/* Small orange accent strokes top-right */}
          <path
            d="M52 13L54 8M56 17L61 14M57 22L62 21"
            stroke="#E68A2E"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Mini quiz window */}
          <rect
            x="9"
            y="18"
            width="44"
            height="34"
            rx="8"
            fill="#FFFFFF"
            stroke="#CBD7EE"
            strokeWidth="2"
          />
          {/* Navy browser bar */}
          <path
            d="M9 26C9 21.5817 12.5817 18 17 18H45C49.4183 18 53 21.5817 53 26V28H9V26Z"
            fill="#27455C"
          />
          <circle cx="16" cy="23" r="2" fill="#EF4444" />
          <circle cx="22" cy="23" r="2" fill="#FFA95A" />
          <circle cx="28" cy="23" r="2" fill="#29CC57" />

          {/* Clean quiz bars inside window */}
          <rect x="16" y="34" width="22" height="4" rx="2" fill="#C4D4F6" />
          <rect x="16" y="42" width="16" height="4" rx="2" fill="#DCE6F9" />

          {/* Green checkmark circle overlapping bottom-right */}
          <circle cx="48" cy="46" r="11" fill="#29CC57" stroke="#27455C" strokeWidth="2.2" />
          <path
            d="M43.5 46L46.7 49.2L53 42.8"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  if (variant === "categories") {
    return (
      <div className="flex size-20 shrink-0 items-center justify-center rounded-[18px] bg-[#F3EEFF] sm:size-24">
        <svg width="68" height="68" viewBox="0 0 68 68" fill="none" aria-hidden="true">
          {/* Chart frame */}
          <rect
            x="10"
            y="18"
            width="44"
            height="36"
            rx="9"
            fill="#FFFFFF"
            stroke="#8B7CF6"
            strokeWidth="2.2"
          />

          {/* 3 ascending blue bars */}
          <rect x="18" y="38" width="6.5" height="10" rx="2.5" fill="#456DFF" />
          <rect x="28" y="32" width="6.5" height="16" rx="2.5" fill="#456DFF" />
          <rect x="38" y="27" width="6.5" height="21" rx="2.5" fill="#456DFF" />

          {/* Overlapping multicolor pie chart top-right */}
          <circle cx="48" cy="24" r="12" fill="#FFA95A" />
          <path d="M48 24V12A12 12 0 0 1 59.5 27.5Z" fill="#27455C" />
          <path d="M48 24L59.5 27.5A12 12 0 0 1 48 36Z" fill="#60A5FA" />
        </svg>
      </div>
    );
  }

  if (variant === "tips") {
    return (
      <div className="flex size-20 shrink-0 items-center justify-center rounded-[18px] bg-[#FFF4E8] sm:size-24">
        <svg width="68" height="68" viewBox="0 0 68 68" fill="none" aria-hidden="true">
          {/* Soft rays around lightbulb */}
          <path
            d="M34 6V10M21 11L24 14M47 11L44 14M17 22H21M47 22H51"
            stroke="#E68A2E"
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Lightbulb */}
          <path
            d="M25 22C25 17.0294 29.0294 13 34 13C38.9706 13 43 17.0294 43 22C43 25.3 41.2 28.2 38.6 29.7C37.8 30.2 37.3 31 37.3 31.9V34H30.7V31.9C30.7 31 30.2 30.2 29.4 29.7C26.8 28.2 25 25.3 25 22Z"
            fill="#FFA95A"
            stroke="#27455C"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M31 24C31 21.5 32.5 20 34 20C35.5 20 37 21.5 37 24"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <rect x="30.5" y="34" width="7" height="4.5" rx="2" fill="#27455C" />

          {/* Open book beneath lightbulb */}
          <path
            d="M12 45C17 42 26 42 34 46C42 42 51 42 56 45L54 57C47 54 40 54 34 57C28 54 21 54 14 57L12 45Z"
            fill="#456DFF"
            stroke="#27455C"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M15 44C20 41.5 27 41.8 34 45.5C41 41.8 48 41.5 53 44L52 53C46 50.5 40 50.8 34 54C28 50.8 22 50.5 16 53L15 44Z"
            fill="#FFFFFF"
          />
          <line x1="34" y1="45.5" x2="34" y2="55" stroke="#27455C" strokeWidth="1.8" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex size-20 shrink-0 items-center justify-center rounded-[18px] bg-[#EBF9F1] sm:size-24">
      <svg width="68" height="68" viewBox="0 0 68 68" fill="none" aria-hidden="true">
        {/* Green sprout growing from top of books */}
        <path d="M34 34V21" stroke="#27455C" strokeWidth="2.4" strokeLinecap="round" />
        <path
          d="M34 25C25 25 20 20 20 13C27 13 33 17 34 25Z"
          fill="#29CC57"
          stroke="#27455C"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M34 25C43 25 48 20 48 13C41 13 35 17 34 25Z"
          fill="#29CC57"
          stroke="#27455C"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />

        {/* Top blue book */}
        <rect
          x="16"
          y="34"
          width="36"
          height="11"
          rx="4"
          fill="#456DFF"
          stroke="#27455C"
          strokeWidth="2.1"
        />
        <rect x="20" y="37.5" width="26" height="4" rx="2" fill="#FFFFFF" />

        {/* Bottom warm orange book */}
        <rect
          x="13"
          y="46"
          width="42"
          height="12"
          rx="4"
          fill="#FFA95A"
          stroke="#27455C"
          strokeWidth="2.1"
        />
        <rect x="18" y="49.8" width="30" height="4.4" rx="2" fill="#FFFFFF" />
      </svg>
    </div>
  );
}
