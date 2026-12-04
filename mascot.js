const state={bandColor:"#7C3AED",suit:"ninja"};
    function getDojoByteSVG(pose = 'front', options = {}) {
      const band = options.bandColor || state.bandColor;
      const suit = options.suit || state.suit;

      // Floating binary aura around character
      const binaryAura = pose === 'sleeping'
        ? `
          <text x="76" y="34" fill="#818CF8" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" class="anim-zzz-1">Z</text>
          <text x="86" y="24" fill="#A78BFA" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700" class="anim-zzz-2">z</text>
          <text x="96" y="15" fill="#C4B5FD" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" class="anim-zzz-3">z</text>
        `
        : `
          <text x="12" y="28" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" class="anim-binary">01</text>
          <text x="94" y="26" fill="#A855F7" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" class="anim-binary-delay">10</text>
          <text x="14" y="88" fill="#818CF8" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" class="anim-binary-delay">1</text>
          <text x="98" y="84" fill="#38BDF8" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" class="anim-binary">0</text>
        `;

      // Optional Suit Accessories
      let suitOverlay = '';
      if (suit === 'architect') {
        // Cyber Visor
        suitOverlay = `<rect x="33" y="42" width="54" height="19" rx="9" fill="rgba(56,189,248,0.22)" stroke="#38BDF8" stroke-width="2"/>`;
      } else if (suit === 'scholar') {
        // Smart Logic Glasses
        suitOverlay = `
          <rect x="36" y="43" width="20" height="16" rx="5" fill="none" stroke="#E2E8F0" stroke-width="2.2"/>
          <rect x="64" y="43" width="20" height="16" rx="5" fill="none" stroke="#E2E8F0" stroke-width="2.2"/>
          <line x1="56" y1="50" x2="64" y2="50" stroke="#E2E8F0" stroke-width="2.2"/>
        `;
      }

      // SLEEPING POSE (Curled up horizontally on a soft cyber pillow)
      if (pose === 'sleeping') {
        return `
          <svg viewBox="0 0 120 110" class="w-full h-full overflow-visible">
            ${binaryAura}
            <!-- Soft Shadow / Cushion -->
            <ellipse cx="60" cy="92" rx="44" ry="10" fill="#E2E8F0" opacity="0.7"/>
            <g class="anim-sleep">
              <!-- Curled Ninja Body -->
              <rect x="24" y="50" width="72" height="42" rx="21" fill="#111827" stroke="${band}" stroke-width="3"/>
              <!-- Headband wrapped around sleeping head -->
              <path d="M25 65 Q60 58 95 65 L93 74 Q60 67 27 74 Z" fill="${band}"/>
              <!-- Headband Knot Tails resting -->
              <path d="M93 68 L106 63 L103 71 Z" fill="${band}"/>
              <path d="M93 71 L105 77 L100 81 Z" fill="${band}"/>
              <!-- Face Mask Window -->
              <rect x="34" y="71" width="44" height="16" rx="8" fill="#1E293B"/>
              <!-- Closed Peaceful Eyes -->
              <path d="M42 79 Q47 83 52 79" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round"/>
              <path d="M60 79 Q65 83 70 79" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round"/>
            </g>
          </svg>
        `;
      }

      // Shift angle slightly for 3/4 study and navigating views
      const bodyShiftX = pose === 'study' ? -3 : pose === 'navigating' ? 3 : 0;
      const animClass = pose === 'happy' ? 'anim-happy' : 'anim-float';

      // Eyes & Expressions per Pose
      let eyesSVG = '';
      if (pose === 'happy') {
        eyesSVG = `
          <path d="M41 53 Q47 46 53 53" fill="none" stroke="#38BDF8" stroke-width="3.2" stroke-linecap="round" class="cyan-glow"/>
          <path d="M67 53 Q73 46 79 53" fill="none" stroke="#38BDF8" stroke-width="3.2" stroke-linecap="round" class="cyan-glow"/>
          <path d="M55 58 Q60 63 65 58" fill="none" stroke="#38BDF8" stroke-width="2.2" stroke-linecap="round"/>
        `;
      } else if (pose === 'thinking') {
        eyesSVG = `
          <circle cx="47" cy="51" r="4.2" fill="#38BDF8" class="cyan-glow"/>
          <ellipse cx="73" cy="52" rx="4.5" ry="3.2" fill="#38BDF8" class="cyan-glow"/>
          <line x1="67" y1="45" x2="79" y2="47" stroke="#A78BFA" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="60" cy="60" r="2" fill="#38BDF8"/>
        `;
      } else if (pose === 'navigating') {
        eyesSVG = `
          <circle cx="49" cy="51" r="4.5" fill="#38BDF8" class="cyan-glow"/>
          <circle cx="75" cy="51" r="4.5" fill="#38BDF8" class="cyan-glow"/>
          <path d="M57 59 Q62 63 67 59" fill="none" stroke="#38BDF8" stroke-width="2.2" stroke-linecap="round"/>
        `;
      } else {
        // Default Friendly Eyes (Front & 3/4 Study)
        eyesSVG = `
          <circle cx="${47 + bodyShiftX}" cy="51" r="4.5" fill="#38BDF8" class="cyan-glow"/>
          <circle cx="${73 + bodyShiftX}" cy="51" r="4.5" fill="#38BDF8" class="cyan-glow"/>
          <circle cx="${48.5 + bodyShiftX}" cy="49.5" r="1.4" fill="#FFFFFF"/>
          <circle cx="${74.5 + bodyShiftX}" cy="49.5" r="1.4" fill="#FFFFFF"/>
        `;
      }

      // Arms & Props per Pose
      let armsAndPropsSVG = '';
      if (pose === 'front') {
        armsAndPropsSVG = `
          <!-- Left Stylus / Wand -->
          <rect x="19" y="65" width="12" height="18" rx="6" fill="#111827" stroke="${band}" stroke-width="2.5"/>
          <!-- Right Waving Hand -->
          <rect x="89" y="54" width="12" height="18" rx="6" transform="rotate(-25 95 63)" fill="#111827" stroke="${band}" stroke-width="2.5"/>
        `;
      } else if (pose === 'study') {
        armsAndPropsSVG = `
          <!-- Holding Glowing Informatics Tablet -->
          <rect x="64" y="66" width="28" height="20" rx="4" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
          <line x1="69" y1="72" x2="84" y2="72" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/>
          <line x1="69" y1="78" x2="79" y2="78" stroke="#A855F7" stroke-width="2" stroke-linecap="round"/>
          <rect x="22" y="67" width="11" height="16" rx="5.5" fill="#111827" stroke="${band}" stroke-width="2.5"/>
        `;
      } else if (pose === 'happy') {
        armsAndPropsSVG = `
          <!-- Raised Celebratory Arms -->
          <rect x="18" y="48" width="12" height="18" rx="6" transform="rotate(-35 24 57)" fill="#111827" stroke="${band}" stroke-width="2.5"/>
          <rect x="90" y="48" width="12" height="18" rx="6" transform="rotate(35 96 57)" fill="#111827" stroke="${band}" stroke-width="2.5"/>
          <!-- Sparkles -->
          <path d="M22 30 L24 35 L29 37 L24 39 L22 44 L20 39 L15 37 L20 35 Z" fill="#FACC15"/>
          <path d="M98 30 L100 34 L104 36 L100 38 L98 42 L96 38 L92 36 L96 34 Z" fill="#38BDF8"/>
        `;
      } else if (pose === 'thinking') {
        armsAndPropsSVG = `
          <!-- Question Mark Floating -->
          <text x="86" y="28" fill="#A855F7" font-family="Inter, sans-serif" font-size="16" font-weight="800">?</text>
          <rect x="22" y="67" width="11" height="16" rx="5.5" fill="#111827" stroke="${band}" stroke-width="2.5"/>
          <!-- Hand on chin -->
          <circle cx="66" cy="68" r="6" fill="#111827" stroke="${band}" stroke-width="2.5"/>
        `;
      } else if (pose === 'navigating') {
        armsAndPropsSVG = `
          <!-- Pointing Arm + Glowing Cursor Arrow -->
          <rect x="14" y="60" width="18" height="11" rx="5.5" fill="#111827" stroke="${band}" stroke-width="2.5"/>
          <polygon points="8,56 17,64 11,66 13,72 10,73 8,67 4,70" fill="#38BDF8" class="cyan-glow"/>
          <rect x="89" y="67" width="11" height="16" rx="5.5" fill="#111827" stroke="${band}" stroke-width="2.5"/>
        `;
      }

      return `
        <svg viewBox="0 0 120 115" class="w-full h-full overflow-visible">
          ${binaryAura}
          <g class="${animClass}">
            <!-- Ground Shadow -->
            <ellipse cx="60" cy="105" rx="28" ry="5" fill="#CBD5E1" opacity="0.55"/>

            <!-- Little Ninja Feet -->
            <ellipse cx="47" cy="96" rx="9" ry="5.5" fill="#111827" stroke="${band}" stroke-width="2.2"/>
            <ellipse cx="73" cy="96" rx="9" ry="5.5" fill="#111827" stroke="${band}" stroke-width="2.2"/>

            <!-- Main Rounded Ninja Capsule Body (Simple & Iconic like RevisionDojo) -->
            <rect x="28" y="22" width="64" height="72" rx="32" fill="#111827" stroke="${band}" stroke-width="3.2"/>

            <!-- Subtle Binary Chest Print -->
            <text x="60" y="82" text-anchor="middle" fill="${band}" opacity="0.65" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700">0101</text>

            <!-- Ninja Headband -->
            <path d="M27 37 Q60 32 93 37 L92 46 Q60 41 28 46 Z" fill="${band}"/>
            <!-- Headband Flowing Tails -->
            <path d="M92 40 L107 34 L103 43 Z" fill="${band}"/>
            <path d="M92 43 L106 50 L100 54 Z" fill="${band}"/>

            <!-- Face Visor Opening -->
            <rect x="${36 + bodyShiftX}" y="44" width="48" height="20" rx="10" fill="#0F172A"/>

            <!-- Eyes -->
            ${eyesSVG}

            <!-- Optional Suit Overlay -->
            ${suitOverlay}

            <!-- Arms & Props -->
            ${armsAndPropsSVG}
          </g>
        </svg>
      `;
    }
