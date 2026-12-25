export default function EngineeringBackground() {
  return (
    <div className="engineering-background" aria-hidden="true">
      <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <pattern id="vital-grid" width="72" height="72" patternUnits="userSpaceOnUse">
            <path d="M72 0H0V72" className="vital-grid-line" />
            <circle cx="36" cy="36" r="1.4" className="vital-grid-dot" />
          </pattern>
          <linearGradient id="stone-light" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#b79a74" stopOpacity=".18" />
            <stop offset=".22" stopColor="#fff1dc" stopOpacity=".82" />
            <stop offset=".48" stopColor="#d8b98f" stopOpacity=".48" />
            <stop offset=".76" stopColor="#fff7ea" stopOpacity=".72" />
            <stop offset="1" stopColor="#9f7a52" stopOpacity=".16" />
          </linearGradient>
          <radialGradient id="arch-light">
            <stop offset="0" stopColor="#ffcf92" stopOpacity=".82" />
            <stop offset=".42" stopColor="#f1a15f" stopOpacity=".38" />
            <stop offset="1" stopColor="#f1a15f" stopOpacity="0" />
          </radialGradient>
          <filter id="soft-glow">
            <feGaussianBlur stdDeviation="8" />
          </filter>
        </defs>

        <rect width="1600" height="1000" fill="url(#vital-grid)" />

        <g className="vital-light-field">
          <ellipse cx="800" cy="470" rx="420" ry="300" fill="url(#arch-light)" filter="url(#soft-glow)" />
          <ellipse cx="260" cy="820" rx="260" ry="180" fill="url(#arch-light)" filter="url(#soft-glow)" />
          <ellipse cx="1370" cy="230" rx="230" ry="180" fill="url(#arch-light)" filter="url(#soft-glow)" />
        </g>

        <g className="vital-arc-system">
          <path d="M210 920V330C210 210 300 120 420 120C540 120 630 210 630 330V920" />
          <path d="M970 920V330C970 210 1060 120 1180 120C1300 120 1390 210 1390 330V920" />
          <path d="M260 920V355C260 260 328 192 423 192C518 192 586 260 586 355V920" />
          <path d="M1014 920V355C1014 260 1082 192 1177 192C1272 192 1340 260 1340 355V920" />
        </g>

        <g className="vital-kinetic-lines">
          <path d="M0 760C240 660 390 720 620 610C850 500 1060 560 1600 350" />
          <path d="M0 700C290 600 470 650 690 540C910 430 1160 470 1600 280" />
          <path d="M120 1000C390 860 520 820 760 690C980 570 1190 520 1450 300" />
        </g>

        <g className="vital-frame">
          <path d="M460 260H1140V740H460Z M510 310H1090V690H510Z" />
          <path d="M520 310V690 M1080 310V690 M510 500H1090 M610 310V690 M990 310V690 M510 400H1090 M510 600H1090" />
          <path d="M460 260L510 310 M1140 260L1090 310 M460 740L510 690 M1140 740L1090 690" />
          <circle cx="800" cy="500" r="150" />
          <circle cx="800" cy="500" r="112" />
        </g>

        <g className="vital-particles">
          <circle cx="330" cy="300" r="5" />
          <circle cx="1260" cy="330" r="4" />
          <circle cx="380" cy="760" r="6" />
          <circle cx="1220" cy="820" r="5" />
          <circle cx="800" cy="170" r="4" />
        </g>

        <g className="engineering-column engineering-column-left engineering-roman-column" transform="translate(200 0)">
          <g className="engineering-roman-capital">
            <path d="M18 112H148V124H18Z M28 124H138V138H28Z M38 138H128V152H38Z M22 152H144V166H22Z M34 166H132V180H34Z M48 180H118V194H48Z" />
            <path d="M18 152H38V166H18Z M128 152H148V166H128Z M28 124H42V138H28Z M124 124H138V138H124Z" />
          </g>
          <g className="engineering-roman-shaft">
            <path d="M48 194H118V786H48Z" fill="url(#stone-light)" />
            <path d="M48 194H118V786H48Z M58 194L68 786 M108 194L98 786 M72 194V786 M94 194V786" />
            <path d="M58 220H108 M58 260H108 M58 300H108 M58 340H108 M58 380H108 M58 420H108 M58 460H108 M58 500H108 M58 540H108 M58 580H108 M58 620H108 M58 660H108 M58 700H108 M58 740H108" />
          </g>
          <g className="engineering-roman-base">
            <path d="M38 786H128V800H38Z M28 800H138V816H28Z M16 816H150V832H16Z M4 832H162V846H4Z M0 846H166V858H0Z" />
          </g>
        </g>

        <g className="engineering-column engineering-column-right engineering-roman-column" transform="translate(1400 0) scale(-1 1)">
          <g className="engineering-roman-capital">
            <path d="M18 112H148V124H18Z M28 124H138V138H28Z M38 138H128V152H38Z M22 152H144V166H22Z M34 166H132V180H34Z M48 180H118V194H48Z" />
            <path d="M18 152H38V166H18Z M128 152H148V166H128Z M28 124H42V138H28Z M124 124H138V138H124Z" />
          </g>
          <g className="engineering-roman-shaft">
            <path d="M48 194H118V786H48Z" fill="url(#stone-light)" />
            <path d="M48 194H118V786H48Z M58 194L68 786 M108 194L98 786 M72 194V786 M94 194V786" />
            <path d="M58 220H108 M58 260H108 M58 300H108 M58 340H108 M58 380H108 M58 420H108 M58 460H108 M58 500H108 M58 540H108 M58 580H108 M58 620H108 M58 660H108 M58 700H108 M58 740H108" />
          </g>
          <g className="engineering-roman-base">
            <path d="M38 786H128V800H38Z M28 800H138V816H28Z M16 816H150V832H16Z M4 832H162V846H4Z M0 846H166V858H0Z" />
          </g>
        </g>
      </svg>
      <span className="engineering-background-glow" />
    </div>
  );
}
