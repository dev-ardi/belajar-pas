export function HeroAnimatedIllustration() {
  return (
    <svg
      viewBox="0 0 480 410"
      fill="none"
      role="img"
      aria-label="Ilustrasi animasi maskot BelajarPas membaca buku bersama laptop serta kartu Visual, Auditori, dan Kinestetik"
      className="h-auto w-full select-none overflow-visible"
    >
      {/* Soft pastel organic backdrop behind cluster */}
      <path
        d="M96 156C64 156 36 184 36 220C36 254 58 278 86 286C96 322 134 342 184 342H328C374 342 414 314 422 272C434 214 398 164 352 154C334 94 274 62 214 76C166 86 126 118 96 156Z"
        fill="#EEF4FF"
      />
      <ellipse cx="238" cy="346" rx="176" ry="12" fill="#DCE6F7" opacity="0.8" />

      {/* Top-Left Floating Card: VISUAL (Mind-Map) */}
      <g className="hero-svg-part hero-float-a">
        <g transform="translate(88, 42) rotate(-3)">
          <rect x="0" y="5" width="142" height="96" rx="16" fill="#D5E0F2" opacity="0.7" />
          <rect
            x="0"
            y="0"
            width="142"
            height="96"
            rx="16"
            fill="#FFFFFF"
            stroke="#C7D7F5"
            strokeWidth="2"
          />
          <circle cx="18" cy="17" r="3.5" fill="#456DFF" />
          <rect x="26" y="14.5" width="32" height="5" rx="2.5" fill="#456DFF" opacity="0.7" />

          <path
            d="M58 58L88 42M58 58L90 72"
            stroke="#27455C"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <rect x="20" y="42" width="40" height="30" rx="8" fill="#456DFF" />
          <rect x="28" y="52" width="24" height="4" rx="2" fill="#FFFFFF" />
          <rect x="31" y="60" width="16" height="3.5" rx="1.75" fill="#FFFFFF" opacity="0.8" />

          <rect
            x="86"
            y="30"
            width="40"
            height="22"
            rx="6"
            fill="#F3EBFF"
            stroke="#9D62FF"
            strokeWidth="1.6"
          />
          <rect x="94" y="39" width="24" height="4.5" rx="2.25" fill="#9D62FF" />

          <rect
            x="88"
            y="61"
            width="38"
            height="22"
            rx="6"
            fill="#E9FAF0"
            stroke="#29CC57"
            strokeWidth="1.6"
          />
          <path
            d="M101 72L105 76L113 68"
            stroke="#29CC57"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {/* Top-Right Floating Card: KINESTHETIC (Tactile Blocks) */}
      <g className="hero-svg-part hero-float-b">
        <g transform="translate(292, 62) rotate(4)">
          <rect x="0" y="5" width="136" height="96" rx="16" fill="#EADAC8" opacity="0.65" />
          <rect
            x="0"
            y="0"
            width="136"
            height="96"
            rx="16"
            fill="#FFFFFF"
            stroke="#FAD6AE"
            strokeWidth="2"
          />
          <circle cx="18" cy="17" r="3.5" fill="#FFA95A" />
          <rect x="26" y="14.5" width="40" height="5" rx="2.5" fill="#E68A2E" opacity="0.8" />

          <rect x="18" y="48" width="30" height="32" rx="7" fill="#456DFF" />
          <circle cx="33" cy="64" r="5" fill="#FFFFFF" />

          <rect x="53" y="38" width="30" height="42" rx="7" fill="#FFA95A" />
          <path d="M62 59H74M68 53V65" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />

          <rect x="88" y="54" width="28" height="26" rx="7" fill="#29CC57" />
          <circle cx="102" cy="67" r="4" fill="#FFFFFF" />
        </g>
      </g>

      {/* Mid-Left Floating Card: AUDITORY (Animated Soundwaves) */}
      <g className="hero-svg-part hero-float-b-delayed">
        <g transform="translate(46, 198) rotate(2.5)">
          <rect x="0" y="5" width="134" height="86" rx="16" fill="#DDD2F5" opacity="0.7" />
          <rect
            x="0"
            y="0"
            width="134"
            height="86"
            rx="16"
            fill="#FFFFFF"
            stroke="#D6C2FF"
            strokeWidth="2"
          />
          <circle cx="18" cy="16" r="3.5" fill="#9D62FF" />
          <rect x="26" y="13.5" width="36" height="5" rx="2.5" fill="#9D62FF" opacity="0.75" />

          <rect
            x="20"
            y="44"
            width="7.5"
            height="22"
            rx="3.75"
            fill="#B689FF"
            className="hero-svg-part hero-bar-1"
          />
          <rect
            x="33"
            y="34"
            width="7.5"
            height="38"
            rx="3.75"
            fill="#9D62FF"
            className="hero-svg-part hero-bar-2"
          />
          <rect
            x="46"
            y="38"
            width="7.5"
            height="30"
            rx="3.75"
            fill="#456DFF"
            className="hero-svg-part hero-bar-3"
          />
          <rect
            x="59"
            y="30"
            width="7.5"
            height="44"
            rx="3.75"
            fill="#27455C"
            className="hero-svg-part hero-bar-4"
          />
          <rect
            x="72"
            y="40"
            width="7.5"
            height="26"
            rx="3.75"
            fill="#9D62FF"
            className="hero-svg-part hero-bar-2"
          />

          <path
            d="M90 42C97 48 97 58 90 64"
            stroke="#9D62FF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M99 36C109 44 109 62 99 70"
            stroke="#B689FF"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      </g>

      {/* Left Book Stack resting on desk */}
      <g transform="translate(88, 300)">
        {/* Top blue book */}
        <rect x="6" y="0" width="84" height="16" rx="4" fill="#456DFF" />
        <rect x="14" y="4" width="54" height="3" rx="1.5" fill="#FFFFFF" opacity="0.6" />
        <rect x="76" y="2" width="12" height="12" rx="2" fill="#EEF4FF" />
        {/* Bottom warm orange book */}
        <rect x="0" y="18" width="94" height="20" rx="4" fill="#FFA95A" />
        <rect x="10" y="24" width="60" height="4" rx="2" fill="#FFFFFF" opacity="0.7" />
        <rect x="80" y="21" width="12" height="14" rx="2" fill="#FFF7ED" />
      </g>

      {/* Centerpiece: Friendly BelajarPas Mascot reading open blue book */}
      <g className="hero-svg-part hero-float-center">
        <g transform="translate(154, 156)">
          {/* Soft cushion beneath mascot */}
          <ellipse cx="86" cy="176" rx="58" ry="14" fill="#DCE6F7" />

          {/* Ear tufts */}
          <path
            d="M44 30L34 10L62 22Z"
            fill="#27455C"
            stroke="#27455C"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <path
            d="M128 30L138 10L110 22Z"
            fill="#27455C"
            stroke="#27455C"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <circle cx="86" cy="18" r="8" fill="#E68A2E" />

          {/* Main rounded owl body */}
          <rect x="24" y="24" width="124" height="140" rx="46" fill="#27455C" />

          {/* Side flippers holding book */}
          <ellipse cx="22" cy="88" rx="12" ry="18" transform="rotate(-14 22 88)" fill="#27455C" />
          <ellipse cx="150" cy="88" rx="12" ry="18" transform="rotate(14 150 88)" fill="#27455C" />

          {/* Expressive eyes */}
          <circle cx="62" cy="68" r="16" fill="#FFFFFF" />
          <circle cx="110" cy="68" r="16" fill="#FFFFFF" />
          <circle cx="64" cy="70" r="8" fill="#141414" />
          <circle cx="112" cy="70" r="8" fill="#141414" />
          <circle cx="67" cy="66" r="2.6" fill="#FFFFFF" />
          <circle cx="115" cy="66" r="2.6" fill="#FFFFFF" />

          {/* Friendly orange beak */}
          <path
            d="M78 82H94L86 95Z"
            fill="#FFA95A"
            stroke="#FFA95A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Open Primary Blue Book in front */}
          <g transform="translate(22, 92)">
            {/* Left cover & page */}
            <path d="M4 12C4 6 9 3 15 5L64 20V82L12 68C7 66 4 62 4 56V12Z" fill="#456DFF" />
            <path d="M12 10L60 23V30L12 17V10Z" fill="#DCE6FF" />
            {/* Right cover & page */}
            <path
              d="M124 12C124 6 119 3 113 5L64 20V82L116 68C121 66 124 62 124 56V12Z"
              fill="#355BE8"
            />
            <path d="M116 10L68 23V30L116 17V10Z" fill="#EEF4FF" />
            {/* Center book spine highlight */}
            <line x1="64" y1="20" x2="64" y2="82" stroke="#27455C" strokeWidth="2" opacity="0.25" />
            {/* Mini BelajarPas white icon badge on right cover */}
            <rect x="84" y="38" width="22" height="22" rx="6" fill="#FFFFFF" />
            <rect x="89" y="44" width="5" height="10" rx="1.5" fill="#27455C" />
            <rect x="96" y="44" width="5" height="10" rx="1.5" fill="#456DFF" />
          </g>
        </g>
      </g>

      {/* Right Sleek Laptop resting on desk */}
      <g transform="translate(296, 266)">
        {/* Screen lid */}
        <path
          d="M20 8C20 3.5 23.5 0 28 0H122C126.5 0 130 3.5 130 8L122 68H12L20 8Z"
          fill="#364153"
        />
        <path d="M25 6H122L116 62H18L25 6Z" fill="#475569" />
        {/* Clean logo dot on laptop back */}
        <circle cx="72" cy="34" r="7" fill="#CBD5E1" opacity="0.75" />
        {/* Laptop base */}
        <rect x="0" y="66" width="126" height="9" rx="4.5" fill="#27455C" />
      </g>
    </svg>
  );
}
