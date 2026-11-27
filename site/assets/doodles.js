/**
 * Hand-drawn style inline SVGs inspired by the reference Instagram videos
 * (ghost with heart balloon, bunny with flowers, Flork + bottle, tissue box,
 * sprout buddy, heart puzzle, chai cups, pi, sunshine, cake, envelope, gift).
 */

export function getDoodleSvg(name) {
  switch (name) {
    case 'ghost':
      return `
        <svg viewBox="0 0 180 150" class="doodle-svg" aria-hidden="true">
          <!-- Heart balloon -->
          <path d="M52 44 C52 34, 66 30, 68 42 C70 30, 84 34, 84 44 C84 56, 68 65, 68 65 C68 65, 52 56, 52 44Z" fill="#ff5b86" stroke="#2b232a" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M68 65 Q70 84 82 96" fill="none" stroke="#2b232a" stroke-width="2" stroke-linecap="round"/>
          <!-- Cute ghost -->
          <path d="M84 128 L84 82 C84 61, 128 61, 128 82 L128 128 Q121 120 114 128 Q106 120 99 128 Q91 120 84 128Z" fill="#ffffff" stroke="#2b232a" stroke-width="2.8" stroke-linejoin="round"/>
          <circle cx="98" cy="88" r="2.8" fill="#2b232a"/>
          <circle cx="114" cy="88" r="2.8" fill="#2b232a"/>
          <ellipse cx="93" cy="94" rx="4.2" ry="2.4" fill="#ffb3c6"/>
          <ellipse cx="119" cy="94" rx="4.2" ry="2.4" fill="#ffb3c6"/>
          <path d="M102 95 Q106 99 110 95" fill="none" stroke="#2b232a" stroke-width="2" stroke-linecap="round"/>
          <path d="M84 96 Q75 94 79 97" fill="none" stroke="#2b232a" stroke-width="2.4" stroke-linecap="round"/>
        </svg>`;

    case 'bunny':
      return `
        <svg viewBox="0 0 180 160" class="doodle-svg" aria-hidden="true">
          <!-- Ears -->
          <ellipse cx="76" cy="44" rx="11" ry="28" transform="rotate(-10 76 44)" fill="#fff" stroke="#2b232a" stroke-width="2.8"/>
          <ellipse cx="76" cy="46" rx="5.5" ry="18" transform="rotate(-10 76 46)" fill="#ffc2d4"/>
          <ellipse cx="106" cy="44" rx="11" ry="28" transform="rotate(10 106 44)" fill="#fff" stroke="#2b232a" stroke-width="2.8"/>
          <ellipse cx="106" cy="46" rx="5.5" ry="18" transform="rotate(10 106 46)" fill="#ffc2d4"/>
          <!-- Head & body -->
          <path d="M64 138 C64 114, 118 114, 118 138" fill="#fff" stroke="#2b232a" stroke-width="2.8" stroke-linecap="round"/>
          <ellipse cx="91" cy="86" rx="31" ry="26" fill="#fff" stroke="#2b232a" stroke-width="2.8"/>
          <circle cx="80" cy="84" r="2.8" fill="#2b232a"/>
          <circle cx="102" cy="84" r="2.8" fill="#2b232a"/>
          <ellipse cx="72" cy="92" rx="5" ry="3" fill="#ffadc4"/>
          <ellipse cx="110" cy="92" rx="5" ry="3" fill="#ffadc4"/>
          <path d="M88 90 L91 93 L94 90" fill="none" stroke="#2b232a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Little flower bouquet -->
          <path d="M114 132 L124 108" stroke="#53a668" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="126" cy="104" r="6" fill="#ff6b96" stroke="#2b232a" stroke-width="2"/>
          <circle cx="126" cy="104" r="2.2" fill="#ffe066"/>
          <circle cx="118" cy="110" r="5" fill="#ffd166" stroke="#2b232a" stroke-width="2"/>
        </svg>`;

    case 'sunshine':
      return `
        <svg viewBox="0 0 140 120" class="doodle-svg" aria-hidden="true">
          <g stroke="#f4a226" stroke-width="3.2" stroke-linecap="round">
            <line x1="70" y1="12" x2="70" y2="24"/>
            <line x1="70" y1="96" x2="70" y2="108"/>
            <line x1="22" y1="60" x2="34" y2="60"/>
            <line x1="106" y1="60" x2="118" y2="60"/>
            <line x1="36" y1="26" x2="45" y2="35"/>
            <line x1="95" y1="85" x2="104" y2="94"/>
            <line x1="104" y1="26" x2="95" y2="35"/>
            <line x1="45" y1="85" x2="36" y2="94"/>
          </g>
          <circle cx="70" cy="60" r="27" fill="#ffe066" stroke="#2b232a" stroke-width="2.8"/>
          <circle cx="61" cy="57" r="2.6" fill="#2b232a"/>
          <circle cx="79" cy="57" r="2.6" fill="#2b232a"/>
          <ellipse cx="55" cy="63" rx="3.5" ry="2" fill="#ff9ebb"/>
          <ellipse cx="85" cy="63" rx="3.5" ry="2" fill="#ff9ebb"/>
          <path d="M64 65 Q70 71 76 65" fill="none" stroke="#2b232a" stroke-width="2.2" stroke-linecap="round"/>
        </svg>`;

    case 'pi':
      return `
        <svg viewBox="0 0 140 120" class="doodle-svg" aria-hidden="true">
          <path d="M35 38 Q70 32 108 38" fill="none" stroke="#2b232a" stroke-width="6" stroke-linecap="round"/>
          <path d="M56 38 Q54 74 47 92" fill="none" stroke="#2b232a" stroke-width="6" stroke-linecap="round"/>
          <path d="M84 38 L84 82 Q84 94 96 90" fill="none" stroke="#2b232a" stroke-width="6" stroke-linecap="round"/>
          <path d="M106 24 C106 18, 114 16, 115 22 C116 16, 124 18, 124 24 C124 30, 115 36, 115 36 C115 36, 106 30, 106 24Z" fill="#ff5b86"/>
        </svg>`;

    case 'chai':
      return `
        <svg viewBox="0 0 160 120" class="doodle-svg" aria-hidden="true">
          <!-- Steam -->
          <path d="M50 32 Q46 24 52 18" fill="none" stroke="#e95d8c" stroke-width="2.2" stroke-linecap="round"/>
          <path d="M105 32 Q109 24 103 18" fill="none" stroke="#e95d8c" stroke-width="2.2" stroke-linecap="round"/>
          <!-- Left cup -->
          <path d="M34 46 L70 46 L65 88 C64 93 40 93 39 88Z" fill="#ffd9a0" stroke="#2b232a" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M70 54 C80 54, 80 74, 68 74" fill="none" stroke="#2b232a" stroke-width="2.6"/>
          <circle cx="47" cy="64" r="2.3" fill="#2b232a"/>
          <circle cx="57" cy="64" r="2.3" fill="#2b232a"/>
          <path d="M49 70 Q52 74 55 70" fill="none" stroke="#2b232a" stroke-width="2" stroke-linecap="round"/>
          <!-- Right cup -->
          <path d="M90 46 L126 46 L121 88 C120 93 96 93 95 88Z" fill="#ffc4d6" stroke="#2b232a" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M90 54 C80 54, 80 74, 92 74" fill="none" stroke="#2b232a" stroke-width="2.6"/>
          <circle cx="103" cy="64" r="2.3" fill="#2b232a"/>
          <circle cx="113" cy="64" r="2.3" fill="#2b232a"/>
          <path d="M105 70 Q108 74 111 70" fill="none" stroke="#2b232a" stroke-width="2" stroke-linecap="round"/>
          <path d="M75 34 C75 29, 81 27, 82 32 C83 27, 89 29, 89 34 C89 39, 82 44, 82 44 C82 44, 75 39, 75 34Z" fill="#ff5b86"/>
        </svg>`;

    case 'tissue':
      return `
        <svg viewBox="0 0 150 120" class="doodle-svg" aria-hidden="true">
          <!-- Tissue puff -->
          <path d="M52 50 C48 28, 66 22, 74 34 C82 22, 102 28, 96 50Z" fill="#ffffff" stroke="#2b232a" stroke-width="2.5" stroke-linejoin="round"/>
          <!-- Box -->
          <rect x="34" y="48" width="82" height="48" rx="10" fill="#fff099" stroke="#2b232a" stroke-width="2.8"/>
          <ellipse cx="75" cy="54" rx="22" ry="5" fill="#ffd9ec" stroke="#2b232a" stroke-width="2"/>
          <circle cx="62" cy="72" r="2.6" fill="#2b232a"/>
          <circle cx="88" cy="72" r="2.6" fill="#2b232a"/>
          <ellipse cx="55" cy="78" rx="4" ry="2.2" fill="#ff9ebb"/>
          <ellipse cx="95" cy="78" rx="4" ry="2.2" fill="#ff9ebb"/>
          <path d="M70 77 Q75 82 80 77" fill="none" stroke="#2b232a" stroke-width="2.2" stroke-linecap="round"/>
        </svg>`;

    case 'sprout':
      return `
        <svg viewBox="0 0 140 120" class="doodle-svg" aria-hidden="true">
          <!-- Sprout leaf -->
          <path d="M70 38 L70 25" stroke="#3c9a55" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M70 28 C58 14, 46 24, 58 32 C64 36, 70 30, 70 28Z" fill="#7ce08a" stroke="#2b232a" stroke-width="2.2"/>
          <path d="M70 28 C82 14, 94 24, 82 32 C76 36, 70 30, 70 28Z" fill="#7ce08a" stroke="#2b232a" stroke-width="2.2"/>
          <!-- Chubby body -->
          <path d="M46 92 C44 54, 52 38, 70 38 C88 38, 96 54, 94 92 C94 100, 46 100, 46 92Z" fill="#ffffff" stroke="#2b232a" stroke-width="2.8"/>
          <circle cx="61" cy="64" r="2.6" fill="#2b232a"/>
          <circle cx="79" cy="64" r="2.6" fill="#2b232a"/>
          <ellipse cx="55" cy="70" rx="4" ry="2.2" fill="#ffadc4"/>
          <ellipse cx="85" cy="70" rx="4" ry="2.2" fill="#ffadc4"/>
          <path d="M66 70 Q70 74 74 70" fill="none" stroke="#2b232a" stroke-width="2" stroke-linecap="round"/>
        </svg>`;

    case 'puzzle':
      return `
        <svg viewBox="0 0 150 120" class="doodle-svg" aria-hidden="true">
          <path d="M36 44 C36 22, 68 20, 75 36 C82 20, 114 22, 114 44 C114 70, 75 98, 75 98 C75 98, 36 70, 36 44Z" fill="#a8e6cf" stroke="#2b232a" stroke-width="2.8" stroke-linejoin="round"/>
          <text x="51" y="61" font-family="Caveat, cursive" font-size="22" font-weight="700" fill="#2b232a">I</text>
          <path d="M68 53 C68 48, 74 47, 75 51 C76 47, 82 48, 82 53 C82 59, 75 64, 75 64 C75 64, 68 59, 68 53Z" fill="#ff4d79"/>
          <text x="89" y="61" font-family="Caveat, cursive" font-size="22" font-weight="700" fill="#2b232a">U</text>
        </svg>`;

    case 'flight':
      return `
        <svg viewBox="0 0 180 120" class="doodle-svg" aria-hidden="true">
          <path d="M26 84 Q90 22 154 78" fill="none" stroke="#e95d8c" stroke-width="2.6" stroke-dasharray="6 6" stroke-linecap="round"/>
          <circle cx="26" cy="84" r="7" fill="#ff5b86" stroke="#2b232a" stroke-width="2.2"/>
          <circle cx="154" cy="78" r="7" fill="#7c5cff" stroke="#2b232a" stroke-width="2.2"/>
          <text x="16" y="106" font-size="12" font-weight="700" fill="#2b232a">JP</text>
          <text x="145" y="102" font-size="12" font-weight="700" fill="#2b232a">IN</text>
          <path d="M84 44 L98 40 L90 52 L88 47Z" fill="#2b232a"/>
        </svg>`;

    default:
      return getDoodleSvg('ghost');
  }
}
