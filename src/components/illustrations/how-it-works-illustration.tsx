interface HowStepIconProps {
  variant: "quiz" | "identity" | "insight";
}

export function HowStepIcon({ variant }: HowStepIconProps) {
  if (variant === "quiz") {
    return (
      <div className="flex size-16 shrink-0 items-center justify-center rounded-[16px] bg-[#EEF4FF]">
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
          <rect
            x="7"
            y="9"
            width="30"
            height="26"
            rx="7"
            fill="#FFFFFF"
            stroke="#282E3E"
            strokeWidth="2"
          />
          <rect x="13" y="16" width="12" height="4" rx="2" fill="#4255FF" />
          <rect x="13" y="24" width="18" height="4" rx="2" fill="#D9DDE8" />
          <circle cx="32" cy="18" r="5" fill="#29CC57" stroke="#282E3E" strokeWidth="1.8" />
          <path
            d="M29.8 18L31.4 19.6L34.4 16.4"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  if (variant === "identity") {
    return (
      <div className="flex size-16 shrink-0 items-center justify-center rounded-[16px] bg-[#FFF4E8]">
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
          <rect
            x="6"
            y="10"
            width="32"
            height="24"
            rx="7"
            fill="#FFFFFF"
            stroke="#282E3E"
            strokeWidth="2"
          />
          <circle cx="16" cy="20" r="4" fill="#FFA95A" stroke="#282E3E" strokeWidth="1.8" />
          <path
            d="M11 29C11.8 26.2 13.7 25 16 25C18.3 25 20.2 26.2 21 29"
            stroke="#282E3E"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <rect x="24" y="17" width="10" height="3.5" rx="1.75" fill="#4255FF" />
          <rect x="24" y="23" width="8" height="3.5" rx="1.75" fill="#D9DDE8" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex size-16 shrink-0 items-center justify-center rounded-[16px] bg-[#EAF9F0]">
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" aria-hidden="true">
        <rect
          x="7"
          y="9"
          width="30"
          height="26"
          rx="7"
          fill="#FFFFFF"
          stroke="#282E3E"
          strokeWidth="2"
        />
        <rect x="13" y="23" width="4.5" height="7" rx="2" fill="#4255FF" />
        <rect x="20" y="18" width="4.5" height="12" rx="2" fill="#9D62FF" />
        <rect x="27" y="14" width="4.5" height="16" rx="2" fill="#29CC57" />
      </svg>
    </div>
  );
}
