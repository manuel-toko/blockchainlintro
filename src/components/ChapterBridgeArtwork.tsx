import type { Chapter } from '../types'

interface ChapterBridgeArtworkProps {
  chapterId: Chapter['id']
  className?: string
}

function BaseDecor() {
  return (
    <>
      <circle cx="168" cy="112" r="110" fill="rgba(67,210,255,0.1)" className="bridge-orb-drift" />
      <circle cx="1054" cy="122" r="94" fill="rgba(255,255,255,0.05)" className="bridge-orb-drift-delayed" />
      <circle cx="958" cy="520" r="150" fill="rgba(10,10,12,0.55)" className="bridge-orb-breathe" />
      <path
        d="M0 486 C224 418 356 544 544 510 C742 476 854 338 1200 426"
        fill="none"
        stroke="rgba(255,255,255,0.05)"
        strokeWidth="2"
      />
      <path
        d="M0 528 C268 430 392 598 614 548 C872 490 962 410 1200 486"
        fill="none"
        stroke="rgba(67,210,255,0.06)"
        strokeWidth="1.5"
      />
      <g stroke="rgba(255,255,255,0.06)" strokeWidth="1" className="bridge-grid-fade">
        <path d="M124 0 V600" />
        <path d="M356 0 V600" />
        <path d="M588 0 V600" />
        <path d="M820 0 V600" />
        <path d="M1052 0 V600" />
        <path d="M0 138 H1200" />
        <path d="M0 310 H1200" />
        <path d="M0 480 H1200" />
      </g>
    </>
  )
}

function sceneForChapter(chapterId: Chapter['id']) {
  switch (chapterId) {
    case 'trust-problem':
      return (
        <>
          <rect x="134" y="176" width="292" height="190" rx="34" fill="rgba(255,255,255,0.07)" />
          <rect x="162" y="202" width="236" height="138" rx="24" fill="rgba(10,14,18,0.54)" />
          <path d="M198 238 H364" stroke="rgba(255,255,255,0.2)" strokeWidth="18" strokeLinecap="round" />
          <path d="M198 286 H316" stroke="rgba(67,210,255,0.32)" strokeWidth="12" strokeLinecap="round" />
          <path d="M472 270 C576 208 642 210 734 246" fill="none" stroke="rgba(67,210,255,0.52)" strokeWidth="6" strokeLinecap="round" />
          <path d="M738 246 C816 282 912 290 1036 244" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="4" strokeDasharray="10 16" />
          {[486, 640, 792, 948].map((x, index) => (
            <g key={x}>
              <circle cx={x} cy={index % 2 === 0 ? 268 : 236} r="24" fill="rgba(255,255,255,0.08)" />
              <circle cx={x} cy={index % 2 === 0 ? 268 : 236} r="10" fill={index === 2 ? 'rgba(67,210,255,0.9)' : 'rgba(255,255,255,0.74)'} />
            </g>
          ))}
        </>
      )
    case 'hash-fundamentals':
      return (
        <>
          <rect x="140" y="132" width="380" height="314" rx="42" fill="rgba(255,255,255,0.06)" />
          <g fill="none" stroke="rgba(67,210,255,0.6)" strokeWidth="8">
            <path d="M262 212 C232 186 226 148 252 126 C286 96 344 112 364 158 C390 216 372 298 304 330 C226 366 140 312 140 224" />
            <path d="M324 210 C304 190 300 160 318 144 C342 124 380 136 394 168 C414 212 402 266 356 286 C304 308 248 272 248 220" />
          </g>
          <rect x="642" y="178" width="322" height="68" rx="22" fill="rgba(67,210,255,0.12)" />
          <rect x="642" y="274" width="390" height="68" rx="22" fill="rgba(255,255,255,0.06)" />
          <rect x="642" y="370" width="280" height="56" rx="20" fill="rgba(255,255,255,0.05)" />
          <g strokeLinecap="round">
            <path d="M676 212 H934" stroke="rgba(255,255,255,0.22)" strokeWidth="10" />
            <path d="M676 308 H994" stroke="rgba(67,210,255,0.32)" strokeWidth="8" />
            <path d="M676 398 H874" stroke="rgba(255,255,255,0.18)" strokeWidth="8" />
          </g>
        </>
      )
    case 'hash-playground':
      return (
        <>
          <rect x="118" y="152" width="354" height="286" rx="34" fill="rgba(255,255,255,0.06)" />
          <rect x="730" y="152" width="354" height="286" rx="34" fill="rgba(255,255,255,0.06)" />
          <g strokeLinecap="round">
            {[204, 252, 300, 348].map((y) => (
              <path key={y} d={`M162 ${y} H414`} stroke="rgba(255,255,255,0.18)" strokeWidth="12" />
            ))}
            {[204, 252, 300, 348].map((y, index) => (
              <path
                key={`right-${y}`}
                d={`M772 ${y} H${index === 2 ? 954 : 1018}`}
                stroke={index === 2 ? 'rgba(250,104,104,0.64)' : 'rgba(67,210,255,0.24)'}
                strokeWidth="12"
              />
            ))}
          </g>
          <path
            d="M510 290 C572 214 626 214 688 290"
            fill="none"
            stroke="rgba(250,204,94,0.85)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M510 326 C572 402 626 402 688 326"
            fill="none"
            stroke="rgba(67,210,255,0.6)"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </>
      )
    case 'blocks-and-linking':
      return (
        <>
          {[182, 392, 602, 812].map((x, index) => (
            <g key={x}>
              <rect x={x} y={196 - index * 10} width="158" height="188" rx="26" fill="rgba(255,255,255,0.06)" />
              <rect x={x + 18} y={224 - index * 10} width="122" height="24" rx="12" fill="rgba(67,210,255,0.24)" />
              <rect x={x + 18} y={270 - index * 10} width="96" height="18" rx="9" fill="rgba(255,255,255,0.14)" />
              <rect x={x + 18} y={306 - index * 10} width="110" height="18" rx="9" fill="rgba(255,255,255,0.1)" />
            </g>
          ))}
          <g fill="none" strokeLinecap="round">
            <path d="M340 280 C364 280 374 280 392 280" stroke="rgba(67,210,255,0.48)" strokeWidth="6" />
            <path d="M550 270 C574 270 584 270 602 270" stroke="rgba(67,210,255,0.48)" strokeWidth="6" />
            <path d="M760 260 C784 260 794 260 812 260" stroke="rgba(67,210,255,0.48)" strokeWidth="6" />
          </g>
        </>
      )
    case 'tamper-propagation':
      return (
        <>
          {[178, 392, 606, 820].map((x, index) => (
            <g key={x}>
              <rect
                x={x}
                y={208 - index * 10}
                width="156"
                height="178"
                rx="26"
                fill={index === 1 ? 'rgba(250,104,104,0.12)' : 'rgba(255,255,255,0.06)'}
                stroke={index === 1 ? 'rgba(250,104,104,0.55)' : 'transparent'}
                strokeWidth="2"
              />
              <rect x={x + 18} y={236 - index * 10} width="116" height="20" rx="10" fill="rgba(255,255,255,0.18)" />
              <rect x={x + 18} y={274 - index * 10} width="102" height="18" rx="9" fill="rgba(67,210,255,0.18)" />
              {index === 1 ? (
                <path d={`M${x + 42} ${228 - index * 10} L${x + 102} ${360 - index * 10}`} stroke="rgba(250,104,104,0.75)" strokeWidth="8" strokeLinecap="round" />
              ) : null}
            </g>
          ))}
          <g fill="none" strokeLinecap="round">
            <path d="M334 292 H392" stroke="rgba(250,104,104,0.8)" strokeWidth="8" />
            <path d="M548 282 H606" stroke="rgba(250,104,104,0.58)" strokeWidth="8" />
            <path d="M762 272 H820" stroke="rgba(250,104,104,0.38)" strokeWidth="8" />
          </g>
        </>
      )
    case 'mining-consensus':
      return (
        <>
          <rect x="150" y="184" width="300" height="240" rx="34" fill="rgba(255,255,255,0.05)" />
          {[218, 254, 290, 326, 362].map((y, index) => (
            <g key={y}>
              <rect x="186" y={y} width={index === 4 ? 222 : 168 + index * 18} height="16" rx="8" fill={index === 4 ? 'rgba(250,204,94,0.82)' : 'rgba(255,255,255,0.12)'} />
              <circle cx={430} cy={y + 8} r="4" fill="rgba(67,210,255,0.75)" />
            </g>
          ))}
          <rect x="594" y="150" width="450" height="276" rx="36" fill="rgba(255,255,255,0.06)" />
          {[0, 1, 2, 3, 4, 5].map((row) =>
            [0, 1, 2, 3].map((col) => (
              <circle
                key={`${row}-${col}`}
                cx={646 + col * 104}
                cy={208 + row * 36}
                r={row === 1 && col < 3 ? 12 : 10}
                fill={row === 1 && col < 3 ? 'rgba(250,104,104,0.74)' : 'rgba(255,255,255,0.16)'}
              />
            )),
          )}
          <path d="M472 304 C520 304 552 304 596 304" fill="none" stroke="rgba(67,210,255,0.55)" strokeWidth="6" strokeLinecap="round" />
        </>
      )
    case 'keys-and-signatures':
      return (
        <>
          <g>
            <circle cx="300" cy="276" r="112" fill="rgba(255,255,255,0.06)" />
            <circle cx="262" cy="276" r="36" fill="none" stroke="rgba(67,210,255,0.82)" strokeWidth="18" />
            <path d="M292 276 H390 L428 238 V312 L470 276 H530" fill="none" stroke="rgba(67,210,255,0.82)" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <rect x="724" y="174" width="230" height="234" rx="36" fill="rgba(255,255,255,0.06)" />
          <path d="M840 236 C806 236 782 260 782 300 V340 H898 V300 C898 260 874 236 840 236 Z" fill="none" stroke="rgba(255,255,255,0.68)" strokeWidth="18" />
          <circle cx="840" cy="306" r="18" fill="rgba(67,210,255,0.9)" />
          <path d="M566 290 C636 290 680 290 724 290" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="6" strokeDasharray="10 16" />
          <path d="M566 334 C620 374 688 374 758 334" fill="none" stroke="rgba(67,210,255,0.42)" strokeWidth="6" strokeLinecap="round" />
        </>
      )
    case 'limitations':
      return (
        <>
          <rect x="146" y="176" width="282" height="194" rx="30" fill="rgba(67,210,255,0.12)" />
          <rect x="178" y="208" width="218" height="26" rx="13" fill="rgba(255,255,255,0.22)" />
          <rect x="178" y="254" width="176" height="18" rx="9" fill="rgba(255,255,255,0.12)" />
          <rect x="178" y="288" width="132" height="18" rx="9" fill="rgba(255,255,255,0.12)" />
          <rect x="600" y="138" width="372" height="288" rx="36" fill="rgba(255,255,255,0.06)" />
          <rect x="638" y="188" width="278" height="22" rx="11" fill="rgba(255,255,255,0.2)" />
          <rect x="638" y="230" width="236" height="16" rx="8" fill="rgba(67,210,255,0.24)" />
          <rect x="638" y="268" width="206" height="16" rx="8" fill="rgba(255,255,255,0.14)" />
          <rect x="638" y="306" width="184" height="16" rx="8" fill="rgba(255,255,255,0.14)" />
          <path d="M430 272 C502 272 548 272 600 272" fill="none" stroke="rgba(250,204,94,0.82)" strokeWidth="8" strokeLinecap="round" />
        </>
      )
    case 'what-is-dpp':
      return (
        <>
          <rect x="156" y="122" width="420" height="336" rx="42" fill="rgba(255,255,255,0.06)" />
          <rect x="204" y="180" width="170" height="122" rx="24" fill="rgba(67,210,255,0.14)" />
          <rect x="406" y="180" width="122" height="122" rx="22" fill="rgba(255,255,255,0.08)" />
          <rect x="204" y="336" width="324" height="24" rx="12" fill="rgba(255,255,255,0.16)" />
          <rect x="204" y="382" width="274" height="18" rx="9" fill="rgba(255,255,255,0.12)" />
          <rect x="710" y="176" width="166" height="166" rx="32" fill="rgba(67,210,255,0.12)" />
          <rect x="920" y="176" width="136" height="136" rx="28" fill="rgba(255,255,255,0.07)" />
          <path d="M578 252 C628 252 666 252 710 252" fill="none" stroke="rgba(67,210,255,0.5)" strokeWidth="6" strokeLinecap="round" />
        </>
      )
    case 'lifecycle-governance':
      return (
        <>
          <circle cx="368" cy="278" r="126" fill="rgba(255,255,255,0.05)" />
          {[
            [368, 152],
            [494, 278],
            [368, 404],
            [242, 278],
          ].map(([cx, cy], index) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="42" fill={index === 1 ? 'rgba(67,210,255,0.22)' : 'rgba(255,255,255,0.08)'} />
              <circle cx={cx} cy={cy} r="16" fill={index === 2 ? 'rgba(16,185,129,0.82)' : 'rgba(255,255,255,0.72)'} />
            </g>
          ))}
          <path d="M368 188 C430 188 458 216 458 278" fill="none" stroke="rgba(67,210,255,0.48)" strokeWidth="6" />
          <path d="M458 278 C458 340 430 368 368 368" fill="none" stroke="rgba(67,210,255,0.48)" strokeWidth="6" />
          <path d="M368 368 C306 368 278 340 278 278" fill="none" stroke="rgba(67,210,255,0.48)" strokeWidth="6" />
          <path d="M278 278 C278 216 306 188 368 188" fill="none" stroke="rgba(67,210,255,0.48)" strokeWidth="6" />
          {[684, 814, 944].map((x, index) => (
            <rect
              key={x}
              x={x}
              y={182 + index * 74}
              width="220"
              height="52"
              rx="18"
              fill={index === 1 ? 'rgba(250,104,104,0.14)' : 'rgba(255,255,255,0.06)'}
              stroke={index === 1 ? 'rgba(250,104,104,0.48)' : 'rgba(255,255,255,0.08)'}
              strokeWidth="1.5"
            />
          ))}
        </>
      )
    case 'architecture':
      return (
        <>
          <rect x="148" y="144" width="904" height="316" rx="42" fill="rgba(255,255,255,0.04)" />
          <rect x="196" y="186" width="226" height="76" rx="24" fill="rgba(255,255,255,0.08)" />
          <rect x="486" y="186" width="226" height="76" rx="24" fill="rgba(67,210,255,0.14)" />
          <rect x="776" y="186" width="226" height="76" rx="24" fill="rgba(255,255,255,0.08)" />
          <rect x="284" y="318" width="220" height="64" rx="22" fill="rgba(255,255,255,0.06)" />
          <rect x="528" y="318" width="220" height="64" rx="22" fill="rgba(67,210,255,0.12)" />
          <rect x="772" y="318" width="220" height="64" rx="22" fill="rgba(255,255,255,0.06)" />
          <g fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="4" strokeLinecap="round">
            <path d="M422 224 H486" />
            <path d="M712 224 H776" />
            <path d="M394 286 V318" />
            <path d="M638 286 V318" />
            <path d="M882 286 V318" />
          </g>
        </>
      )
    case 'summary':
      return (
        <>
          <circle cx="602" cy="278" r="142" fill="rgba(67,210,255,0.11)" />
          <rect x="532" y="210" width="140" height="140" rx="30" fill="rgba(255,255,255,0.07)" />
          <rect x="564" y="244" width="76" height="20" rx="10" fill="rgba(67,210,255,0.38)" />
          <rect x="564" y="284" width="98" height="16" rx="8" fill="rgba(255,255,255,0.18)" />
          {[
            [276, 214],
            [934, 204],
            [254, 404],
            [946, 402],
          ].map(([cx, cy], index) => (
            <g key={`${cx}-${cy}`}>
              <circle cx={cx} cy={cy} r="48" fill="rgba(255,255,255,0.06)" />
              <circle cx={cx} cy={cy} r="16" fill={index === 1 ? 'rgba(250,204,94,0.86)' : 'rgba(67,210,255,0.72)'} />
            </g>
          ))}
          <path d="M324 214 C398 214 458 244 532 278" fill="none" stroke="rgba(67,210,255,0.26)" strokeWidth="5" />
          <path d="M886 204 C816 214 748 242 672 278" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="5" />
          <path d="M302 404 C386 382 452 344 532 314" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="5" />
          <path d="M898 402 C812 378 744 342 672 314" fill="none" stroke="rgba(67,210,255,0.24)" strokeWidth="5" />
        </>
      )
    default:
      return null
  }
}

export function ChapterBridgeArtwork({ chapterId, className = '' }: ChapterBridgeArtworkProps) {
  return (
    <div
      className={[
        'absolute inset-0 overflow-hidden rounded-[2.2rem] bg-[#1a1b1f]',
        'shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_32px_90px_-58px_rgba(0,0,0,0.88)]',
        className,
      ].join(' ')}
    >
      <svg viewBox="0 0 1200 600" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`bridge-bg-${chapterId}`} x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#0f1114" />
            <stop offset="55%" stopColor="#17191e" />
            <stop offset="100%" stopColor="#202228" />
          </linearGradient>
        </defs>
        <rect width="1200" height="600" fill={`url(#bridge-bg-${chapterId})`} />
        <BaseDecor />
        <g className="bridge-float-slow">{sceneForChapter(chapterId)}</g>
      </svg>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(2,6,14,0.06),rgba(2,6,14,0.12)_48%,rgba(2,6,14,0.54))]" />
      <div className="bridge-sheen pointer-events-none absolute inset-0" />
    </div>
  )
}
