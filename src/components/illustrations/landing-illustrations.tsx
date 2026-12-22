import type { LearningStyle } from "@/types/quiz";

export function HeroLearningIllustration() {
  return (
    <svg
      viewBox="0 0 520 420"
      fill="none"
      role="img"
      aria-label="Ilustrasi eksplorasi tiga pendekatan belajar: diagram visual, gelombang suara auditori, dan blok praktik kinestetik"
      className="h-auto w-full"
    >
      {/* Clean geometric canvas frame */}
      <rect
        x="12"
        y="16"
        width="496"
        height="388"
        rx="22"
        fill="#F5F7FA"
        stroke="#E3E8EF"
        strokeWidth="1.5"
      />

      {/* Subtle architectural grid lines */}
      <path
        d="M12 110H508M12 210H508M12 310H508"
        stroke="#E3E8EF"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <path
        d="M136 16V404M260 16V404M384 16V404"
        stroke="#E3E8EF"
        strokeWidth="1"
        strokeDasharray="4 6"
      />

      {/* Connecting flow arcs between modules */}
      <path
        d="M214 134 C252 134, 258 176, 294 176"
        stroke="#456DFF"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M204 282 C250 282, 260 226, 294 226"
        stroke="#9D62FF"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="294" cy="176" r="4.5" fill="#456DFF" />
      <circle cx="294" cy="226" r="4.5" fill="#9D62FF" />

      {/* Module 1: Visual Mind-Map Card (top-left) */}
      <g transform="translate(38, 46)">
        <rect width="180" height="148" rx="14" fill="#FFFFFF" stroke="#E3E8EF" strokeWidth="1.5" />
        <rect x="14" y="14" width="66" height="20" rx="10" fill="#EEF2FF" />
        <circle cx="26" cy="24" r="4" fill="#456DFF" />
        <rect x="35" y="21" width="34" height="6" rx="3" fill="#456DFF" />

        {/* Mind map nodes */}
        <line x1="66" y1="88" x2="122" y2="62" stroke="#27455C" strokeWidth="2" />
        <line x1="66" y1="88" x2="128" y2="112" stroke="#27455C" strokeWidth="2" />
        <line x1="66" y1="88" x2="36" y2="118" stroke="#B689FF" strokeWidth="2" />

        <rect x="44" y="72" width="44" height="32" rx="8" fill="#456DFF" />
        <rect x="54" y="84" width="24" height="4" rx="2" fill="#FFFFFF" />
        <rect x="58" y="92" width="16" height="3.5" rx="1.75" fill="#FFFFFF" opacity="0.75" />

        <rect
          x="114"
          y="48"
          width="46"
          height="28"
          rx="7"
          fill="#F3EBFF"
          stroke="#9D62FF"
          strokeWidth="1.5"
        />
        <rect x="124" y="59" width="26" height="5" rx="2.5" fill="#9D62FF" />

        <rect
          x="118"
          y="98"
          width="44"
          height="28"
          rx="7"
          fill="#FFF4E8"
          stroke="#FFA95A"
          strokeWidth="1.5"
        />
        <rect x="128" y="109" width="24" height="5" rx="2.5" fill="#FFA95A" />

        <circle cx="34" cy="118" r="10" fill="#E9FAF0" stroke="#29CC57" strokeWidth="1.5" />
        <path
          d="M30 118L33 121L38.5 115"
          stroke="#29CC57"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Module 2: Auditory Soundwave Card (bottom-left) */}
      <g transform="translate(38, 224)">
        <rect width="174" height="142" rx="14" fill="#FFFFFF" stroke="#E3E8EF" strokeWidth="1.5" />
        <rect x="14" y="14" width="72" height="20" rx="10" fill="#F3EBFF" />
        <circle cx="26" cy="24" r="4" fill="#9D62FF" />
        <rect x="35" y="21" width="40" height="6" rx="3" fill="#9D62FF" />

        {/* Equalizer waveform bars */}
        <rect x="24" y="76" width="8" height="28" rx="4" fill="#B689FF" />
        <rect x="38" y="60" width="8" height="60" rx="4" fill="#9D62FF" />
        <rect x="52" y="70" width="8" height="40" rx="4" fill="#456DFF" />
        <rect x="66" y="52" width="8" height="76" rx="4" fill="#27455C" />
        <rect x="80" y="66" width="8" height="48" rx="4" fill="#456DFF" />
        <rect x="94" y="58" width="8" height="64" rx="4" fill="#9D62FF" />
        <rect x="108" y="74" width="8" height="32" rx="4" fill="#FFA95A" />

        {/* Acoustic arc icon */}
        <path
          d="M132 74 C140 82, 140 98, 132 106"
          stroke="#27455C"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M142 66 C154 78, 154 102, 142 114"
          stroke="#9D62FF"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>

      {/* Module 3: Central Profile Insight & Kinesthetic Practice Stack (right) */}
      <g transform="translate(294, 58)">
        <rect width="188" height="304" rx="16" fill="#27455C" />

        {/* Header pill */}
        <rect x="18" y="20" width="102" height="22" rx="11" fill="#FFFFFF" opacity="0.14" />
        <circle cx="30" cy="31" r="4" fill="#29CC57" />
        <rect x="40" y="28" width="66" height="6" rx="3" fill="#FFFFFF" opacity="0.9" />

        {/* Kinesthetic tactile geometric blocks */}
        <g transform="translate(18, 60)">
          <rect width="152" height="106" rx="12" fill="#FFFFFF" />
          <rect x="14" y="14" width="76" height="18" rx="9" fill="#FFF4E8" />
          <circle cx="25" cy="23" r="3.5" fill="#FFA95A" />
          <rect x="34" y="20" width="44" height="5.5" rx="2.75" fill="#D97706" opacity="0.7" />

          {/* Stacked interactive blocks */}
          <rect x="18" y="58" width="38" height="32" rx="7" fill="#456DFF" />
          <rect x="62" y="46" width="38" height="44" rx="7" fill="#FFA95A" />
          <rect x="106" y="64" width="28" height="26" rx="7" fill="#29CC57" />
          <circle cx="37" cy="74" r="5" fill="#FFFFFF" />
          <path d="M74 68H88M81 61V75" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Live score comparison preview bars */}
        <g transform="translate(18, 184)">
          <rect x="0" y="0" width="62" height="7" rx="3.5" fill="#FFFFFF" opacity="0.85" />
          <rect x="0" y="16" width="152" height="10" rx="5" fill="#FFFFFF" opacity="0.16" />
          <rect x="0" y="16" width="122" height="10" rx="5" fill="#456DFF" />

          <rect x="0" y="38" width="52" height="7" rx="3.5" fill="#FFFFFF" opacity="0.75" />
          <rect x="0" y="54" width="152" height="10" rx="5" fill="#FFFFFF" opacity="0.16" />
          <rect x="0" y="54" width="92" height="10" rx="5" fill="#9D62FF" />

          <rect x="0" y="76" width="70" height="7" rx="3.5" fill="#FFFFFF" opacity="0.75" />
          <rect x="0" y="92" width="152" height="10" rx="5" fill="#FFFFFF" opacity="0.16" />
          <rect x="0" y="92" width="106" height="10" rx="5" fill="#FFA95A" />
        </g>
      </g>
    </svg>
  );
}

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
