/* Ikki jonli qahramon — Claude (iliq, do'stona) va Antigravity (cool, agentli). */

function ClaudeBot() {
  return (
    <svg className="mascot mascot-c" viewBox="0 0 200 235" width="100%" height="100%" role="img" aria-label="Claude qahramoni">
      <defs>
        <radialGradient id="cb-body" cx="38%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#ffd9c2" />
          <stop offset="55%" stopColor="#ff8a5b" />
          <stop offset="100%" stopColor="#cf5a2c" />
        </radialGradient>
        <radialGradient id="cb-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(255,138,91,0.5)" />
          <stop offset="100%" stopColor="rgba(255,138,91,0)" />
        </radialGradient>
      </defs>
      <ellipse className="m-shadow" cx="100" cy="226" rx="46" ry="7" fill="rgba(0,0,0,0.3)" />
      <circle className="m-aura" cx="100" cy="120" r="86" fill="url(#cb-aura)" />
      {/* antenna */}
      <line x1="100" y1="54" x2="100" y2="26" stroke="#ff8a5b" strokeWidth="5" strokeLinecap="round" />
      <circle className="antenna-dot" cx="100" cy="20" r="7" fill="#ffe0c8" />
      {/* arms */}
      <rect x="22" y="120" width="20" height="46" rx="10" fill="url(#cb-body)" />
      <rect x="158" y="120" width="20" height="46" rx="10" fill="url(#cb-body)" />
      {/* body */}
      <rect x="38" y="58" width="124" height="132" rx="46" fill="url(#cb-body)" />
      <ellipse cx="100" cy="90" rx="52" ry="20" fill="#fff" opacity="0.14" />
      {/* face */}
      <rect x="56" y="84" width="88" height="66" rx="26" fill="#2a1422" />
      <g className="eyes" fill="#ffe9dc">
        <rect x="74" y="100" width="15" height="23" rx="7.5" />
        <rect x="111" y="100" width="15" height="23" rx="7.5" />
      </g>
      <path d="M82 133 Q100 147 118 133" stroke="#ffb088" strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="67" cy="129" r="7" fill="#ff9a6b" opacity="0.5" />
      <circle cx="133" cy="129" r="7" fill="#ff9a6b" opacity="0.5" />
    </svg>
  )
}

function AntiBot() {
  return (
    <svg className="mascot mascot-a" viewBox="0 0 200 235" width="100%" height="100%" role="img" aria-label="Antigravity qahramoni">
      <defs>
        <radialGradient id="ab-body" cx="38%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#cfe6ff" />
          <stop offset="55%" stopColor="#5b9dff" />
          <stop offset="100%" stopColor="#2f5fc0" />
        </radialGradient>
        <radialGradient id="ab-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(91,157,255,0.5)" />
          <stop offset="100%" stopColor="rgba(91,157,255,0)" />
        </radialGradient>
        <radialGradient id="ab-thrust" cx="50%" cy="20%" r="80%">
          <stop offset="0%" stopColor="rgba(125,240,255,0.85)" />
          <stop offset="100%" stopColor="rgba(91,157,255,0)" />
        </radialGradient>
      </defs>
      <ellipse className="m-shadow" cx="100" cy="226" rx="42" ry="6" fill="rgba(0,0,0,0.3)" />
      <ellipse className="thruster" cx="100" cy="202" rx="34" ry="16" fill="url(#ab-thrust)" />
      <circle className="m-aura" cx="100" cy="118" r="86" fill="url(#ab-aura)" />
      {/* orbitlanuvchi agentlar */}
      <g className="orbit">
        <circle cx="100" cy="40" r="6" fill="#cfeaff" />
        <circle cx="168" cy="132" r="5" fill="#cfeaff" />
        <circle cx="34" cy="150" r="5" fill="#cfeaff" />
      </g>
      {/* arms */}
      <rect x="26" y="118" width="18" height="48" rx="9" fill="url(#ab-body)" />
      <rect x="156" y="118" width="18" height="48" rx="9" fill="url(#ab-body)" />
      {/* fin */}
      <path d="M100 30 L113 56 L87 56 Z" fill="#6ea8ff" />
      {/* body */}
      <rect x="44" y="54" width="112" height="132" rx="42" fill="url(#ab-body)" />
      <ellipse cx="100" cy="86" rx="46" ry="18" fill="#fff" opacity="0.14" />
      {/* visor */}
      <rect x="52" y="94" width="96" height="36" rx="18" fill="#10204a" />
      <rect x="52" y="110" width="96" height="2.5" fill="#2f6fd6" opacity="0.6" />
      <g className="visor-eyes" fill="#7df0ff">
        <rect x="70" y="106" width="21" height="11" rx="5.5" />
        <rect x="109" y="106" width="21" height="11" rx="5.5" />
      </g>
    </svg>
  )
}

export function Mascot({ kind }) {
  return kind === 'c' ? <ClaudeBot /> : <AntiBot />
}
