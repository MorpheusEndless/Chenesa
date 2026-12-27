export default function MapView({ className = "" }) {
    return (
      <svg
        viewBox="0 0 800 450"
        preserveAspectRatio="xMidYMid slice"
        className={className}
        aria-hidden="true"
      >
        {/* Land */}
        <rect width="800" height="450" fill="#EFEDE8" />
  
        {/* Parks */}
        <path
          d="M60 290 Q 110 235 185 255 T 285 320 Q 250 380 165 372 T 60 290 Z"
          fill="#CDE8C8"
        />
        <path
          d="M600 330 Q 650 290 720 305 T 790 360 L 790 450 L 560 450 Q 550 380 600 330 Z"
          fill="#CDE8C8"
        />
        <rect x="330" y="30" width="120" height="70" rx="14" fill="#CDE8C8" />
  
        {/* Water */}
        <path
          d="M0 0 L 210 0 C 200 45 150 55 110 80 C 70 105 55 140 0 150 Z"
          fill="#AADAFF"
        />
        <path d="M660 0 C 700 30 760 25 800 40 L 800 0 Z" fill="#AADAFF" />
  
        {/* Roads — casing under white fill, like Google Maps */}
        <g strokeLinecap="round" strokeLinejoin="round" fill="none">
          {/* Local streets */}
          {[
            "M 0 60 L 800 60",
            "M 0 190 L 800 190",
            "M 0 310 L 800 310",
            "M 60 0 L 60 450",
            "M 240 0 L 240 450",
            "M 420 0 L 420 450",
            "M 600 0 L 600 450",
            "M 760 0 L 760 450",
          ].map((d, i) => (
            <g key={`local-${i}`}>
              <path d={d} stroke="#DDD9D0" strokeWidth="6" />
              <path d={d} stroke="#FFFFFF" strokeWidth="4" />
            </g>
          ))}
  
          {/* Secondary roads */}
          {[
            "M 0 120 L 800 120",
            "M 0 260 L 800 260",
            "M 0 380 L 800 380",
            "M 140 0 L 140 450",
            "M 320 0 L 320 450",
            "M 520 0 L 520 450",
            "M 680 0 L 680 450",
          ].map((d, i) => (
            <g key={`sec-${i}`}>
              <path d={d} stroke="#D5D1C7" strokeWidth="12" />
              <path d={d} stroke="#FFFFFF" strokeWidth="9" />
            </g>
          ))}
  
          {/* Arterial road — pale yellow */}
          <path
            d="M -20 420 C 140 370 240 320 400 280 S 640 190 820 120"
            stroke="#DCC98A"
            strokeWidth="20"
          />
          <path
            d="M -20 420 C 140 370 240 320 400 280 S 640 190 820 120"
            stroke="#FCE8A6"
            strokeWidth="16"
          />
        </g>
  
        {/* Route — white casing + Google blue line */}
        <path
          d="M 140 380 L 140 275 Q 140 260 155 260 L 505 260 Q 520 260 520 245 L 520 135 Q 520 120 535 120 L 680 120"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="11"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 140 380 L 140 275 Q 140 260 155 260 L 505 260 Q 520 260 520 245 L 520 135 Q 520 120 535 120 L 680 120"
          fill="none"
          stroke="#1A73E8"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
  
        {/* Area / street labels */}
        <g
          fontFamily="Lato, sans-serif"
          fontSize="13"
          fill="#7A7A7A"
          paintOrder="stroke"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinejoin="round"
        >
          <text x="585" y="340">Greendale</text>
          <text x="330" y="52">Avondale</text>
          <text x="395" y="335" transform="rotate(-17 395 335)">
            Samora Machel Ave
          </text>
          <text x="95" y="110">Harare</text>
        </g>
        <g
          fontFamily="Lato, sans-serif"
          fontSize="11"
          fill="#5F8F5C"
          paintOrder="stroke"
          stroke="#CDE8C8"
          strokeWidth="3"
        >
          <text x="130" y="315">National Park</text>
        </g>
  
        {/* Destination pin */}
        <g transform="translate(680 120)">
          <ellipse cx="0" cy="2" rx="10" ry="4" fill="#000000" opacity="0.18" />
          <path
            d="M 0 0 C -8 -12 -16 -20 -16 -30 A 16 16 0 1 1 16 -30 C 16 -20 8 -12 0 0 Z"
            fill="#EA4335"
          />
          <circle cx="0" cy="-30" r="6" fill="#FFFFFF" />
        </g>
  
        {/* Pickup marker — Google current-location blue dot */}
        <circle cx="140" cy="380" r="15" fill="#1A73E8" opacity="0.16" />
        <circle cx="140" cy="380" r="8" fill="#1A73E8" stroke="#FFFFFF" strokeWidth="3" />
  
        {/* ChenesaStar position — car marker */}
        <g transform="translate(520 200)">
          <ellipse cx="0" cy="18" rx="12" ry="4" fill="#000000" opacity="0.18" />
          <circle r="17" fill="#FFFFFF" stroke="#00B8A9" strokeWidth="3" />
          <g transform="translate(-9 -8) scale(0.75)" fill="#102A43">
            <path d="M5 11l1.5-4.5A2 2 0 0 1 8.4 5h7.2a2 2 0 0 1 1.9 1.5L19 11h1a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-1a2 2 0 0 1-4 0H9a2 2 0 0 1-4 0H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h1zm2.1 0h9.8l-1.2-3.5a.5.5 0 0 0-.5-.3H8.8a.5.5 0 0 0-.5.3L7.1 11zM6.5 15.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm11 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" />
          </g>
        </g>
  
        {/* Scale bar */}
        <g transform="translate(24 428)" opacity="0.85">
          <line x1="0" y1="0" x2="70" y2="0" stroke="#5F5F5F" strokeWidth="2" />
          <line x1="0" y1="-4" x2="0" y2="4" stroke="#5F5F5F" strokeWidth="2" />
          <line x1="70" y1="-4" x2="70" y2="4" stroke="#5F5F5F" strokeWidth="2" />
          <text
            x="35"
            y="-6"
            textAnchor="middle"
            fontFamily="Lato, sans-serif"
            fontSize="10"
            fill="#5F5F5F"
            paintOrder="stroke"
            stroke="#FFFFFF"
            strokeWidth="3"
          >
            200 m
          </text>
        </g>
      </svg>
    );
  }