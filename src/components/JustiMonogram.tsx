import React from 'react';

interface JustiMonogramProps {
  isDark?: boolean;
  className?: string;
  size?: number | string;
}

export const JustiMonogram: React.FC<JustiMonogramProps> = ({
  isDark = false,
  className = 'h-28 w-28 sm:h-32 sm:w-32',
  size,
}) => {
  const widthAttr = size ? size : '100%';
  const heightAttr = size ? size : '100%';

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={widthAttr}
      height={heightAttr}
      fill="none"
      className={className}
      aria-label="JustiMobile Monogram"
    >
      <defs>
        {/* Filtros de sombra y resplandor */}
        <filter id="jmDropShadow" x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#000000" flood-opacity={isDark ? "0.55" : "0.3"} />
        </filter>
        <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="6" flood-color="#00E5FF" flood-opacity={isDark ? "0.85" : "0.6"} />
        </filter>
        <filter id="blueGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="6" flood-color="#3B82F6" flood-opacity={isDark ? "0.85" : "0.6"} />
        </filter>
        <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="5" flood-color="#F59E0B" flood-opacity={isDark ? "0.9" : "0.7"} />
        </filter>

        {/* Gradientes Dinámicos según Modo */}
        <linearGradient id="jmFrameGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          {isDark ? (
            <>
              <stop offset="0%" stopColor="#334155" />
              <stop offset="45%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#1E3A5F" />
              <stop offset="50%" stopColor="#0F2440" />
              <stop offset="100%" stopColor="#081424" />
            </>
          )}
        </linearGradient>

        <linearGradient id="jmNeonJ" x1="0%" y1="0%" x2="100%" y2="100%">
          {isDark ? (
            <>
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="40%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#00F0FF" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="50%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#0284C7" />
            </>
          )}
        </linearGradient>

        <linearGradient id="jmNeonM" x1="0%" y1="0%" x2="100%" y2="100%">
          {isDark ? (
            <>
              <stop offset="0%" stopColor="#93C5FD" />
              <stop offset="40%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#3B82F6" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="50%" stopColor="#1D4ED8" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </>
          )}
        </linearGradient>

        <linearGradient id="jmChevron" x1="0%" y1="0%" x2="100%" y2="100%">
          {isDark ? (
            <>
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#F59E0B" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#B45309" />
            </>
          )}
        </linearGradient>
      </defs>

      {/* Estructura del Monograma */}
      <g filter="url(#jmDropShadow)">
        {/* 1. Pilar y gancho de la letra J */}
        <path
          fill="url(#jmFrameGrad)"
          stroke={isDark ? "#38BDF8" : "#0284C7"}
          strokeWidth={isDark ? "2" : "1.5"}
          strokeOpacity={isDark ? "0.7" : "0.4"}
          d="M 184 140 
             L 240 140 
             C 244 140, 248 144, 248 150 
             L 248 316 
             C 248 358, 218 388, 174 388 
             C 130 388, 102 358, 102 324 
             C 102 312, 112 302, 124 302 
             C 136 302, 146 312, 146 324 
             C 146 338, 156 350, 174 350 
             C 192 350, 206 336, 206 316 
             L 206 178 
             L 184 178 
             C 176 178, 170 172, 170 164 
             L 170 148 
             C 170 144, 174 140, 184 140 Z"
        />

        {/* 2. Cuerpo de la letra M */}
        <path
          fill="url(#jmFrameGrad)"
          stroke={isDark ? "#60A5FA" : "#2563EB"}
          strokeWidth={isDark ? "2" : "1.5"}
          strokeOpacity={isDark ? "0.7" : "0.4"}
          d="M 248 164 
             L 282 284 
             C 286 298, 298 298, 302 284 
             L 336 164 
             L 348 164 
             L 348 368 
             C 348 380, 358 390, 370 390 
             C 382 390, 392 380, 392 368 
             L 392 164 
             C 392 148, 380 136, 364 136 
             L 332 136 
             C 324 136, 318 142, 314 152 
             L 292 232 
             L 270 152 
             C 266 142, 260 136, 252 136 
             L 240 136 
             C 228 136, 218 146, 218 158 
             L 218 200 
             L 248 200 
             Z"
        />

        {/* Pilar derecho simétrico */}
        <path
          fill="url(#jmFrameGrad)"
          stroke={isDark ? "#60A5FA" : "#2563EB"}
          strokeWidth={isDark ? "2" : "1.5"}
          strokeOpacity={isDark ? "0.7" : "0.4"}
          d="M 348 140
             L 396 140
             C 408 140, 418 150, 418 162
             L 418 368
             C 418 382, 408 392, 394 392
             C 380 392, 370 382, 370 368
             L 370 200
             L 348 200
             Z"
        />

        {/* 3. Chevron Superior Dorado */}
        <polygon
          fill="url(#jmChevron)"
          stroke={isDark ? "#FEF3C7" : "#FDE68A"}
          strokeWidth={isDark ? "2" : "1.5"}
          strokeOpacity={isDark ? "0.9" : "0.7"}
          filter="url(#goldGlow)"
          points="292,106 328,146 312,146 292,124 272,146 256,146"
        />

        {/* 4. Tubo de Neón Cian (J) */}
        <path
          stroke="url(#jmNeonJ)"
          strokeWidth={isDark ? "7.5" : "6.5"}
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#cyanGlow)"
          d="M 226 154 
             L 226 316 
             C 226 344, 204 366, 174 366 
             C 148 366, 126 346, 126 324 
             C 126 318, 130 314, 136 314 
             C 142 314, 146 318, 146 324 
             C 146 332, 154 340, 174 340 
             C 188 340, 198 328, 198 316 
             L 198 166"
        />

        {/* 5. Tubo de Neón Azul Cobalto (M) */}
        <path
          stroke="url(#jmNeonM)"
          strokeWidth={isDark ? "7.5" : "6.5"}
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#blueGlow)"
          d="M 252 176 
             L 288 288 
             C 290 294, 294 294, 296 288 
             L 332 176 
             L 332 368
             M 370 176
             L 370 368"
        />

        {/* 6. Reflejo Biselado Superior */}
        <path
          stroke="#FFFFFF"
          strokeOpacity={isDark ? "0.55" : "0.3"}
          strokeWidth="3"
          strokeLinecap="round"
          d="M 188 144 L 236 144 M 352 144 L 412 144"
        />
      </g>
    </svg>
  );
};
