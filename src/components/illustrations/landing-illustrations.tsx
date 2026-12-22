import type { LearningStyle } from "@/types/quiz";

interface LearningStyleIllustrationProps {
  style: LearningStyle | "combined";
  className?: string;
}

export function LearningStyleIllustration({
  style,
  className = "h-auto w-full",
}: LearningStyleIllustrationProps) {
  if (style === "visual") {
    return (
      <svg
        viewBox="0 0 320 220"
        fill="none"
        role="img"
        aria-label="Ilustrasi gaya belajar Visual dengan diagram alur dan pemetaan warna"
        className={className}
      >
        <rect
          x="4"
          y="4"
          width="312"
          height="212"
          rx="16"
          fill="#F5F7FA"
          stroke="#E3E8EF"
          strokeWidth="1.5"
        />
        {/* Canvas board */}
        <rect
          x="28"
          y="24"
          width="264"
          height="172"
          rx="12"
          fill="#FFFFFF"
          stroke="#E3E8EF"
          strokeWidth="1.5"
        />
        {/* Connectors */}
        <path
          d="M116 110 C142 110, 144 68, 174 68"
          stroke="#456DFF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path d="M116 110 L174 110" stroke="#27455C" strokeWidth="2.5" strokeLinecap="round" />
        <path
          d="M116 110 C142 110, 144 152, 174 152"
          stroke="#9D62FF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Core node */}
        <rect x="46" y="84" width="70" height="52" rx="10" fill="#27455C" />
        <circle cx="66" cy="104" r="6" fill="#FFA95A" />
        <rect x="78" y="100" width="26" height="6" rx="3" fill="#FFFFFF" />
        <rect x="60" y="118" width="42" height="5" rx="2.5" fill="#FFFFFF" opacity="0.6" />
        {/* Branch nodes */}
        <rect
          x="174"
          y="50"
          width="96"
          height="34"
          rx="8"
          fill="#EEF2FF"
          stroke="#456DFF"
          strokeWidth="1.5"
        />
        <rect x="188" y="64" width="48" height="6" rx="3" fill="#456DFF" />
        <circle cx="252" cy="67" r="6" fill="#456DFF" />

        <rect
          x="174"
          y="93"
          width="96"
          height="34"
          rx="8"
          fill="#F5F7FA"
          stroke="#27455C"
          strokeWidth="1.5"
        />
        <rect x="188" y="107" width="54" height="6" rx="3" fill="#27455C" />
        <circle cx="252" cy="110" r="6" fill="#29CC57" />

        <rect
          x="174"
          y="136"
          width="96"
          height="34"
          rx="8"
          fill="#F3EBFF"
          stroke="#9D62FF"
          strokeWidth="1.5"
        />
        <rect x="188" y="150" width="44" height="6" rx="3" fill="#9D62FF" />
        <circle cx="252" cy="153" r="6" fill="#9D62FF" />
      </svg>
    );
  }

  if (style === "auditory") {
    return (
      <svg
        viewBox="0 0 320 220"
        fill="none"
        role="img"
        aria-label="Ilustrasi gaya belajar Auditori dengan gelombang suara dan dialog aktif"
        className={className}
      >
        <rect
          x="4"
          y="4"
          width="312"
          height="212"
          rx="16"
          fill="#F5F7FA"
          stroke="#E3E8EF"
          strokeWidth="1.5"
        />
        {/* Acoustic concentric rings */}
        <circle cx="116" cy="110" r="66" fill="#F3EBFF" />
        <circle cx="116" cy="110" r="46" fill="#FFFFFF" stroke="#9D62FF" strokeWidth="1.5" />
        {/* Waveform bars inside circle */}
        <rect x="92" y="100" width="7" height="20" rx="3.5" fill="#B689FF" />
        <rect x="104" y="88" width="7" height="44" rx="3.5" fill="#9D62FF" />
        <rect x="116" y="80" width="7" height="60" rx="3.5" fill="#27455C" />
        <rect x="128" y="92" width="7" height="36" rx="3.5" fill="#456DFF" />
        <rect x="140" y="102" width="7" height="16" rx="3.5" fill="#FFA95A" />

        {/* Dialogue cards */}
        <rect
          x="192"
          y="44"
          width="96"
          height="52"
          rx="12"
          fill="#FFFFFF"
          stroke="#456DFF"
          strokeWidth="1.5"
        />
        <rect x="206" y="60" width="56" height="6" rx="3" fill="#27455C" />
        <rect x="206" y="74" width="38" height="6" rx="3" fill="#456DFF" />

        <rect x="180" y="114" width="108" height="58" rx="12" fill="#27455C" />
        <rect x="196" y="132" width="68" height="6" rx="3" fill="#FFFFFF" />
        <rect x="196" y="146" width="46" height="6" rx="3" fill="#B689FF" />
        <circle cx="268" cy="143" r="6" fill="#29CC57" />
      </svg>
    );
  }

  if (style === "kinesthetic") {
    return (
      <svg
        viewBox="0 0 320 220"
        fill="none"
        role="img"
        aria-label="Ilustrasi gaya belajar Kinestetik dengan eksperimen blok dan simulasi langsung"
        className={className}
      >
        <rect
          x="4"
          y="4"
          width="312"
          height="212"
          rx="16"
          fill="#F5F7FA"
          stroke="#E3E8EF"
          strokeWidth="1.5"
        />
        {/* Workbench card */}
        <rect
          x="30"
          y="30"
          width="260"
          height="160"
          rx="12"
          fill="#FFFFFF"
          stroke="#E3E8EF"
          strokeWidth="1.5"
        />
        {/* Baseline track */}
        <line
          x1="54"
          y1="158"
          x2="266"
          y2="158"
          stroke="#27455C"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* Modular hands-on blocks */}
        <rect x="64" y="106" width="52" height="52" rx="10" fill="#456DFF" />
        <circle cx="90" cy="132" r="10" fill="#FFFFFF" opacity="0.9" />

        <rect x="128" y="78" width="56" height="80" rx="10" fill="#FFA95A" />
        <path
          d="M144 118H168M156 106V130"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        <rect x="196" y="116" width="56" height="42" rx="10" fill="#29CC57" />
        <path
          d="M214 137L221 144L236 129"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Floating step block dropping into place */}
        <rect
          x="196"
          y="54"
          width="56"
          height="40"
          rx="10"
          fill="#F3EBFF"
          stroke="#9D62FF"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <path
          d="M224 98V110M219 105L224 110L229 105"
          stroke="#9D62FF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 220"
      fill="none"
      role="img"
      aria-label="Ilustrasi profil kombinasi seimbang Visual, Auditori, dan Kinestetik"
      className={className}
    >
      <rect
        x="4"
        y="4"
        width="312"
        height="212"
        rx="16"
        fill="#F5F7FA"
        stroke="#E3E8EF"
        strokeWidth="1.5"
      />
      {/* Balanced triad ring */}
      <circle cx="160" cy="112" r="64" stroke="#DCE2EA" strokeWidth="2" strokeDasharray="6 6" />
      <polygon
        points="160,48 104,146 216,146"
        fill="#FFFFFF"
        stroke="#27455C"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Center hub */}
      <circle cx="160" cy="112" r="18" fill="#27455C" />
      <circle cx="160" cy="112" r="7" fill="#29CC57" />

      {/* Visual vertex */}
      <circle cx="160" cy="48" r="20" fill="#456DFF" />
      <rect x="151" y="42" width="18" height="12" rx="3" fill="#FFFFFF" />

      {/* Auditory vertex */}
      <circle cx="104" cy="146" r="20" fill="#9D62FF" />
      <rect x="96" y="142" width="4" height="8" rx="2" fill="#FFFFFF" />
      <rect x="102" y="137" width="4" height="18" rx="2" fill="#FFFFFF" />
      <rect x="108" y="141" width="4" height="10" rx="2" fill="#FFFFFF" />

      {/* Kinesthetic vertex */}
      <circle cx="216" cy="146" r="20" fill="#FFA95A" />
      <path d="M210 146H222M216 140V152" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
