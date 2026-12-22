export function ProblemStudentIllustration() {
  return (
    <svg
      viewBox="0 0 360 240"
      fill="none"
      role="img"
      aria-label="Ilustrasi pelajar sedang berpikir di depan laptop dan tumpukan buku mencari cara belajar yang cocok"
      className="h-auto w-full select-none"
    >
      {/* Soft pastel sky-blue backdrop behind student */}
      <ellipse cx="166" cy="154" rx="124" ry="74" fill="#EEF4FF" />

      {/* Question mark thought bubble */}
      <g transform="translate(208, 32)">
        <circle cx="28" cy="28" r="26" fill="#DCE8FA" />
        <circle cx="6" cy="58" r="5" fill="#DCE8FA" />
        <circle cx="-4" cy="68" r="3" fill="#DCE8FA" />
        <text
          x="28"
          y="39"
          textAnchor="middle"
          fill="#27455C"
          fontSize="30"
          fontWeight="800"
          fontFamily="var(--font-open-sans), system-ui, sans-serif"
        >
          ?
        </text>
      </g>

      {/* Floating study checklist pad on right */}
      <g transform="translate(274, 96) rotate(8)">
        <rect x="0" y="4" width="54" height="68" rx="10" fill="#DCE6F7" opacity="0.7" />
        <rect
          x="0"
          y="0"
          width="54"
          height="68"
          rx="10"
          fill="#FFFFFF"
          stroke="#27455C"
          strokeWidth="2"
        />
        {/* Spiral rings */}
        <circle cx="14" cy="0" r="3.5" fill="#FFFFFF" stroke="#27455C" strokeWidth="1.8" />
        <circle cx="27" cy="0" r="3.5" fill="#FFFFFF" stroke="#27455C" strokeWidth="1.8" />
        <circle cx="40" cy="0" r="3.5" fill="#FFFFFF" stroke="#27455C" strokeWidth="1.8" />
        {/* Check rows */}
        <path
          d="M11 20L14 23L19 17"
          stroke="#456DFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="24" y="18" width="20" height="4" rx="2" fill="#27455C" opacity="0.65" />

        <path
          d="M11 36L14 39L19 33"
          stroke="#456DFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="24" y="34" width="20" height="4" rx="2" fill="#27455C" opacity="0.65" />

        <path
          d="M11 52L14 55L19 49"
          stroke="#29CC57"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="24" y="50" width="16" height="4" rx="2" fill="#27455C" opacity="0.65" />
      </g>

      {/* Left Book Stack */}
      <g transform="translate(26, 162)">
        <rect
          x="4"
          y="0"
          width="66"
          height="14"
          rx="4"
          fill="#456DFF"
          stroke="#27455C"
          strokeWidth="1.8"
        />
        <rect x="12" y="4" width="38" height="3" rx="1.5" fill="#FFFFFF" opacity="0.75" />
        <rect
          x="0"
          y="16"
          width="72"
          height="15"
          rx="4"
          fill="#FFA95A"
          stroke="#27455C"
          strokeWidth="1.8"
        />
        <rect x="10" y="21" width="44" height="3" rx="1.5" fill="#FFFFFF" opacity="0.75" />
        <rect
          x="4"
          y="33"
          width="68"
          height="15"
          rx="4"
          fill="#60A5FA"
          stroke="#27455C"
          strokeWidth="1.8"
        />
        <rect x="12" y="38" width="40" height="3" rx="1.5" fill="#FFFFFF" opacity="0.75" />
      </g>

      {/* Student Figure (Friendly clean editorial vector) */}
      <g transform="translate(106, 56)">
        {/* Hair back & top */}
        <path
          d="M24 54C16 40 22 18 42 14C50 6 74 4 86 16C100 18 106 34 98 50L92 64H30L24 54Z"
          fill="#27455C"
        />
        {/* Face */}
        <path
          d="M36 44C36 34 46 28 62 28C78 28 88 38 88 54C88 70 76 82 60 82C46 82 36 72 36 56V44Z"
          fill="#FFE0C8"
          stroke="#27455C"
          strokeWidth="2"
        />
        {/* Left ear */}
        <circle cx="35" cy="56" r="6" fill="#FFE0C8" stroke="#27455C" strokeWidth="2" />
        {/* Hair fringe */}
        <path
          d="M36 44C46 34 62 34 74 40C78 32 86 34 88 44C84 28 66 22 48 26C38 28 34 36 36 44Z"
          fill="#27455C"
        />
        {/* Thoughtful eyebrows & eyes */}
        <path d="M52 46L59 44" stroke="#27455C" strokeWidth="2" strokeLinecap="round" />
        <path d="M69 44L76 46" stroke="#27455C" strokeWidth="2" strokeLinecap="round" />
        <circle cx="56" cy="54" r="2.6" fill="#27455C" />
        <circle cx="72" cy="54" r="2.6" fill="#27455C" />
        {/* Slight thoughtful mouth */}
        <path
          d="M60 67C63 65.5 67 66 69 68"
          stroke="#27455C"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Neck */}
        <rect x="52" y="79" width="16" height="14" rx="4" fill="#FFE0C8" />

        {/* Crisp white shirt shoulders & torso */}
        <path
          d="M18 122C18 102 34 90 60 90C86 90 104 102 108 124L114 154H14L18 122Z"
          fill="#FFFFFF"
          stroke="#27455C"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Shirt collar & navy tie */}
        <path
          d="M46 91L60 106L74 91"
          fill="#F5F7FA"
          stroke="#27455C"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M56 104H64L67 148H53L56 104Z" fill="#27455C" />

        {/* Hand resting chin thoughtfully */}
        <path
          d="M28 154L38 110L50 86C52 80 58 80 58 86L54 114L44 154Z"
          fill="#FFE0C8"
          stroke="#27455C"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M22 154L32 118H50L44 154H22Z"
          fill="#FFFFFF"
          stroke="#27455C"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </g>

      {/* Open Navy Laptop on right side of desk */}
      <g transform="translate(210, 152)">
        <path
          d="M12 6C12 2.5 15 0 18.5 0H92C95.5 0 98 2.5 97 6L89 56H4L12 6Z"
          fill="#475569"
          stroke="#27455C"
          strokeWidth="2"
        />
        <circle cx="51" cy="28" r="5" fill="#CBD5E1" opacity="0.85" />
        <rect x="-12" y="54" width="102" height="7" rx="3.5" fill="#27455C" />
      </g>

      {/* Clean Desk Baseline */}
      <line
        x1="16"
        y1="212"
        x2="344"
        y2="212"
        stroke="#27455C"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface ProblemCardIconProps {
  variant: "book" | "map" | "chart";
}

export function ProblemCardIcon({ variant }: ProblemCardIconProps) {
  if (variant === "book") {
    return (
      <div className="flex size-14 shrink-0 items-center justify-center rounded-[14px] bg-[#FFF3E6] sm:size-16">
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path
            d="M18 6V10M12 8L14 11M24 8L22 11"
            stroke="#E68A2E"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M6 14C6 12.8954 6.89543 12 8 12H15C16.6569 12 18 13.3431 18 15V28C18 26.8954 17.1046 26 16 26H8C6.89543 26 6 25.1046 6 24V14Z"
            fill="#FFFFFF"
            stroke="#27455C"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M30 14C30 12.8954 29.1046 12 28 12H21C19.3431 12 18 13.3431 18 15V28C18 26.8954 18.8954 26 20 26H28C29.1046 26 30 25.1046 30 24V14Z"
            fill="#FFFFFF"
            stroke="#27455C"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    );
  }

  if (variant === "map") {
    return (
      <div className="flex size-14 shrink-0 items-center justify-center rounded-[14px] bg-[#EEF4FF] sm:size-16">
        <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path
            d="M6 13L13 10L23 14L30 11V27L23 30L13 26L6 29V13Z"
            fill="#FFFFFF"
            stroke="#27455C"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M13 10V26M23 14V30" stroke="#27455C" strokeWidth="1.8" />
          <path
            d="M23 5C19.7 5 17 7.7 17 11C17 15.2 23 20.5 23 20.5C23 20.5 29 15.2 29 11C29 7.7 26.3 5 23 5Z"
            fill="#FFA95A"
            stroke="#27455C"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="23" cy="11" r="2.2" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex size-14 shrink-0 items-center justify-center rounded-[14px] bg-[#EAF9F0] sm:size-16">
      <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect
          x="7"
          y="21"
          width="5.5"
          height="9"
          rx="1.5"
          fill="#FFFFFF"
          stroke="#27455C"
          strokeWidth="2"
        />
        <rect
          x="15.2"
          y="16"
          width="5.5"
          height="14"
          rx="1.5"
          fill="#FFFFFF"
          stroke="#27455C"
          strokeWidth="2"
        />
        <rect
          x="23.5"
          y="12"
          width="5.5"
          height="18"
          rx="1.5"
          fill="#FFFFFF"
          stroke="#27455C"
          strokeWidth="2"
        />
        <path d="M6 30H30" stroke="#27455C" strokeWidth="2.2" strokeLinecap="round" />
        <path
          d="M8 16L16 11.5L26 7"
          stroke="#E68A2E"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21.5 6.5L26.8 6.8L25 11.5"
          stroke="#E68A2E"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
