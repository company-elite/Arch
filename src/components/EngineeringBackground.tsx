export default function EngineeringBackground() {
  return (
    <div className="engineering-background" aria-hidden="true">
      <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" focusable="false">
        <defs>
          <pattern id="engineering-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" className="engineering-grid-line" />
          </pattern>
          <pattern id="engineering-major-grid" width="240" height="240" patternUnits="userSpaceOnUse">
            <path d="M 240 0 L 0 0 0 240" className="engineering-major-line" />
          </pattern>
        </defs>

        <rect width="1600" height="1000" fill="url(#engineering-grid)" />
        <rect width="1600" height="1000" fill="url(#engineering-major-grid)" />

        <g className="engineering-schematic engineering-plan">
          <path className="engineering-draw engineering-gold-line" d="M330 260H980V710H330Z M370 300V670H940V300Z" />
          <path className="engineering-draw" d="M570 300V470H370 M570 470H760V300 M760 470V670 M570 470V670 M370 510H570 M760 560H940 M630 300V360 M820 670V610" />
          <path className="engineering-dashed" d="M370 385H505 M625 470V360 M760 620H875" />
          <path className="engineering-draw engineering-thin-line" d="M570 300a60 60 0 0 1 60 60 M760 470a90 90 0 0 1 90 90 M570 610a60 60 0 0 0-60 60" />
          <path className="engineering-draw engineering-gold-line" d="M330 225V185H980V225 M330 745V785H980V745 M290 260H250V710H290 M1020 260H1060V710H1020" />
          <path className="engineering-dashed" d="M350 205H960 M270 280V690 M1000 280V690" />
          <path className="engineering-thin-line" d="M320 190l20-10 M970 180l20 10 M255 250l-10 20 M1055 250l10 20 M255 720l10 20 M1055 720l-10 20 M320 780l20 10 M970 790l20-10" />
          <circle className="engineering-marker" cx="330" cy="260" r="5" />
          <circle className="engineering-marker" cx="980" cy="710" r="5" />
          <text className="engineering-label" x="610" y="200">A — 01 · PLAN</text>
          <text className="engineering-label engineering-label-small" x="630" y="730">1 : 100</text>
        </g>

        <g className="engineering-schematic engineering-compass">
          <circle className="engineering-orbit-line" cx="1300" cy="255" r="112" />
          <circle className="engineering-dashed" cx="1300" cy="255" r="88" />
          <path className="engineering-draw engineering-gold-line" d="M1300 120V390 M1165 255H1435 M1205 160L1395 350 M1395 160L1205 350" />
          <path className="engineering-needle" d="M1300 153L1320 255L1300 357L1280 255Z" />
          <circle className="engineering-marker" cx="1300" cy="255" r="8" />
          <text className="engineering-label" x="1294" y="112">N</text>
          <text className="engineering-label engineering-label-small" x="1445" y="260">E</text>
        </g>

        <g className="engineering-schematic engineering-elevation">
          <path className="engineering-draw" d="M1120 600H1510 M1150 600V820H1480V600 M1190 600V690H1280V600 M1345 600V690H1435V600 M1190 735H1280V820 M1345 735H1435V820 M1150 710H1480 M1150 775H1480" />
          <path className="engineering-draw engineering-gold-line" d="M1110 840H1500 M1090 590V830 M1500 590V830" />
          <path className="engineering-dashed" d="M1130 852H1480 M1070 610V810" />
          <text className="engineering-label" x="1245" y="575">ELEVATION · 02</text>
          <circle className="engineering-marker engineering-marker-pulse" cx="1480" cy="600" r="5" />
        </g>

        <g className="engineering-schematic engineering-construction">
          <circle className="engineering-orbit-line" cx="190" cy="810" r="92" />
          <circle className="engineering-dashed" cx="190" cy="810" r="64" />
          <path className="engineering-draw engineering-gold-line" d="M80 810H300 M190 700V920 M112 732L268 888 M268 732L112 888" />
          <path className="engineering-thin-line" d="M95 790H125 M255 830H285 M170 715V745 M210 875V905" />
          <circle className="engineering-marker" cx="190" cy="810" r="7" />
          <text className="engineering-label engineering-label-small" x="115" y="940">AXIS / GRID</text>
        </g>
      </svg>
      <span className="engineering-background-glow" />
    </div>
  );
}
