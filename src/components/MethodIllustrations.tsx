interface MethodIllustrationProps {
  stage: '01' | '02' | '03' | '04';
}

function SharedBaseScene({
  stage,
  children,
  deskCenterCard,
}: {
  stage: '01' | '02' | '03' | '04';
  children: React.ReactNode;
  deskCenterCard: React.ReactNode;
}) {
  const shadowFilterId = `klidoBadgeShadow-${stage}`;

  return (
    <svg
      viewBox="0 0 430 330"
      className="h-auto w-full select-none"
      fill="none"
      role="img"
      aria-hidden="true"
    >
      <defs>
        <filter id={shadowFilterId} x="0" y="0" width="120%" height="140%">
          <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#0D1126" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Soft Ice-Blue Rounded Stage Frame */}
      <rect x="24" y="14" width="396" height="302" rx="28" fill="#E0E9FF" />

      {/* Main Whiteboard Card */}
      <rect
        x="52"
        y="36"
        width="340"
        height="164"
        rx="16"
        fill="#FFFFFF"
        stroke="#D2DEF7"
        strokeWidth="1.2"
      />

      {/* Stage-specific Whiteboard Content */}
      {children}

      {/* Floating Check Badge at Top-Left of Whiteboard */}
      <g filter={`url(#${shadowFilterId})`}>
        <rect x="6" y="42" width="50" height="38" rx="11" fill="#FFFFFF" />
        <circle cx="31" cy="61" r="9.5" fill="#1641FF" />
        <path
          d="M27.2 61.2L29.8 63.8L35 58.5"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Strategists Behind Desk */}
      {/* Left Strategist */}
      <g>
        <path
          d="M72 242C72 225.5 85.5 214 103 214C120.5 214 134 225.5 134 242H72Z"
          fill="#1641FF"
        />
        <circle cx="103" cy="197" r="17.5" fill="#E9BB94" />
        <path
          d="M85.5 196C85.5 186.3 93.3 178.5 103 178.5C112.7 178.5 120.5 186.3 120.5 196C116.5 191.5 110.2 189 103 189C95.8 189 89.5 191.5 85.5 196Z"
          fill="#0D1631"
        />
      </g>

      {/* Right Strategist */}
      <g>
        <path
          d="M296 242C296 225.5 309.5 214 327 214C344.5 214 358 225.5 358 242H296Z"
          fill="#4A5770"
        />
        <circle cx="327" cy="197" r="17.5" fill="#C99670" />
        <path
          d="M309.5 196C309.5 186.3 317.3 178.5 327 178.5C336.7 178.5 344.5 186.3 344.5 196C340.5 191.5 334.2 189 327 189C319.8 189 313.5 191.5 309.5 196Z"
          fill="#0D1631"
        />
      </g>

      {/* Dark Navy Desk Surface */}
      <path
        d="M24 236H420V288C420 303.5 407.5 316 392 316H52C36.5 316 24 303.5 24 288V236Z"
        fill="#0D1631"
      />

      {/* Center Laptop */}
      <g>
        <rect x="179" y="210" width="88" height="42" rx="6" fill="#0D1631" stroke="#CDD8F0" strokeWidth="1.2" />
        <rect x="184" y="214" width="78" height="32" rx="3.5" fill="#1641FF" />
        <rect x="191" y="221" width="36" height="4" rx="2" fill="#FFFFFF" />
        <rect x="191" y="229" width="52" height="3.5" rx="1.75" fill="#9BB6FF" />
        <rect x="163" y="249" width="120" height="5.5" rx="2.75" fill="#CFD9EE" />
      </g>

      {/* Left Desk Note Card */}
      <g transform="rotate(-4 108 286)">
        <rect x="70" y="266" width="78" height="40" rx="5" fill="#FFFFFF" />
        <rect x="78" y="274" width="38" height="4.5" rx="2.25" fill="#0D1631" />
        <rect x="78" y="283" width="58" height="3.5" rx="1.75" fill="#D2DBF0" />
        <rect x="78" y="290" width="44" height="3.5" rx="1.75" fill="#D2DBF0" />
      </g>

      {/* Stage-specific Desk Center-Right Card */}
      {deskCenterCard}

      {/* Angled Lime Stylus */}
      <line
        x1="286"
        y1="276"
        x2="328"
        y2="294"
        stroke="#B8F500"
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* White Coffee Mug */}
      <g>
        <rect x="351" y="262" width="23" height="24" rx="4" fill="#FFFFFF" />
        <path
          d="M374 267H377.5C380 267 381.5 268.8 381.5 271.5V274.5C381.5 277.2 380 279 377.5 279H374"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

export function MethodIllustration({ stage }: MethodIllustrationProps) {
  if (stage === '01') {
    return (
      <SharedBaseScene
        stage="01"
        deskCenterCard={
          <g transform="rotate(3 224 286)">
            <rect x="190" y="266" width="68" height="40" rx="6" fill="#1641FF" />
            <rect x="200" y="275" width="32" height="4" rx="2" fill="#FFFFFF" />
            <rect x="245" y="266" width="6" height="40" fill="#B8F500" />
          </g>
        }
      >
        {/* Header Lines */}
        <rect x="72" y="52" width="88" height="6.5" rx="3.25" fill="#0D1631" />
        <rect x="72" y="63" width="56" height="4.5" rx="2.25" fill="#CBD5EC" />

        {/* 3 Flowchart Steps */}
        <rect x="72" y="80" width="70" height="42" rx="8" fill="#B8F500" />
        <rect x="82" y="90" width="42" height="5" rx="2.5" fill="#0D1631" />
        <rect x="82" y="99" width="48" height="3.5" rx="1.75" fill="#5D7D00" />
        <rect x="82" y="106" width="32" height="3.5" rx="1.75" fill="#5D7D00" />

        {/* Dotted Arrow 1 -> 2 */}
        <line x1="145" y1="101" x2="178" y2="101" stroke="#0D1631" strokeWidth="1.8" strokeDasharray="2.5 3" />
        <path d="M174 97.5L179 101L174 104.5" stroke="#0D1631" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="184" y="80" width="70" height="42" rx="8" fill="#1641FF" />
        <rect x="194" y="90" width="42" height="5" rx="2.5" fill="#FFFFFF" />
        <rect x="194" y="99" width="48" height="3.5" rx="1.75" fill="#89A8FF" />
        <rect x="194" y="106" width="34" height="3.5" rx="1.75" fill="#89A8FF" />

        {/* Dotted Arrow 2 -> 3 */}
        <line x1="257" y1="101" x2="290" y2="101" stroke="#0D1631" strokeWidth="1.8" strokeDasharray="2.5 3" />
        <path d="M286 97.5L291 101L286 104.5" stroke="#0D1631" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

        <rect x="296" y="80" width="70" height="42" rx="8" fill="#FFFFFF" stroke="#1641FF" strokeWidth="1.8" />
        <rect x="306" y="90" width="38" height="5" rx="2.5" fill="#1641FF" />
        <rect x="306" y="99" width="46" height="3.5" rx="1.75" fill="#CBD5EC" />
        <rect x="306" y="106" width="32" height="3.5" rx="1.75" fill="#CBD5EC" />

        {/* Bottom Left: 3 Ascending Bars */}
        <rect x="74" y="156" width="13" height="24" rx="3" fill="#D7E1F6" />
        <rect x="94" y="144" width="13" height="36" rx="3" fill="#9BB7FC" />
        <rect x="114" y="132" width="13" height="48" rx="3" fill="#1641FF" />

        {/* Bottom Center: Growth Sparkline + Lime Endpoint */}
        <path
          d="M162 174L194 152L224 159L256 135"
          stroke="#0D1631"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="258" cy="134" r="5" fill="#B8F500" stroke="#0D1631" strokeWidth="2" />

        {/* Bottom Right: Target Bullseye */}
        <circle cx="332" cy="158" r="24" fill="#EEF3FF" />
        <circle cx="332" cy="158" r="16" stroke="#1641FF" strokeWidth="4.5" fill="#FFFFFF" />
        <circle cx="332" cy="158" r="5.5" fill="#1641FF" />
        <path d="M332 158L352 138" stroke="#0D1631" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M342 138H352V148" stroke="#0D1631" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </SharedBaseScene>
    );
  }

  if (stage === '02') {
    return (
      <SharedBaseScene
        stage="02"
        deskCenterCard={
          <g transform="rotate(3 224 286)">
            <rect x="190" y="266" width="68" height="40" rx="5" fill="#FFFFFF" />
            <rect x="200" y="274" width="10" height="24" rx="2" fill="#1641FF" />
            <rect x="213" y="274" width="10" height="24" rx="2" fill="#B8F500" />
            <rect x="226" y="274" width="10" height="24" rx="2" fill="#0D1631" />
            <rect x="239" y="274" width="10" height="24" rx="2" fill="#D5DFF2" />
          </g>
        }
      >
        {/* Browser Header Dots & URL Bar */}
        <circle cx="66" cy="49" r="3" fill="#B7C4DF" />
        <circle cx="76" cy="49" r="3" fill="#B7C4DF" />
        <circle cx="86" cy="49" r="3" fill="#B7C4DF" />
        <rect x="106" y="46" width="160" height="6" rx="3" fill="#E6EDFB" />

        {/* Left Main Wireframe Hero Box */}
        <rect x="68" y="62" width="198" height="72" rx="10" fill="#F2F6FF" />
        <rect x="80" y="72" width="98" height="6" rx="3" fill="#0D1631" />
        <rect x="80" y="83" width="76" height="5" rx="2.5" fill="#0D1631" />
        <rect x="80" y="94" width="118" height="3.5" rx="1.75" fill="#C4D0EA" />
        <rect x="80" y="101" width="96" height="3.5" rx="1.75" fill="#C4D0EA" />

        {/* Lime CTA Button + Cursor Arrow */}
        <rect x="80" y="112" width="54" height="13" rx="6.5" fill="#B8F500" />
        <rect x="93" y="117" width="28" height="3" rx="1.5" fill="#0D1631" />
        <path
          d="M126 120L138 128L132.5 129.8L135 135.5L132 136.8L129.5 131L125.5 134.8L126 120Z"
          fill="#0D1631"
          stroke="#FFFFFF"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />

        {/* Blue Landscape Graphic Block inside Wireframe */}
        <rect x="212" y="70" width="44" height="56" rx="7" fill="#3B6BFF" />
        <circle cx="234" cy="85" r="7" fill="#B8F500" />
        <path d="M212 126L229 104L244 126H212Z" fill="#1641FF" />
        <path d="M229 126L242 110L256 126H229Z" fill="#0D2EC4" />

        {/* 3 Lower Mini Component Cards */}
        <rect x="68" y="142" width="60" height="44" rx="7" fill="#FFFFFF" stroke="#D5E0F6" strokeWidth="1.2" />
        <circle cx="80" cy="153" r="4.5" fill="#1641FF" />
        <rect x="76" y="164" width="38" height="3.5" rx="1.75" fill="#C4D0EA" />
        <rect x="76" y="172" width="28" height="3.5" rx="1.75" fill="#E0E8F9" />

        <rect x="137" y="142" width="60" height="44" rx="7" fill="#FFFFFF" stroke="#D5E0F6" strokeWidth="1.2" />
        <circle cx="149" cy="153" r="4.5" fill="#B8F500" />
        <rect x="145" y="164" width="38" height="3.5" rx="1.75" fill="#C4D0EA" />
        <rect x="145" y="172" width="28" height="3.5" rx="1.75" fill="#E0E8F9" />

        <rect x="206" y="142" width="60" height="44" rx="7" fill="#FFFFFF" stroke="#D5E0F6" strokeWidth="1.2" />
        <circle cx="218" cy="153" r="4.5" fill="#0D1631" />
        <rect x="214" y="164" width="38" height="3.5" rx="1.75" fill="#C4D0EA" />
        <rect x="214" y="172" width="28" height="3.5" rx="1.75" fill="#E0E8F9" />

        {/* Right Phone Mockup */}
        <rect x="292" y="44" width="84" height="146" rx="16" fill="#0D1631" />
        <rect x="298" y="50" width="72" height="134" rx="11" fill="#FFFFFF" />
        <rect x="305" y="58" width="58" height="58" rx="8" fill="#B8F500" />
        <circle cx="322" cy="74" r="6" fill="#1641FF" />
        <path d="M305 116L325 94L344 116H305Z" fill="#1641FF" />
        <path d="M328 116L345 98L363 116H328Z" fill="#0D1631" />
        <rect x="308" y="124" width="42" height="4.5" rx="2.25" fill="#0D1631" />
        <rect x="308" y="133" width="52" height="3.5" rx="1.75" fill="#C4D0EA" />
        <rect x="308" y="140" width="38" height="3.5" rx="1.75" fill="#C4D0EA" />
        <rect x="308" y="156" width="52" height="14" rx="7" fill="#1641FF" />
        <rect x="323" y="161.5" width="22" height="3" rx="1.5" fill="#FFFFFF" />
      </SharedBaseScene>
    );
  }

  if (stage === '03') {
    return (
      <SharedBaseScene
        stage="03"
        deskCenterCard={
          <g transform="rotate(3 224 286)">
            <rect x="190" y="266" width="68" height="40" rx="5" fill="#FFFFFF" />
            <circle cx="203" cy="276" r="3" fill="#1641FF" />
            <rect x="210" y="274" width="32" height="3.5" rx="1.75" fill="#D2DBF0" />
            <circle cx="203" cy="286" r="3" fill="#1641FF" />
            <rect x="210" y="284" width="26" height="3.5" rx="1.75" fill="#D2DBF0" />
            <circle cx="203" cy="296" r="3" fill="#1641FF" />
            <rect x="210" y="294" width="36" height="3.5" rx="1.75" fill="#D2DBF0" />
          </g>
        }
      >
        {/* Top Header Bar + Lime Pill */}
        <rect x="72" y="51" width="84" height="6.5" rx="3.25" fill="#0D1631" />
        <rect x="170" y="48" width="34" height="12" rx="6" fill="#B8F500" />
        <circle cx="179" cy="54" r="2" fill="#0D1631" />
        <rect x="184" y="52.8" width="12" height="2.4" rx="1.2" fill="#0D1631" />

        {/* 3 Launch Channel Toggle Rows */}
        <rect x="72" y="71" width="192" height="26" rx="8" fill="#F2F6FF" />
        <circle cx="88" cy="84" r="6" fill="#1641FF" />
        <rect x="104" y="79" width="76" height="4" rx="2" fill="#0D1631" />
        <rect x="104" y="86" width="52" height="3" rx="1.5" fill="#C4D0EA" />
        <rect x="225" y="77" width="30" height="14" rx="7" fill="#1641FF" />
        <circle cx="248" cy="84" r="4.8" fill="#FFFFFF" />

        <rect x="72" y="102" width="192" height="26" rx="8" fill="#F2F6FF" />
        <circle cx="88" cy="115" r="6" fill="#B8F500" />
        <rect x="104" y="110" width="84" height="4" rx="2" fill="#0D1631" />
        <rect x="104" y="117" width="58" height="3" rx="1.5" fill="#C4D0EA" />
        <rect x="225" y="108" width="30" height="14" rx="7" fill="#1641FF" />
        <circle cx="248" cy="115" r="4.8" fill="#FFFFFF" />

        <rect x="72" y="133" width="192" height="26" rx="8" fill="#F2F6FF" />
        <circle cx="88" cy="146" r="6" fill="#0D1631" />
        <rect x="104" y="141" width="68" height="4" rx="2" fill="#0D1631" />
        <rect x="104" y="148" width="46" height="3" rx="1.5" fill="#C4D0EA" />
        <rect x="225" y="139" width="30" height="14" rx="7" fill="#1641FF" />
        <circle cx="248" cy="146" r="4.8" fill="#FFFFFF" />

        {/* Bottom Progress Stepper Pill */}
        <rect x="72" y="167" width="192" height="19" rx="9.5" fill="#FFFFFF" stroke="#D5E0F6" strokeWidth="1.2" />
        <circle cx="90" cy="176.5" r="4.2" fill="#1641FF" />
        <circle cx="115" cy="176.5" r="4.2" fill="#1641FF" />
        <circle cx="140" cy="176.5" r="4.2" fill="#1641FF" />
        <circle cx="165" cy="176.5" r="4.2" fill="#1641FF" />
        <circle cx="190" cy="176.5" r="4.2" fill="#B8F500" />
        <circle cx="215" cy="176.5" r="4.2" fill="#CBD5EC" />
        <circle cx="240" cy="176.5" r="4.2" fill="#CBD5EC" />

        {/* Right Royal Blue Rocket Launch Panel */}
        <rect x="278" y="48" width="98" height="138" rx="12" fill="#1641FF" />
        <circle cx="294" cy="68" r="2" fill="#9BB6FF" />
        <circle cx="358" cy="84" r="2" fill="#9BB6FF" />
        <circle cx="297" cy="134" r="1.8" fill="#9BB6FF" />
        {/* Rocket Body */}
        <path
          d="M327 64C336 74 339 90 339 109H315C315 90 318 74 327 64Z"
          fill="#FFFFFF"
        />
        <circle cx="327" cy="91" r="6" fill="#1641FF" />
        {/* Lime Fins & Exhaust */}
        <path d="M315 97L304 114L315 110V97Z" fill="#B8F500" />
        <path d="M339 97L350 114L339 110V97Z" fill="#B8F500" />
        <path d="M321 112L327 127L333 112H321Z" fill="#B8F500" />
        {/* White Footer Bars */}
        <rect x="303" y="152" width="48" height="4.5" rx="2.25" fill="#FFFFFF" />
        <rect x="308" y="162" width="38" height="4" rx="2" fill="#9BB6FF" />
      </SharedBaseScene>
    );
  }

  return (
    <SharedBaseScene
      stage="04"
      deskCenterCard={
        <g transform="rotate(3 224 286)">
          <rect x="190" y="266" width="68" height="40" rx="5" fill="#FFFFFF" />
          <circle cx="203" cy="276" r="3" fill="#1641FF" />
          <rect x="210" y="274" width="32" height="3.5" rx="1.75" fill="#D2DBF0" />
          <circle cx="203" cy="286" r="3" fill="#1641FF" />
          <rect x="210" y="284" width="26" height="3.5" rx="1.75" fill="#D2DBF0" />
          <circle cx="203" cy="296" r="3" fill="#1641FF" />
          <rect x="210" y="294" width="36" height="3.5" rx="1.75" fill="#D2DBF0" />
        </g>
      }
    >
      {/* Top 3 Mini Metric Cards */}
      <rect x="72" y="48" width="72" height="36" rx="8" fill="#F2F6FF" />
      <circle cx="84" cy="59" r="4" fill="#1641FF" />
      <rect x="93" y="57" width="34" height="3.5" rx="1.75" fill="#C4D0EA" />
      <rect x="81" y="69" width="44" height="5.5" rx="2.75" fill="#0D1631" />

      <rect x="152" y="48" width="72" height="36" rx="8" fill="#F2F6FF" />
      <circle cx="164" cy="59" r="4" fill="#B8F500" />
      <rect x="173" y="57" width="34" height="3.5" rx="1.75" fill="#C4D0EA" />
      <rect x="161" y="69" width="44" height="5.5" rx="2.75" fill="#0D1631" />

      <rect x="232" y="48" width="72" height="36" rx="8" fill="#F2F6FF" />
      <circle cx="244" cy="59" r="4" fill="#0D1631" />
      <rect x="253" y="57" width="34" height="3.5" rx="1.75" fill="#C4D0EA" />
      <rect x="241" y="69" width="44" height="5.5" rx="2.75" fill="#0D1631" />

      {/* Main Chart Container */}
      <rect x="72" y="94" width="234" height="90" rx="10" fill="#FFFFFF" stroke="#D5E0F6" strokeWidth="1.2" />
      <line x1="72" y1="116" x2="306" y2="116" stroke="#EDF2FC" strokeWidth="1" />
      <line x1="72" y1="138" x2="306" y2="138" stroke="#EDF2FC" strokeWidth="1" />
      <line x1="72" y1="160" x2="306" y2="160" stroke="#EDF2FC" strokeWidth="1" />

      {/* 6 Rising Columns */}
      <rect x="86" y="157" width="17" height="19" rx="3" fill="#D7E1F6" />
      <rect x="114" y="147" width="17" height="29" rx="3" fill="#D7E1F6" />
      <rect x="142" y="151" width="17" height="25" rx="3" fill="#D7E1F6" />
      <rect x="170" y="135" width="17" height="41" rx="3" fill="#C5D5FA" />
      <rect x="198" y="122" width="17" height="54" rx="3" fill="#1641FF" />
      <rect x="226" y="109" width="17" height="67" rx="3" fill="#1641FF" />

      {/* Trend Polyline + Lime Dot */}
      <path
        d="M94 156L122 142L150 147L178 128L206 118L260 98"
        stroke="#0D1631"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="261" cy="98" r="4.8" fill="#B8F500" stroke="#0D1631" strokeWidth="2" />

      {/* Right Royal Blue Summary Sidebar */}
      <rect x="320" y="48" width="52" height="136" rx="12" fill="#1641FF" />
      {/* Donut Chart */}
      <circle cx="346" cy="84" r="14" stroke="#FFFFFF" strokeWidth="7.5" fill="none" />
      <path
        d="M346 70A14 14 0 0 1 360 84"
        stroke="#B8F500"
        strokeWidth="7.5"
        strokeLinecap="butt"
        fill="none"
      />
      <rect x="332" y="114" width="28" height="4.5" rx="2.25" fill="#FFFFFF" />
      <rect x="336" y="124" width="20" height="4" rx="2" fill="#9BB6FF" />

      {/* Rising Lime Arrow */}
      <path
        d="M332 162L340 153L346 157L358 144"
        stroke="#B8F500"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M351 144H358.5V151.5"
        stroke="#B8F500"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SharedBaseScene>
  );
}
